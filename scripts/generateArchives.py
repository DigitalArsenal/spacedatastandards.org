import gzip
import os
import tarfile
import shutil
import flatbuffers
import json
import sys
import re

# Importing lib/py/SCM below must not leave bytecode caches next to the
# sources: they went into the published Python archives with the build
# machine's path in them (stack #849). The archives skip them anyway.
sys.dont_write_bytecode = True

# Set the path for the FlatBuffers schema files
script_dir = os.path.dirname(os.path.abspath(__file__))
SRC_DIR = os.path.abspath(os.path.join(script_dir, "..", "lib", "py", "SCM"))
sys.path.append(SRC_DIR)

from SCM import SCM
from SCM import SCMT
from SCHEMA_STANDARD import SCHEMA_STANDARDT


PRESERVED_DIST_FILES = {"schema-embeddings.json", "sds_parsers.js", "sds_parsers.wasm"}
# Release files of record (sdn-stack-nav); never regenerated here. Pinned by
# scripts/static-assets.sha256.json, checked by check-release-integrity.mjs R5.
PRESERVED_DIST_DIRS = {"static-assets"}


def read_manifest_flatbuffer(file_path):
    """Read and parse the FlatBuffer file."""
    with open(file_path, "rb") as f:
        buf = f.read()

    # Get the root of the FlatBuffer
    manifest = SCM.GetRootAsSCM(buf, 0)
    return manifest


def read_accessor(obj, *names):
    """Read the first callable attribute that exists on the generated object."""
    for name in names:
        accessor = getattr(obj, name, None)
        if callable(accessor):
            return accessor()
    raise AttributeError(
        f"{type(obj).__name__} is missing all expected accessors: {', '.join(names)}"
    )


def read_vector_item(obj, index, *names):
    """Read an indexed vector entry from the generated object."""
    for name in names:
        accessor = getattr(obj, name, None)
        if callable(accessor):
            return accessor(index)
    raise AttributeError(
        f"{type(obj).__name__} is missing all expected vector accessors: {', '.join(names)}"
    )


def read_vector_length(obj, *names):
    """Read a generated vector length field."""
    for name in names:
        accessor = getattr(obj, name, None)
        if callable(accessor):
            return accessor()
    raise AttributeError(
        f"{type(obj).__name__} is missing all expected length accessors: {', '.join(names)}"
    )


def manifest_to_dict(manifest):
    """Convert the SCM object to a Python dictionary."""
    version = read_accessor(manifest, "version", "Version")
    manifest_dict = {"version": version.decode("utf-8"), "STANDARDS": {}}
    for i in range(read_vector_length(manifest, "RECORDSLength", "recordsLength")):
        standard = read_vector_item(manifest, i, "RECORDS", "records")
        key = read_accessor(standard, "key", "Key").decode("utf-8")
        idl_value = read_accessor(standard, "idl", "Idl")
        idl = idl_value.decode("utf-8") if idl_value else None
        files = [
            read_vector_item(standard, j, "files", "Files").decode("utf-8")
            for j in range(read_vector_length(standard, "filesLength", "FilesLength"))
        ]
        manifest_dict["STANDARDS"][key] = {"IDL": idl, "files": files}
    return manifest_dict


def write_json(file_path, data):
    """Write data to a JSON file."""
    with open(file_path, "w") as f:
        json.dump(data, f, indent=4)


def collect_schema_dependencies(schema_name, schema_dir, visited=None):
    """Return transitive schema include names for a standard."""
    if visited is None:
        visited = set()
    if schema_name in visited:
        return []
    visited.add(schema_name)

    schema_path = os.path.join(schema_dir, schema_name, "main.fbs")
    if not os.path.exists(schema_path):
        return []

    dependencies = []
    with open(schema_path, "r") as schema_file:
        source = schema_file.read()
    for match in re.finditer(r'include\s+"(?:\.\./)?([^"/]+)/main\.fbs"\s*;', source):
        dependency_name = match.group(1)
        if dependency_name in visited:
            continue
        dependencies.append(dependency_name)
        dependencies.extend(collect_schema_dependencies(dependency_name, schema_dir, visited))
    return dependencies


def archive_member(member):
    """Keep generated sources, excluding bytecode and build machine metadata."""
    parts = member.name.split("/")
    if "__pycache__" in parts or member.name.endswith((".pyc", ".pyo")):
        return None
    member.mtime = member.uid = member.gid = 0
    member.uname = member.gname = ""
    member.mode = 0o755 if member.isdir() else 0o644
    return member


