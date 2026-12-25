#!/usr/bin/env node
// $PVS and $PVD, piloted vehicles (stack #4032). A plane over the Earth, a rover on the Moon and a
// spacecraft on its way from the Earth to the Moon each make one round trip:
//   JavaScript writes the INPUT, C++ reads it, checks it and answers with an OUTPUT, JavaScript reads that.
// Then: $PVD says enough for a menu to pick the vehicles of a body, not stated is NaN, a step is small,
// and a $REC carries both as wide records.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as PVS from '../../lib/js/PVS/main.js';
import * as PVD from '../../lib/js/PVD/main.js';
import * as REC from '../../lib/js/REC/main.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const include = process.env.FLATBUFFERS_INCLUDE;
assert.ok(include, 'set FLATBUFFERS_INCLUDE to the FlatBuffers C++ include directory');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-pvs-'));
const make = (T, fields) => {
  const t = new T();
  for (const k of Object.keys(fields)) assert.ok(k in t, `${T.name}.${k}`);
  return Object.assign(t, fields);
};
const vector = (X, Y, Z) => make(PVS.PVSVectorT, { X, Y, Z });
const quaternion = (X, Y, Z, W) => make(PVS.PVSQuaternionT, { X, Y, Z, W });
const pack = (finish, record) => {
  const b = new flatbuffers.Builder(1024);
  finish(b, record.pack(b));
  return b.asUint8Array().slice();
};
const packPVD = (record) => pack(PVD.PVD.finishPVDBuffer, record);
const step = (SESSION_ID, SEQUENCE, input) => pack(PVS.PVS.finishPVSBuffer, make(PVS.PVST, { SESSION_ID, SEQUENCE, INPUT: make(PVS.PVSInputT, input) }));

const earth = (more = {}) => make(PVS.PVSBodyT, { NAIF_ID: 399, GM_M3_S2: 3.986004418e14, FIXED_TO_INERTIAL: quaternion(0, 0, Math.SQRT1_2, Math.SQRT1_2), SPIN_RATE_RAD_S: 7.292115e-5, EQUATORIAL_RADIUS_M: 6378137, POLAR_RADIUS_M: 6356752.314245, ...more });
const MOON_GM = 4.9028001e12;
const J2_FIELD = make(PVS.SHCT, { MODEL_NAME: 'EGM2008', CENTRAL_BODY_NAIF_ID: 399, GM: 3.986004415e14, REFERENCE_RADIUS: 6378136.3, MAX_DEGREE: 2, NORMALIZATION: PVS.shcNormalization.FULLY_NORMALIZED, PERMANENT_TIDE_SYSTEM: PVS.shcTideSystem.TIDE_FREE, DEGREES: [0, 2], ORDERS: [0, 0], C: [1, -0.484165143790815e-3], S: [0, 0] });
const EPOCH_TAI_S = 851990437; // 2026-12-31T00:00:00 UTC, with 37 leap seconds

const columns = 65, rows = 33;
const heights = Array.from({ length: columns * rows }, (_, k) => Math.fround(Math.sin(k % columns / 7) * 0.4 + Math.floor(k / columns) * 0.01));
heights[0] = NaN;

