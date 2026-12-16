"""Write the two schema indexes in standard-code order."""
import json
from pathlib import Path


def write_index(directory, filename):
    directory = Path(directory)
    records = {}
    for source in sorted(directory.glob(f"*/{filename}")):
        records[source.parent.name] = json.loads(source.read_text(encoding="utf-8"))
    target = directory / "index.json"
    with target.open("w", encoding="utf-8") as out:
        json.dump({"STANDARDS": records}, out, indent=4)
    print(f"Written JSON index to {target}")


if __name__ == "__main__":
    write_index("lib/json", "main.schema.json")