def create_tar_gz_of_directories(directories, output_dir):
    """Fix the gzip header independently of the tar member timestamps."""
    with open(output_dir, "wb") as raw:
        with gzip.GzipFile(filename="", mode="wb", fileobj=raw, mtime=0, compresslevel=9) as gz:
            with tarfile.open(fileobj=gz, mode="w") as tar:
                for directory in directories:
                    tar.add(directory, arcname=os.path.basename(directory), filter=archive_member)


def main():
    lib_dir = "./lib"
    schema_dir = "./schema"
    dist_dir = "./dist"
    standards = {}
    package_json_path = "package.json"

    # Read version from package.json
    version = "unknown"
    if os.path.exists(package_json_path):
        with open(package_json_path, "r") as file:
            package_data = json.load(file)
        version = package_data.get("version", version)

    # Rebuild archive subdirectories without deleting root-level wasm assets.
    if os.path.exists(dist_dir):
        for entry in os.listdir(dist_dir):
            entry_path = os.path.join(dist_dir, entry)
            if os.path.isdir(entry_path):
                if entry in PRESERVED_DIST_DIRS:
                    continue
                shutil.rmtree(entry_path)
            elif entry not in PRESERVED_DIST_FILES:
                os.remove(entry_path)
    else:
        os.makedirs(dist_dir)

    # Process each child directory in lib_dir
    for subdir in sorted(os.listdir(lib_dir)):
        subdir_path = os.path.join(lib_dir, subdir)
        if os.path.isdir(subdir_path):
            for child in sorted(os.listdir(subdir_path)):
                child_path = os.path.join(subdir_path, child)
                if os.path.isdir(child_path):
                    # Only flatc output is archived and listed: a hand-written directory (lib/ts/PROD) has no
                    # schema, and the manifest's STANDARDS stay the schema/*/main.fbs set (check-release-integrity R3).
                    if not os.path.isfile(os.path.join(schema_dir, child, "main.fbs")):
                        continue
                    child_dist_dir = os.path.join(dist_dir, child)
                    os.makedirs(child_dist_dir, exist_ok=True)

                    archive_name = f"{child}.{subdir}.tar.gz"
                    output_file = os.path.join(child_dist_dir, archive_name)
                    archive_dirs = [child_path]
                    for dependency in collect_schema_dependencies(child, schema_dir):
                        dependency_path = os.path.join(subdir_path, dependency)
                        if os.path.isdir(dependency_path):
                            archive_dirs.append(dependency_path)
                    create_tar_gz_of_directories(archive_dirs, output_file)

                    # Initialize or append to 'files' in the manifest
                    if child not in standards:
                        standards[child] = {"IDL": None, "files": []}
                    standards[child]["files"].append(output_file)

    # Process each child directory in schema_dir to read IDL
    for child in sorted(os.listdir(schema_dir)):
        child_path = os.path.join(schema_dir, child)
        if os.path.isdir(child_path):
            # Read IDL content
            idl_file_path = os.path.join(child_path, "main.fbs")
            if os.path.isfile(idl_file_path):
                with open(idl_file_path, "r") as idl_file:
                    idl_content = idl_file.read()
                # Update or create 'IDL' in the manifest
                if child in standards:
                    standards[child]["IDL"] = idl_content
                else:
                    standards[child] = {"IDL": idl_content, "files": []}

    # Create SCHEMA_STANDARDT objects for each standard
    standards_objects = []
    for key, value in sorted(standards.items()):
        standard_obj = SCHEMA_STANDARDT()
        standard_obj.key = key
        standard_obj.idl = value["IDL"]
        standard_obj.files = value["files"]
        standards_objects.append(standard_obj)

    # Create SCMT object
    manifest_obj = SCMT()
    manifest_obj.version = version
    manifest_obj.RECORDS = standards_objects

    # Serialize the SCMT object to a FlatBuffer
    builder = flatbuffers.Builder(0)
    builder.Finish(manifest_obj.Pack(builder))
    manifest_buf = builder.Output()

    # Write the FlatBuffer to a file
    manifest_json_path = os.path.abspath(os.path.join(dist_dir, "manifest.json"))
    manifest_path = os.path.abspath(os.path.join(dist_dir, "manifest.fb"))

    with open(manifest_path, "wb") as manifest_file:
        manifest_file.write(manifest_buf)

    print(f"Created manifest file: {manifest_path}")

    # Read the FlatBuffer file
    manifest = read_manifest_flatbuffer(manifest_path)

    # Convert the manifest to a Python dictionary
    manifest_dict = manifest_to_dict(manifest)

    # Print the dictionary
    # print(json.dumps(manifest_dict, indent=4))

    # Write the dictionary back to disk as JSON
    write_json(manifest_json_path, manifest_dict)

    print(f"Written JSON manifest to {manifest_json_path}")


if __name__ == "__main__":
    main()