const inputs = {
  plane: step('flight-1', 42, {
    SIM_TIME_S: 12.5, STEP_S: 1 / 120, STEP_COUNT: 2, CENTER_NAIF_ID: 399, BODIES: [earth()],
    CONTROLS: make(PVS.PVSControlsT, { PITCH: 0.25, ROLL: -0.5, YAW: 0.125, PITCH_TRIM: 0.0625, THROTTLE: 0.75, ENGINE_THROTTLES: [0.75, 0.5], FLAPS: 0.5, GEAR_DOWN: false, SPEED_BRAKE: 0.25, ASSIST: PVS.pvsAssist.DAMP_RATES }),
    AIR: make(PVS.PVSAirT, { DENSITY_KG_M3: 1.225, PRESSURE_PA: 101325, TEMPERATURE_K: 288.15, WIND_ENU_M_S: vector(5, -2, 0) }),
  }),
  rover: step('drive-1', 1, {
    START: make(PVS.PVSStartStateT, { VEHICLE_ID: 'viper', EPOCH_TAI_S, CENTER_NAIF_ID: 301, PLACEMENT: PVS.pvsPlacement.ON_WHEELS, POSITION_FIXED_M: vector(0, 0, -1737400), BODY_TO_FIXED: quaternion(0, 0, 0, 1) }),
    STEP_S: 1 / 240, STEP_COUNT: 4, CENTER_NAIF_ID: 301,
    BODIES: [make(PVS.PVSBodyT, { NAIF_ID: 301, GM_M3_S2: MOON_GM, FIXED_TO_INERTIAL: quaternion(0, 0, 0, 1), SPIN_RATE_RAD_S: 2.6617e-6, EQUATORIAL_RADIUS_M: 1737400, POLAR_RADIUS_M: 1737400, ATMOSPHERE_TOP_M: 0 })],
    CONTROLS: make(PVS.PVSControlsT, { DRIVE: 0.5, STEERING: -0.25, BRAKE_LEFT: 0.125, BRAKE_RIGHT: 0.25 }),
    AIR: make(PVS.PVSAirT, { DENSITY_KG_M3: 0 }),
    GROUND: make(PVS.PVSGroundT, { PATCH_ID: 7, ORIGIN_FIXED_M: vector(-16, 8, -1737400), PATCH_TO_FIXED: quaternion(1, 0, 0, 0), SPACING_X_M: 0.5, SPACING_Y_M: 0.25, COLUMNS: columns, ROWS: rows, HEIGHTS_M: heights, KIND: PVS.pvsGroundKind.DEFORMABLE,
      SOIL: make(PVS.PVSSoilT, { BEKKER_K_C: 1400, BEKKER_K_PHI: 820000, BEKKER_N: 1, COHESION_PA: 170, FRICTION_ANGLE_RAD: 0.61, SHEAR_DISPLACEMENT_M: 0.0178 }) }),
  }),
  spacecraft: step('ship-1', 9001, {
    SIM_TIME_S: 86400, STEP_S: 0.5, STEP_COUNT: 340, CENTER_NAIF_ID: 399, WANT_CHECKPOINT: true,
    BODIES: [earth({ ATMOSPHERE_TOP_M: 1e5, GRAVITY_FIELD: J2_FIELD }), make(PVS.PVSBodyT, { NAIF_ID: 301, GM_M3_S2: MOON_GM, POSITION_INERTIAL_M: vector(3.8e8, 1.1e7, -2.2e7), VELOCITY_INERTIAL_M_S: vector(-30, 970, 410), END_POSITION_INERTIAL_M: vector(379994862, 11164899.5, -21930300), END_VELOCITY_INERTIAL_M_S: vector(-30.45, 969.99, 410.03) })],
    CONTROLS: make(PVS.PVSControlsT, { THROTTLE: 1, BOOST: true, TRANSLATION: vector(1, -0.5, 0.25), ASSIST: PVS.pvsAssist.TRANSFER_TO_TARGET, TARGET_NAIF_ID: 301 }),
  }),
  orbitStart: step('ship-2', 1, {
    START: make(PVS.PVSStartStateT, { VEHICLE_ID: 'fighter', EPOCH_TAI_S, CENTER_NAIF_ID: 399, PLACEMENT: PVS.pvsPlacement.CIRCULAR_ORBIT, ORBIT_NORMAL_INERTIAL: vector(0, 0, 1) }),
    STEP_COUNT: 0, CENTER_NAIF_ID: 399, BODIES: [earth()],
  }),
};

