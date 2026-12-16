"""Build twice and compare the complete lib/ and dist/ trees shipped by the release workflow."""
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import tarfile


ROOT = Path(__file__).resolve().parents[2]


def read(path):
    return json.loads((ROOT / path).read_bytes())


def inventory():
    codes = sorted(p.parent.name for p in (ROOT / "schema").glob("*/main.fbs"))
    formats = {row[2] for row in read("scripts/datatypes.json")} | {"js", "fbjson"}
    manifest = read("dist/manifest.json")
    assert manifest["version"] == read("package.json")["version"]
    assert codes and list(manifest["STANDARDS"]) == codes
    for family in ("json", "fbjson"):
        assert list(read(f"lib/{family}/index.json")["STANDARDS"]) == codes
    expected = set()
    for code, record in manifest["STANDARDS"].items():
        paths = [f"dist/{code}/{code}.{ext}.tar.gz" for ext in sorted(formats)]
        assert [Path(p).as_posix() for p in record["files"]] == paths, code
        expected.update(paths)
        # The augmented schema used to be regenerated only after packaging.
        member = f"{code}/main.fb.schema.json"
        with tarfile.open(ROOT / f"dist/{code}/{code}.fbjson.tar.gz") as archive:
            assert archive.extractfile(member).read() == (ROOT / "lib/fbjson" / member).read_bytes(), code
    snapshot = {}
    for base in ("lib", "dist"):
        for path in (ROOT / base).rglob("*"):
            assert not path.is_symlink(), path
            if path.is_file():
                key = path.relative_to(ROOT).as_posix()
                snapshot[key] = sha256(path.read_bytes()).hexdigest()
    assert {k for k in snapshot if k.endswith(".tar.gz")} == expected
    print(f"{len(codes)} standards, {len(expected)} archives, {len(snapshot)} release files", flush=True)
    return snapshot


def build():
    subprocess.run(["npm", "run", "build"], cwd=ROOT, check=True)
    return inventory()


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled")
    before = build()
    after = build()
    changed = sorted(k for k in before.keys() | after.keys() if before.get(k) != after.get(k))
    assert not changed, (len(changed), changed[:20])
    digest = sha256(json.dumps(after, sort_keys=True).encode()).hexdigest()
    print(f"Both release trees match, SHA-256 {digest}")
