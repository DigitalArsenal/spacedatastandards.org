#!/usr/bin/env node
// E2E for 1.398.0 (stack #4496 / #4497): append-only weapon recoil compensator fields
// on $PVD (PVDWeapon) and $PVS (PVSControls, PVSShot, PVSWeaponState).
// Verifies:
//   1. Append-only IDL diff against v1.397.0 (zero removals/reorders/retypes; $EPM untouched).
//   2. JS -> C++ (clang++ -std=c++20 against lib/cpp/{PVD,PVS}/main_generated.h) -> JS round-trip
//      for explicit values AND omitted defaults (including PVSControls bool=true default ON).
//   3. Published JSON schemas (lib/json/{PVD,PVS}/main.schema.json) carry all 8 new IDL keys.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as PVD from '../../lib/js/PVD/main.js';
import * as PVS from '../../lib/js/PVS/main.js';
import { parseIdl } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PRIOR = '1.397.0';

// 1. Append-only IDL diff against v1.397.0
const EXPECTED = {
  PVD: {
    PVDWeapon: [
      'HAS_RECOIL_COMPENSATOR:bool=false',
      'RECOIL_COMPENSATOR_FRACTION:double=nan',
      'COMPENSATOR_EXHAUST_SPEED_M_S:double=nan',
    ],
  },
  PVS: {
    PVSControls: [
      'RECOIL_COMPENSATOR_PRIMARY:bool=true',
      'RECOIL_COMPENSATOR_SECONDARY:bool=true',
    ],
    PVSShot: ['COMPENSATOR_IMPULSE_NS:double=nan'],
    PVSWeaponState: [
      'COMPENSATOR_ENABLED:bool=false',
      'COMPENSATOR_ACTIVE:bool=false',
    ],
  },
};

const sig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}${f.def === null ? '' : `=${f.def}`}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-4496-'));