try {
  for (const [name, bytes] of Object.entries(inputs)) fs.writeFileSync(path.join(tmp, `${name}.in`), bytes);

  // C++ stands where a module stands: it reads the INPUT in place and writes the OUTPUT.
  fs.writeFileSync(path.join(tmp, 'module.cpp'), `#include <cmath>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <limits>
#include <string>
#include <vector>
#include "PVS/main_generated.h"
#define CHECK(ok) if (!(ok)) { std::fprintf(stderr, "FAIL C++ line %d: %s\\n", __LINE__, #ok); return 1; }
static std::vector<char> load(const std::string& p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
static const PVS* open(const std::vector<char>& b) { flatbuffers::Verifier v(reinterpret_cast<const uint8_t*>(b.data()), b.size()); return VerifyPVSBuffer(v) ? GetPVS(b.data()) : nullptr; }
using Builder = flatbuffers::FlatBufferBuilder;
// The controls in force: the ones that were sent.
static flatbuffers::Offset<PVSControls> controls(Builder& b, const PVSControls* c) {
  const auto throttles = c->ENGINE_THROTTLES() ? b.CreateVector(c->ENGINE_THROTTLES()->data(), c->ENGINE_THROTTLES()->size()) : 0;
  PVSControlsBuilder o(b);
  o.add_PITCH(c->PITCH()); o.add_ROLL(c->ROLL()); o.add_YAW(c->YAW()); o.add_PITCH_TRIM(c->PITCH_TRIM());
  o.add_THROTTLE(c->THROTTLE()); if (!throttles.IsNull()) o.add_ENGINE_THROTTLES(throttles); o.add_BOOST(c->BOOST());
  o.add_STEERING(c->STEERING()); o.add_DRIVE(c->DRIVE()); o.add_BRAKE_LEFT(c->BRAKE_LEFT()); o.add_BRAKE_RIGHT(c->BRAKE_RIGHT()); o.add_PARKING_BRAKE(c->PARKING_BRAKE());
  o.add_FLAPS(c->FLAPS()); o.add_GEAR_DOWN(c->GEAR_DOWN()); o.add_SPEED_BRAKE(c->SPEED_BRAKE()); if (c->TRANSLATION()) o.add_TRANSLATION(c->TRANSLATION());
  o.add_ASSIST(c->ASSIST()); o.add_TARGET_NAIF_ID(c->TARGET_NAIF_ID());
  return o.Finish();
}
static void answer(const char* name, Builder& b, const PVS* in, flatbuffers::Offset<PVSOutput> out) {
  const auto id = b.CreateString(in->SESSION_ID());
  PVSBuilder r(b);
  r.add_SESSION_ID(id); r.add_SEQUENCE(in->SEQUENCE()); r.add_OUTPUT(out);
  FinishPVSBuffer(b, r.Finish());
  std::ofstream(std::string(name) + ".out", std::ios::binary).write(reinterpret_cast<const char*>(b.GetBufferPointer()), b.GetSize());
}
int describe();
static double end(const PVSInput* i) { return i->SIM_TIME_S() + i->STEP_S() * i->STEP_COUNT(); }
int main() {
  { // the plane
    const auto file = load("plane.in"); const PVS* p = open(file); CHECK(p && p->INPUT() && !p->OUTPUT());
    const auto* i = p->INPUT(); const auto* c = i->CONTROLS();
    CHECK(!i->START() && !i->GROUND() && !i->GRAVITY_FIXED_M_S2());
    CHECK(c->PITCH() == 0.25f && c->ROLL() == -0.5f && c->YAW() == 0.125f && c->PITCH_TRIM() == 0.0625f);
    CHECK(c->ENGINE_THROTTLES()->size() == 2 && c->ENGINE_THROTTLES()->Get(1) == 0.5f && !c->GEAR_DOWN() && c->FLAPS() == 0.5f && c->SPEED_BRAKE() == 0.25f);
    CHECK(c->ASSIST() == pvsAssist_DAMP_RATES && i->BODIES()->Get(0)->FIXED_TO_INERTIAL()->Z() == std::sqrt(0.5));
    CHECK(i->AIR()->WIND_ENU_M_S()->X() == 5 && i->AIR()->WIND_ENU_M_S()->Y() == -2 && std::isnan(i->AIR()->SPEED_OF_SOUND_M_S()));
    Builder b;
    PVSInstrumentsBuilder n(b);
    n.add_INDICATED_AIRSPEED_M_S(58.5f); n.add_TRUE_AIRSPEED_M_S(61.5f); n.add_MACH(0.1828f); n.add_ALTITUDE_M(1000); n.add_ALTITUDE_DATUM(pvsAltitudeDatum_MEAN_SEA_LEVEL);
    n.add_HEIGHT_ABOVE_GROUND_M(812.5); n.add_ANGLE_OF_ATTACK_RAD(0.05f); n.add_LOAD_FACTOR_G(1.02f); n.add_HEADING_RAD(1.5f); n.add_ROLL_RAD(-0.3f); n.add_FUEL_KG(120);
    const auto instruments = n.Finish();
    std::vector<flatbuffers::Offset<PVSEngine>> engines;
    for (float t : {0.75f, 0.5f}) { PVSEngineBuilder e(b); e.add_RUNNING(true); e.add_THROTTLE(t); e.add_THRUST_N(2400 * t); engines.push_back(e.Finish()); }
    std::vector<flatbuffers::Offset<PVSPart>> parts;
    for (auto side : {pvsSide_LEFT, pvsSide_RIGHT}) { PVSPartBuilder a(b); a.add_KIND(pvsPartKind_AILERON); a.add_SIDE(side); a.add_ANGLE_RAD(side == pvsSide_LEFT ? -0.125f : 0.125f); parts.push_back(a.Finish()); }
    { PVSPartBuilder g(b); g.add_KIND(pvsPartKind_LANDING_GEAR); g.add_EXTENSION(0.5f); parts.push_back(g.Finish()); }
    const auto engineList = b.CreateVector(engines); const auto partList = b.CreateVector(parts);
    const auto warnings = b.CreateVector(std::vector<uint8_t>{pvsWarning_STALL, pvsWarning_GEAR_NOT_DOWN});
    const auto held = controls(b, c);
    const PVSVector position(6379137, 0, 0), velocity(0, 61.5, 1), rates(-0.1, 0.02, 0.01); const PVSQuaternion attitude(0.5, -0.5, 0.5, 0.5);
    PVSOutputBuilder o(b);
    o.add_SIM_TIME_S(end(i)); o.add_EPOCH_TAI_S(851990449.5); o.add_CENTER_NAIF_ID(399); o.add_FIXED_FRAME(CelestialFrame_WGS84); o.add_PHASE(pvsPhase_IN_AIR);
    o.add_POSITION_FIXED_M(&position); o.add_VELOCITY_FIXED_M_S(&velocity); o.add_BODY_TO_FIXED(&attitude); o.add_BODY_RATES_RAD_S(&rates);
    o.add_INSTRUMENTS(instruments); o.add_ENGINES(engineList); o.add_PARTS(partList); o.add_WARNINGS(warnings); o.add_AIR_BASIS(pvsAirBasis_GIVEN); o.add_CONTROLS(held);
    answer("plane", b, p, o.Finish());
  }
  { // the rover
    const auto file = load("rover.in"); const PVS* p = open(file); CHECK(p && p->INPUT());
    const auto* i = p->INPUT(); const auto* g = i->GROUND();
    CHECK(i->START()->VEHICLE_ID()->str() == "viper" && i->START()->EPOCH_TAI_S() == 851990437 && i->START()->PLACEMENT() == pvsPlacement_ON_WHEELS);
    CHECK(i->START()->POSITION_FIXED_M()->Z() == -1737400 && !i->START()->VELOCITY_FIXED_M_S() && (!i->START()->CHECKPOINT() || i->START()->CHECKPOINT()->size() == 0));
    CHECK(i->CONTROLS()->DRIVE() == 0.5f && i->CONTROLS()->STEERING() == -0.25f && i->CONTROLS()->BRAKE_RIGHT() == 0.25f && i->CONTROLS()->GEAR_DOWN());
    CHECK(i->AIR()->DENSITY_KG_M3() == 0 && std::isnan(i->AIR()->PRESSURE_PA()) && i->BODIES()->Get(0)->ATMOSPHERE_TOP_M() == 0);
    CHECK(g->PATCH_ID() == 7 && g->KIND() == pvsGroundKind_DEFORMABLE && g->HEIGHTS_M()->size() == g->COLUMNS() * g->ROWS());
    CHECK(std::isnan(g->HEIGHTS_M()->Get(0)) && g->SPACING_X_M() == 0.5 && g->SPACING_Y_M() == 0.25);
    CHECK(std::fabs(g->HEIGHTS_M()->Get(20 * g->COLUMNS() + 30) - (std::sin(30 / 7.0) * 0.4 + 0.2)) < 1e-6);
    CHECK(g->SOIL()->BEKKER_K_PHI() == 820000 && std::isnan(g->SOIL()->FRICTION()));
    Builder b;
    std::vector<flatbuffers::Offset<PVSWheel>> wheels;
    for (int k = 0; k < 4; k++) {
      const PVSVector hub(k < 2 ? 0.7 : -0.7, k % 2 ? 0.7 : -0.7, 0.5);
      PVSWheelBuilder w(b);
      w.add_POSITION_BODY_M(&hub); w.add_ROTATION_RAD(1.5f); w.add_ROTATION_RATE_RAD_S(0.8f); w.add_STEERING_RAD(k < 2 ? -0.1f : 0.1f); w.add_SUSPENSION_M(0.03f); w.add_CONTACT(true);
      w.add_LOAD_N(174); w.add_SLIP_RATIO(0.2f); w.add_SINKAGE_M(0.015625f); w.add_TORQUE_NM(12);
      wheels.push_back(w.Finish());
    }
    const auto wheelList = b.CreateVector(wheels);
    const auto warnings = b.CreateVector(std::vector<uint8_t>{pvsWarning_WHEEL_SLIP});
    const auto held = controls(b, i->CONTROLS());
    PVSOutputBuilder o(b);
    o.add_SIM_TIME_S(end(i)); o.add_CENTER_NAIF_ID(301); o.add_PHASE(pvsPhase_ON_GROUND); o.add_GROUND_PATCH_ID(g->PATCH_ID()); o.add_AIR_BASIS(pvsAirBasis_VACUUM);
    o.add_WHEELS(wheelList); o.add_WARNINGS(warnings); o.add_CONTROLS(held);
    answer("rover", b, p, o.Finish());
  }
  { // the spacecraft
    const auto file = load("spacecraft.in"); const PVS* p = open(file); CHECK(p && p->INPUT());
    const auto* i = p->INPUT(); const auto* c = i->CONTROLS(); const auto* e = i->BODIES()->Get(0); const auto* m = i->BODIES()->Get(1);
    CHECK(c->BOOST() && c->THROTTLE() == 1 && c->TRANSLATION()->Y() == -0.5 && c->ASSIST() == pvsAssist_TRANSFER_TO_TARGET && c->TARGET_NAIF_ID() == 301 && i->WANT_CHECKPOINT());
    CHECK(!e->POSITION_INERTIAL_M() && e->ATMOSPHERE_TOP_M() == 1e5 && e->GRAVITY_FIELD()->DEGREES()->Get(1) == 2 && e->GRAVITY_FIELD()->C()->Get(1) == -0.484165143790815e-3);
    CHECK(m->NAIF_ID() == 301 && m->GM_M3_S2() == 4.9028001e12 && m->VELOCITY_INERTIAL_M_S()->Y() == 970 && m->END_POSITION_INERTIAL_M()->Y() == 11164899.5 && m->END_VELOCITY_INERTIAL_M_S()->X() == -30.45 && !m->GRAVITY_FIELD());
    // It has passed into the Moon's reach: the center changes, and the state with it.
    Builder b;
    const float endless = std::numeric_limits<float>::infinity();
    PVSInstrumentsBuilder n(b);
    n.add_PERIAPSIS_ALTITUDE_M(-95000); n.add_APOAPSIS_ALTITUDE_M(endless); n.add_DELTA_V_LEFT_M_S(endless); n.add_TIME_TO_PERIAPSIS_S(5400.5); n.add_INERTIAL_SPEED_M_S(1118.5);
    n.add_TARGET_DISTANCE_M(5.56e7); n.add_TARGET_SPEED_M_S(1118.5); n.add_TIME_TO_ARRIVAL_S(7200);
    const auto instruments = n.Finish();
    const auto warnings = b.CreateVector(std::vector<uint8_t>{pvsWarning_IMPACT_COURSE});
    const auto checkpoint = b.CreateVector(std::vector<uint8_t>{1, 2, 3, 255});
    const auto held = controls(b, c);
    const PVSVector position(-5.5e7, 1234567.125, -8e6), velocity(1100, -200, 30.5), acceleration(29.5, 0, 0), felt(29.4, 0, 0); const PVSQuaternion attitude(0, 0, 0, 1);
    PVSOutputBuilder o(b);
    o.add_SIM_TIME_S(end(i)); o.add_CENTER_NAIF_ID(301); o.add_PHASE(pvsPhase_IN_SPACE); o.add_AIR_BASIS(pvsAirBasis_VACUUM); o.add_TRANSFER_PHASE(pvsTransferPhase_BRAKE);
    o.add_POSITION_INERTIAL_M(&position); o.add_VELOCITY_INERTIAL_M_S(&velocity); o.add_BODY_TO_INERTIAL(&attitude); o.add_ACCELERATION_INERTIAL_M_S2(&acceleration); o.add_SPECIFIC_FORCE_BODY_M_S2(&felt);
    o.add_INSTRUMENTS(instruments); o.add_WARNINGS(warnings); o.add_CHECKPOINT(checkpoint); o.add_CONTROLS(held);
    answer("spacecraft", b, p, o.Finish());
  }
  { // a start in orbit, set and not stepped
    const auto file = load("orbitStart.in"); const PVS* p = open(file); CHECK(p && p->INPUT());
    const auto* i = p->INPUT(); const auto* s = i->START();
    CHECK(i->STEP_COUNT() == 0 && s->PLACEMENT() == pvsPlacement_CIRCULAR_ORBIT && std::isnan(s->ORBIT_HEIGHT_M()) && s->ORBIT_NORMAL_INERTIAL()->Z() == 1 && !s->ORBIT_SIDE_INERTIAL() && !s->POSITION_FIXED_M());
  }
  return describe();
}
`);
  // The module describes its own vehicles: where a plane starts, the runway it needs, a rover's wheels.
  fs.writeFileSync(path.join(tmp, 'describe.cpp'), `#include <fstream>
#include <vector>
#include "PVD/main_generated.h"
static void write(const char* name, flatbuffers::FlatBufferBuilder& b, flatbuffers::Offset<PVD> d) {
  FinishPVDBuffer(b, d);
  std::ofstream(name, std::ios::binary).write(reinterpret_cast<const char*>(b.GetBufferPointer()), b.GetSize());
}
int describe() {
  {
    flatbuffers::FlatBufferBuilder b;
    const auto id = b.CreateString("c172p"), name = b.CreateString("Cessna 172P");
    PVDBuilder d(b);
    d.add_VEHICLE_ID(id); d.add_NAME(name); d.add_KIND(pvdVehicleKind_AIRCRAFT); d.add_WHEEL_COUNT(3);
    d.add_START_HEIGHT_M(1500.5); d.add_START_SPEED_M_S(55); d.add_RUNWAY_LENGTH_M(640.25);
    write("plane.pvd", b, d.Finish());
  }
  {
    flatbuffers::FlatBufferBuilder b;
    const auto id = b.CreateString("viper"), name = b.CreateString("VIPER");
    std::vector<flatbuffers::Offset<PVDWheel>> wheels;
    for (int k = 0; k < 4; k++) { PVDWheelBuilder w(b); w.add_RADIUS_M(0.25); if (k) w.add_WIDTH_M(0.2 + k / 64.0); wheels.push_back(w.Finish()); }
    const auto list = b.CreateVector(wheels);
    PVDBuilder d(b);
    d.add_VEHICLE_ID(id); d.add_NAME(name); d.add_KIND(pvdVehicleKind_ROVER); d.add_WHEEL_COUNT(4); d.add_WHEELS(list);
    write("rover.pvd", b, d.Finish());
  }
  return 0;
}
`);
  execFileSync(process.env.CXX || 'c++', ['-std=c++17', '-I', path.join(root, 'lib/cpp'), '-I', include, 'module.cpp', 'describe.cpp', '-o', 'module'], { cwd: tmp, stdio: 'inherit' });
  execFileSync(path.join(tmp, 'module'), { cwd: tmp, stdio: 'inherit' });

  const outputs = Object.fromEntries(['plane', 'rover', 'spacecraft'].map((name) => {
    const bytes = new Uint8Array(fs.readFileSync(path.join(tmp, `${name}.out`)));
    const buffer = new flatbuffers.ByteBuffer(bytes);
    assert.ok(PVS.PVS.bufferHasIdentifier(buffer), name);
    const record = PVS.PVS.getRootAsPVS(buffer);
    const sent = PVS.PVS.getRootAsPVS(new flatbuffers.ByteBuffer(inputs[name]));
    assert.equal(record.SESSION_ID(), sent.SESSION_ID());
    assert.equal(record.SEQUENCE(), sent.SEQUENCE());
    assert.equal(record.INPUT(), null);
    assert.equal(record.OUTPUT().SIM_TIME_S(), sent.INPUT().SIM_TIME_S() + sent.INPUT().STEP_S() * sent.INPUT().STEP_COUNT());
    assert.deepEqual(record.OUTPUT().CONTROLS().unpack(), sent.INPUT().CONTROLS().unpack(), `${name}: the controls in force`);
    return [name, { bytes, out: record.OUTPUT() }];
  }));

  // the plane
  let { out } = outputs.plane;
  assert.equal(out.FIXED_FRAME(), PVS.CelestialFrame.WGS84);
  assert.equal(out.INERTIAL_FRAME(), PVS.CelestialFrame.ICRF);
  assert.deepEqual([out.VELOCITY_FIXED_M_S().X(), out.VELOCITY_FIXED_M_S().Y(), out.VELOCITY_FIXED_M_S().Z()], [0, 61.5, 1]);
  assert.equal(out.BODY_TO_FIXED().Y(), -0.5);
  assert.equal(out.POSITION_INERTIAL_M(), null, 'not stated');
  assert.equal(out.INSTRUMENTS().INDICATED_AIRSPEED_M_S(), 58.5);
  assert.equal(out.INSTRUMENTS().HEIGHT_ABOVE_GROUND_M(), 812.5);
  assert.ok(Number.isNaN(out.INSTRUMENTS().TRACK_RAD()), 'an instrument not stated is NaN');
  assert.equal(out.ENGINES(1).THRUST_N(), 1200);
  assert.deepEqual([0, 1, 2].map((k) => [out.PARTS(k).KIND(), out.PARTS(k).SIDE(), out.PARTS(k).ANGLE_RAD()]), [
    [PVS.pvsPartKind.AILERON, PVS.pvsSide.LEFT, -0.125], [PVS.pvsPartKind.AILERON, PVS.pvsSide.RIGHT, 0.125], [PVS.pvsPartKind.LANDING_GEAR, PVS.pvsSide.CENTER, NaN]]);
  assert.equal(out.PARTS(2).EXTENSION(), 0.5);
  assert.deepEqual([0, 1].map((k) => out.WARNINGS(k)), [PVS.pvsWarning.STALL, PVS.pvsWarning.GEAR_NOT_DOWN]);

  // the rover
  ({ out } = outputs.rover);
  assert.equal(out.wheelsLength(), 4);
  assert.equal(out.WHEELS(1).POSITION_BODY_M().Y(), 0.7);
  assert.ok(out.WHEELS(3).CONTACT());
  assert.equal(out.WHEELS(3).SINKAGE_M(), 0.015625);
  assert.ok(Number.isNaN(out.WHEELS(3).SLIP_ANGLE_RAD()));
  assert.equal(out.GROUND_PATCH_ID(), 7);
  assert.equal(out.PHASE(), PVS.pvsPhase.ON_GROUND);

  // the spacecraft
  ({ out } = outputs.spacecraft);
  assert.equal(out.CENTER_NAIF_ID(), 301);
  assert.equal(out.FIXED_FRAME(), PVS.CelestialFrame.FIXED_CB);
  assert.equal(out.POSITION_INERTIAL_M().Y(), 1234567.125);
  assert.equal(out.INSTRUMENTS().APOAPSIS_ALTITUDE_M(), Infinity);
  assert.equal(out.INSTRUMENTS().DELTA_V_LEFT_M_S(), Infinity);
  assert.equal(out.INSTRUMENTS().TIME_TO_ARRIVAL_S(), 7200);
  assert.equal(out.TRANSFER_PHASE(), PVS.pvsTransferPhase.BRAKE);
  assert.equal(out.WARNINGS(0), PVS.pvsWarning.IMPACT_COURSE);
  assert.deepEqual([...out.checkpointArray()], [1, 2, 3, 255]);

  // Small enough for 120 calls a second; the ground is what weighs, and it is sent only when it changes.
  assert.ok(inputs.plane.length < 1024, `plane INPUT: ${inputs.plane.length} bytes`);
  for (const [name, { bytes }] of Object.entries(outputs)) assert.ok(bytes.length < 2048, `${name} OUTPUT: ${bytes.length} bytes`);

  // The menu: which vehicles suit a body, from the descriptions alone.
  const source = (TITLE, AUTHORS, LICENSE) => [make(PVD.PVDSourceT, { TITLE, AUTHORS, LICENSE })];
  const { pvdBodyRule, pvdReality, pvdVehicleKind } = PVD;
  const vehicles = [
    make(PVD.PVDT, { VEHICLE_ID: 'c172p', MODULE_ID: 'com.example.aircraft', NAME: 'Cessna 172P', KIND: pvdVehicleKind.AIRCRAFT, REALITY: pvdReality.REAL, SOURCES: source('JSBSim c172p', ['Example Author'], 'LGPL-2.1'), BODY_RULE: pvdBodyRule.LISTED, BODY_NAIF_IDS: [399],
      MODEL: make(PVD.OPPAssetRefT, { VAM_ID: 'aircraft/c172', VARIANT_ID: 'glb', ASSET_SHA256: 'ab'.repeat(32) }), MODEL_ORIGIN_M: make(PVD.PVSVectorT, { X: 0.5, Y: 0, Z: -0.25 }), EMPTY_MASS_KG: 680, WIDTH_M: 11, ENGINE_COUNT: 1, WHEEL_COUNT: 3 }),
    make(PVD.PVDT, { VEHICLE_ID: 'viper', MODULE_ID: 'com.example.rover', NAME: 'VIPER', KIND: pvdVehicleKind.ROVER, REALITY: pvdReality.REAL, SOURCES: source('Project Chrono VIPER', ['Example Author'], 'BSD-3-Clause'), BODY_RULE: pvdBodyRule.SOLID_GROUND, WHEEL_COUNT: 4 }),
    make(PVD.PVDT, { VEHICLE_ID: 'fighter', MODULE_ID: 'com.example.spacecraft', NAME: 'Star fighter', KIND: pvdVehicleKind.SPACECRAFT, REALITY: pvdReality.FICTIONAL, ASSUMPTIONS: ['An engine with an exhaust speed no real one has.'], BODY_RULE: pvdBodyRule.ANY, FUEL_UNLIMITED: true, THRUST_N: 1e6, BOOST_THRUST_N: 4e6, EXHAUST_SPEED_M_S: 1e7 }),
  ].map((record) => {
    const bytes = packPVD(record);
    const back = PVD.PVD.getRootAsPVD(new flatbuffers.ByteBuffer(bytes)).unpack();
    assert.deepEqual(packPVD(back), bytes, `${record.VEHICLE_ID}: read and written again, the same bytes`);
    return { back, bytes };
  });
  const suits = (v, naif, solid) => v.BODY_RULE === pvdBodyRule.ANY || (v.BODY_RULE === pvdBodyRule.SOLID_GROUND && solid) || (v.BODY_RULE === pvdBodyRule.LISTED && v.BODY_NAIF_IDS.includes(naif));
  const menu = (naif, solid) => vehicles.filter((v) => suits(v.back, naif, solid)).map((v) => v.back.VEHICLE_ID);
  assert.deepEqual(menu(399, true), ['c172p', 'viper', 'fighter']);
  assert.deepEqual(menu(301, true), ['viper', 'fighter']);
  assert.deepEqual(menu(599, false), ['fighter'], 'nothing drives on Jupiter');
  assert.ok(Number.isNaN(vehicles[1].back.EMPTY_MASS_KG) && vehicles[2].back.WHEEL_COUNT === -1, 'not stated');
  assert.equal(vehicles[2].back.BOOST_THRUST_N, 4e6);

  // What a module says of its vehicles, so that the engine and the menu carry no such figures themselves.
  const described = (name) => PVD.PVD.getRootAsPVD(new flatbuffers.ByteBuffer(new Uint8Array(fs.readFileSync(path.join(tmp, name))))).unpack();
  const plane = described('plane.pvd'), rover = described('rover.pvd');
  assert.deepEqual([plane.START_HEIGHT_M, plane.START_SPEED_M_S, plane.RUNWAY_LENGTH_M, plane.WHEELS], [1500.5, 55, 640.25, []]);
  assert.deepEqual(rover.WHEELS.map((w) => [w.RADIUS_M, w.WIDTH_M]), [[0.25, NaN], [0.25, 0.215625], [0.25, 0.23125], [0.25, 0.246875]]);
  assert.equal(rover.WHEELS.length, outputs.rover.out.wheelsLength(), 'one for each wheel of the OUTPUT');
  assert.ok([rover.START_HEIGHT_M, rover.START_SPEED_M_S, rover.RUNWAY_LENGTH_M].every(Number.isNaN), 'not stated');

  // The wide records.
  assert.deepEqual([REC.RecordTypeExtended.PVD, REC.RecordTypeExtended.PVS], [354, 355]);
  const wide = [['PVD', vehicles[2].bytes], ['PVS', outputs.rover.bytes]].map(([standard, bytes]) => make(REC.RecordT, { standard, EXTENDED_TYPE: REC.RecordTypeExtended[standard], EXTENDED_VALUE: [...bytes] }));
  const records = REC.REC.getRootAsREC(new flatbuffers.ByteBuffer(pack(REC.REC.finishRECBuffer, make(REC.RECT, { RECORDS: wide })))).unpack().RECORDS;
  assert.deepEqual(Uint8Array.from(records[1].EXTENDED_VALUE), outputs.rover.bytes);

  const sizes = Object.keys(outputs).map((n) => `${n} ${inputs[n].length} in, ${outputs[n].bytes.length} out`).join('; ');
  console.log(`PASS $PVS and $PVD: a plane, a rover and a spacecraft step through JavaScript and C++ (bytes: ${sizes})`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
