#!/usr/bin/env node
// The release's archive step leaves no Python bytecode in the archives it builds (stack #849).
//
//   node scripts/e2e/archives-no-bytecode.mjs
//
// From v1.133.0 to v1.288.0 dist/REC/REC.py.tar.gz and dist/SCM/SCM.py.tar.gz
// carried lib/py/SCM/__pycache__/*.pyc compiled on the release machine, with
// its checkout path inside: the build imports lib/py/SCM before the archives
// are made. This run sets that condition up (bytecode caches next to the
// sources, as an earlier import leaves them), runs the build's archive step
// (scripts/generateArchives.py, which rewrites dist/), and then requires the
// release integrity check, whose archive-bytecode rule reads every archive,
// to pass. It rewrites dist/ in this checkout, as `npm run build` does.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const python = process.env.PYTHON || "python3";
const cache = path.join(root, "lib", "py", "SCM", "__pycache__");
const run = (cmd, args, env = {}) =>
  execFileSync(cmd, args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });

// 1. The condition the releases shipped from: bytecode caches beside lib/py/SCM.
run(python, ["-c", "import sys; sys.path.append('lib/py/SCM'); from SCM import SCM; from SCHEMA_STANDARD import SCHEMA_STANDARDT"], {
  PYTHONDONTWRITEBYTECODE: "",
});
const cached = fs.existsSync(cache) ? fs.readdirSync(cache).filter((name) => name.endsWith(".pyc")) : [];
if (cached.length === 0) {
  console.error(`FAIL: setting up the condition left no bytecode cache in ${cache}`);
  process.exit(1);
}
console.log(`condition: ${cached.length} bytecode files in lib/py/SCM/__pycache__ (${cached.join(", ")})`);

// 2. The build's archive step.
run(python, ["scripts/generateArchives.py"]);

// 3. Every archive it wrote is free of bytecode and build paths (rule R6).
run("node", ["scripts/check-release-integrity.mjs", "--all"]);
console.log("PASS: the archive step wrote no Python bytecode and no build path into any archive");