try {
  // Check $EPM untouched.
  const epm = 'schema/EPM/main.fbs';
  assert.ok(
    fs.readFileSync(path.join(root, epm)).equals(execFileSync('git', ['-C', root, 'show', `v${PRIOR}:${epm}`])),
    '$EPM is not touched',
  );

  // Extract prior schema tree for PVD & PVS (plus their includes) to compare tables slot-for-slot.
  const priorDir = path.join(tmp, 'prior');
  for (const code of ['PVD', 'PVS', 'OPP', 'RFM', 'SHC']) {
    fs.mkdirSync(path.join(priorDir, code), { recursive: true });
    fs.writeFileSync(
      path.join(priorDir, code, 'main.fbs'),
      execFileSync('git', ['-C', root, 'show', `v${PRIOR}:schema/${code}/main.fbs`]),
    );
  }
  for (const [code, tables] of Object.entries(EXPECTED)) {
    const oldModel = parseIdl(priorDir, code);
    const newModel = parseIdl(path.join(root, 'schema'), code);
    for (const [tableName, oldTable] of oldModel.tables) {
      const newTable = newModel.tables.get(tableName);
      assert.ok(newTable, `${code}.${tableName} preserved`);
      const oldFields = oldTable.fields.map(sig);
      const newFields = newTable.fields.map(sig);
      const added = tables[tableName] ?? (code === 'PVD' ? EXPECTED.PVS[tableName] : undefined) ?? [];
      assert.deepEqual(newFields.slice(0, oldFields.length), oldFields, `${code}.${tableName} prior slots unchanged`);
      assert.deepEqual(newFields.slice(oldFields.length), added, `${code}.${tableName} appends exact ratified fields`);
    }
  }

  // 2. Published JSON schemas carry every ratified field name.
  for (const [code, fields] of [
    ['PVD', ['HAS_RECOIL_COMPENSATOR', 'RECOIL_COMPENSATOR_FRACTION', 'COMPENSATOR_EXHAUST_SPEED_M_S']],
    ['PVS', ['RECOIL_COMPENSATOR_PRIMARY', 'RECOIL_COMPENSATOR_SECONDARY', 'COMPENSATOR_IMPULSE_NS', 'COMPENSATOR_ENABLED', 'COMPENSATOR_ACTIVE']],
  ]) {
    const schemaText = fs.readFileSync(path.join(root, 'lib/json', code, 'main.schema.json'), 'utf8');
    for (const field of fields) {
      assert.ok(schemaText.includes(`"${field}"`), `lib/json/${code}/main.schema.json includes ${field}`);
    }
  }

  // 3. JS -> C++ -> JS binary round-trip covering explicit values and omitted defaults.
  const include =
    process.env.FLATBUFFERS_INCLUDE ||
    [
      path.resolve(root, '../flatbuffers/include'),
      path.resolve(root, '../repos/main-packages/flatbuffers/include'),
      '/opt/homebrew/include',
      '/usr/local/include',
    ].find((d) => fs.existsSync(path.join(d, 'flatbuffers/flatbuffers.h')));
  assert.ok(include, 'FlatBuffers C++ headers not found (set FLATBUFFERS_INCLUDE)');

  const pack = (finish, record) => {
    const b = new flatbuffers.Builder(1024);
    finish(b, record.pack(b));
    return b.asUint8Array().slice();
  };

  const pvdBytes = pack(
    PVD.PVD.finishPVDBuffer,
    Object.assign(new PVD.PVDT(), {
      VEHICLE_ID: 'lct8-aegis-m',
      NAME: 'LCT-8 AEGIS-M',
      KIND: PVD.pvdVehicleKind.ROVER,
      WEAPONS: [
        Object.assign(new PVD.PVDWeaponT(), {
          NAME: '105 mm L/52 Rail-Cannon',
          KIND: PVD.pvdWeaponKind.CANNON,
          CALIBER_MM: 105,
          MUZZLE_SPEED_M_S: 680,
          RELOAD_S: 0.75,
          HAS_RECOIL_COMPENSATOR: true,
          RECOIL_COMPENSATOR_FRACTION: 1.0,
          COMPENSATOR_EXHAUST_SPEED_M_S: 706,
        }),
        Object.assign(new PVD.PVDWeaponT(), {
          NAME: 'Uncompensated Gun',
          KIND: PVD.pvdWeaponKind.AUTOCANNON,
          CALIBER_MM: 25,
        }),
      ],
    }),
  );

  // Explicit OFF controls
  const pvsOffBytes = pack(
    PVS.PVS.finishPVSBuffer,
    Object.assign(new PVS.PVST(), {
      SESSION_ID: 'pvs/4496-off',
      SEQUENCE: 1,
      INPUT: Object.assign(new PVS.PVSInputT(), {
        SIM_TIME_S: 1.0,
        STEP_S: 1 / 60,
        STEP_COUNT: 1,
        CONTROLS: Object.assign(new PVS.PVSControlsT(), {
          FIRE_PRIMARY: true,
          FIRE_SECONDARY: false,
          RECOIL_COMPENSATOR_PRIMARY: false,
          RECOIL_COMPENSATOR_SECONDARY: false,
        }),
      }),
    }),
  );

  // Default controls (omitting compensator fields must read true = default ON)
  const pvsDefBytes = pack(
    PVS.PVS.finishPVSBuffer,
    Object.assign(new PVS.PVST(), {
      SESSION_ID: 'pvs/4496-def',
      SEQUENCE: 2,
      INPUT: Object.assign(new PVS.PVSInputT(), {
        SIM_TIME_S: 2.0,
        STEP_S: 1 / 60,
        STEP_COUNT: 1,
        CONTROLS: Object.assign(new PVS.PVSControlsT(), {
          FIRE_PRIMARY: true,
        }),
      }),
    }),
  );

  fs.writeFileSync(path.join(tmp, 'pvd.bin'), pvdBytes);
  fs.writeFileSync(path.join(tmp, 'pvs_off.bin'), pvsOffBytes);
  fs.writeFileSync(path.join(tmp, 'pvs_def.bin'), pvsDefBytes);

  fs.writeFileSync(
    path.join(tmp, 'check.cpp'),
    `#include <cmath>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <vector>
#include "PVD/main_generated.h"
#include "PVS/main_generated.h"
#define CHECK(ok) if (!(ok)) { std::fprintf(stderr, "FAIL C++ line %d: %s\\n", __LINE__, #ok); return 1; }
static std::vector<char> load(const char* p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
int main() {
  auto pvdBuf = load("pvd.bin");
  flatbuffers::Verifier v1(reinterpret_cast<const uint8_t*>(pvdBuf.data()), pvdBuf.size());
  CHECK(VerifyPVDBuffer(v1));
  const auto* pvd = GetPVD(pvdBuf.data());
  CHECK(pvd->WEAPONS() && pvd->WEAPONS()->size() == 2);
  const auto* w0 = pvd->WEAPONS()->Get(0);
  const auto* w1 = pvd->WEAPONS()->Get(1);
  CHECK(w0->HAS_RECOIL_COMPENSATOR() == true);
  CHECK(w0->RECOIL_COMPENSATOR_FRACTION() == 1.0);
  CHECK(w0->COMPENSATOR_EXHAUST_SPEED_M_S() == 706.0);
  CHECK(w1->HAS_RECOIL_COMPENSATOR() == false);
  CHECK(std::isnan(w1->RECOIL_COMPENSATOR_FRACTION()));
  CHECK(std::isnan(w1->COMPENSATOR_EXHAUST_SPEED_M_S()));

  auto offBuf = load("pvs_off.bin");
  flatbuffers::Verifier v2(reinterpret_cast<const uint8_t*>(offBuf.data()), offBuf.size());
  CHECK(VerifyPVSBuffer(v2));
  const auto* cOff = GetPVS(offBuf.data())->INPUT()->CONTROLS();
  CHECK(cOff->FIRE_PRIMARY() == true);
  CHECK(cOff->RECOIL_COMPENSATOR_PRIMARY() == false);
  CHECK(cOff->RECOIL_COMPENSATOR_SECONDARY() == false);

  auto defBuf = load("pvs_def.bin");
  flatbuffers::Verifier v3(reinterpret_cast<const uint8_t*>(defBuf.data()), defBuf.size());
  CHECK(VerifyPVSBuffer(v3));
  const auto* cDef = GetPVS(defBuf.data())->INPUT()->CONTROLS();
  CHECK(cDef->RECOIL_COMPENSATOR_PRIMARY() == true);
  CHECK(cDef->RECOIL_COMPENSATOR_SECONDARY() == true);

  // Emit PVSOutput with weapon compensator telemetry and compensated shot back to JS.
  flatbuffers::FlatBufferBuilder b(1024);
  std::vector<flatbuffers::Offset<PVSWeaponState>> ws;
  ws.push_back(CreatePVSWeaponState(b, 0, 0.733f, -1, false, true, true));
  ws.push_back(CreatePVSWeaponState(b, 1, 0.0f, -1, true, true, false));
  std::vector<flatbuffers::Offset<PVSShot>> shots;
  shots.push_back(CreatePVSShot(b, 0, pvsProjectileKind_SHELL_HE, 105.0f, nullptr, nullptr, 0.0, 21600.0));
  auto wsVec = b.CreateVector(ws);
  auto shVec = b.CreateVector(shots);
  PVSOutputBuilder ob(b);
  ob.add_SIM_TIME_S(2.0166667);
  ob.add_WEAPONS(wsVec);
  ob.add_SHOTS(shVec);
  auto out = ob.Finish();
  auto sid = b.CreateString("pvs/4496-cpp-out");
  PVSBuilder pb(b);
  pb.add_SESSION_ID(sid);
  pb.add_SEQUENCE(3);
  pb.add_OUTPUT(out);
  FinishPVSBuffer(b, pb.Finish());
  std::ofstream fo("pvs_out.bin", std::ios::binary);
  fo.write(reinterpret_cast<const char*>(b.GetBufferPointer()), b.GetSize());
  return 0;
}
`,
  );

  execFileSync('clang++', ['-std=c++20', '-O2', `-I${include}`, `-I${path.join(root, 'lib/cpp')}`, 'check.cpp', '-o', 'check'], {
    cwd: tmp,
    stdio: 'inherit',
  });
  execFileSync(path.join(tmp, 'check'), [], { cwd: tmp, stdio: 'inherit' });

  const cppOutBytes = fs.readFileSync(path.join(tmp, 'pvs_out.bin'));
  const decoded = PVS.PVS.getRootAsPVS(new flatbuffers.ByteBuffer(new Uint8Array(cppOutBytes))).unpack();
  assert.equal(decoded.OUTPUT.WEAPONS.length, 2);
  assert.equal(decoded.OUTPUT.WEAPONS[0].COMPENSATOR_ENABLED, true);
  assert.equal(decoded.OUTPUT.WEAPONS[0].COMPENSATOR_ACTIVE, true);
  assert.equal(decoded.OUTPUT.WEAPONS[1].COMPENSATOR_ENABLED, true);
  assert.equal(decoded.OUTPUT.WEAPONS[1].COMPENSATOR_ACTIVE, false);
  assert.equal(decoded.OUTPUT.SHOTS.length, 1);
  assert.equal(decoded.OUTPUT.SHOTS[0].RECOIL_IMPULSE_NS, 0);
  assert.equal(decoded.OUTPUT.SHOTS[0].COMPENSATOR_IMPULSE_NS, 21600);

  console.log('PASS pvd-pvs-recoil-compensator: IDL append-only diff, JSON schemas, and JS <-> C++ round-trip verified for v1.398.0 (#4496)');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
