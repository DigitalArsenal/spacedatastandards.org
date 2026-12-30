#!/usr/bin/env node
// One E2E for 1.397.0: the new wide standard $PNT (365, stack #4367) and append-only extensions of 7 standards
// (stack #4469 on $GVH, #4457 on $PPS, $PNL and $OOE, #2217 on $GNC and $MNV, #2273 on $CAT).
//
// lib/additive-wave.mjs says what it checks, against v1.396.0. Beside that, one $REC carries every record of the
// release by its own bytes, and $EPM is the released file, byte for byte. The records are fixtures: the vehicles,
// arrays, sensors and maneuvers are those the issues name, and figures that nobody published are made up.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkWave, doubles, members, near, openWave, plain, strings } from './lib/additive-wave.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PRIOR = '1.396.0';

const ADDED = {
  GVH: { // #4469
    VehicleType: members(16, 'LUNAR_TERRAIN_VEHICLE', 'PLANETARY_ROVER'),
    DriveType: members(5, 'WHEELED_4X4_ALL_STEER', 'WHEELED_6X6_ROCKER_BOGIE'),
    gvhPowerSource: members(0, 'UNSPECIFIED', 'FUEL_INTERNAL_COMBUSTION', 'BATTERY', 'SOLAR_BATTERY', 'RTG_RADIOISOTOPE', 'NUCLEAR_FISSION', 'HYBRID_ELECTRIC'),
    gvhControlMode: members(0, 'UNSPECIFIED', 'CREWED', 'TELEOPERATED', 'AUTONOMOUS', 'SUPERVISED_AUTONOMY'),
    gvhNavSolutionSource: members(0, 'UNSPECIFIED', 'GNSS', 'VISION_TERRAIN_RELATIVE', 'LANDER_BEACON', 'LUNANET_RELAY', 'DEAD_RECKONING', 'CELESTIAL_POLARIZATION', 'FUSED_MULTI_SENSOR'),
    gvhDevelopmentStatus: members(0, 'UNSPECIFIED', 'CONCEPT', 'PROTOTYPE', 'IN_DEVELOPMENT', 'QUALIFIED', 'OPERATIONAL', 'RETIRED'),
    GVH: [
      ...strings('CENTRAL_BODY', 'REFERENCE_FRAME'),
      'POWER_SOURCE:gvhPowerSource=UNSPECIFIED',
      'BATTERY_SOC:float=nan',
      'CONTROL_MODE:gvhControlMode=UNSPECIFIED',
      'CREW_ONBOARD:uint8=0',
      'NAV_SOLUTION_SOURCE:gvhNavSolutionSource=UNSPECIFIED',
      'DEVELOPMENT_STATUS:gvhDevelopmentStatus=UNSPECIFIED',
    ],
  },
  PPS: { // #4457
    ppsDeployableType: members(0, 'UNSPECIFIED', 'FIXED', 'FOLDED_ONE_SHOT', 'ROLL_OUT_ONE_SHOT', 'ROLL_OUT_RETRACTABLE', 'FOLDED_RETRACTABLE'),
    ppsSolarArray: ['DEPLOYABLE_TYPE:ppsDeployableType=UNSPECIFIED', 'FULL_AREA_M2:double=0.0', 'RATED_DEPLOY_CYCLES:uint32=0', 'EXTENSION_FRACTION:[double]'],
    ppsTelemetry: ['SOLAR_ARRAY_EXTENSION_FRACTION:[double]'],
  },
  PNL: { // #4457
    PNLPanel: ['EXTENSION_FRACTION:double=1.0', 'EXTENSION_EPOCHS_S:[double]', 'EXTENSION_SCHEDULE:[double]'],
  },
  OOE: { // #4457
    eventCategory: members(21, 'RETRACTION', 'PARTIAL_DEPLOYMENT'),
    OOE: doubles('EXTENSION_FRACTION'),
  },
  PNT: { // #4367
    pntSourceType: members(0, 'UNSPECIFIED', 'GNSS', 'CELESTIAL_STAR', 'CELESTIAL_SUN', 'CELESTIAL_MOON', 'SKY_POLARIZATION', 'MAGNETIC', 'INERTIAL', 'VISION_OPTICAL', 'TERRAIN_RELATIVE', 'RF_OPPORTUNITY', 'FUSED'),
    pntGnssStatus: members(0, 'UNSPECIFIED', 'AVAILABLE', 'DEGRADED', 'JAMMED', 'SPOOFED', 'DENIED'),
    pntTwilightPhase: members(0, 'UNSPECIFIED', 'DAYLIGHT', 'CIVIL_TWILIGHT', 'NAUTICAL_TWILIGHT', 'ASTRONOMICAL_TWILIGHT', 'NIGHT'),
    pntFixAvailability: members(0, 'UNSPECIFIED', 'AVAILABLE', 'DEGRADED', 'UNAVAILABLE'),
    PNT: [
      ...strings('ID', 'PLATFORM_ID', 'SENSOR_ID', 'EPOCH'),
      'SOURCE_TYPE:pntSourceType=UNSPECIFIED',
      'CONTRIBUTING_SOURCES:[pntSourceType]',
      'AVAILABILITY:pntFixAvailability=UNSPECIFIED',
      'GNSS_STATUS:pntGnssStatus=UNSPECIFIED',
      ...doubles('LATITUDE_DEG', 'LONGITUDE_DEG', 'ALTITUDE_M', 'HORIZONTAL_POS_SIGMA_M', 'VERTICAL_POS_SIGMA_M'),
      ...doubles('HEADING_DEG', 'HEADING_SIGMA_DEG', 'PITCH_DEG', 'PITCH_SIGMA_DEG', 'ROLL_DEG', 'ROLL_SIGMA_DEG', 'TIME_TO_FIX_S'),
      ...doubles('SUN_ELEVATION_DEG', 'MOON_ELEVATION_DEG', 'MOON_ILLUMINATION_FRACTION'),
      'TWILIGHT_PHASE:pntTwilightPhase=UNSPECIFIED',
      ...doubles('CLOUD_COVER_FRACTION'),
      ...strings('CENTRAL_BODY', 'REFERENCE_FRAME'),
      ...doubles('CONFIDENCE'),
      'PROVENANCE_SOURCE:string',
    ],
  },
  GNC: { // #2217
    gncAutonomyLevel: members(0, 'UNSPECIFIED', 'GROUND_COMMANDED', 'ONBOARD_SEQUENCED', 'SUPERVISED_AUTONOMY', 'FULL_ONBOARD_AUTONOMY'),
    gncNavSensorType: members(0, 'UNSPECIFIED', 'STAR_TRACKER', 'OPTICAL_CENTROID', 'OPTICAL_LANDMARK_TRN', 'LIDAR_ALTIMETER', 'RADIOMETRIC_GROUND', 'RF_INTERSATELLITE', 'CELESTIAL_POLARIZATION', 'INERTIAL_IMU', 'FUSED_OPTICAL_INERTIAL'),
    GNC: ['AUTONOMY_LEVEL:gncAutonomyLevel=UNSPECIFIED', 'NAV_SENSOR_TYPES:[gncNavSensorType]', 'TARGET_BODY_ID:string'],
  },
  MNV: { // #2217
    MNV: ['AUTONOMOUSLY_COMPUTED:bool=false', 'AUTONOMY_LEVEL:uint8=0', 'NAV_SENSOR_SOURCE:string'],
  },
  CAT: { // #2273
    catUnRegistrationStatus: members(0, 'UNSPECIFIED', 'REGISTERED', 'UNREGISTERED', 'PENDING_NOTIFICATION', 'EXEMPT_DEBRIS'),
    CAT: ['UN_REGISTRATION_STATUS:catUnRegistrationStatus=UNSPECIFIED', ...strings('UN_STATE_OF_REGISTRY', 'UN_REGISTRATION_DOC', 'UN_REGISTRATION_DATE')],
  },
  REC: { RecordTypeExtended: members(365, 'PNT') },
};

// A record of $REC carries each of these standards as its own bytes, so the union of them all stays unset.
const wave = await openWave({ added: ADDED, hidden: { REC: { Record: ['value'] } } });
const { M, make, encode, decode } = wave;
const { VehicleType, DriveType, GVHEngineType, gvhPowerSource, gvhControlMode, gvhNavSolutionSource, gvhDevelopmentStatus } = M.GVH;
const { eventCategory: Event, eventResult: Result } = M.OOE;
const { pntSourceType: Source, pntGnssStatus: Gnss, pntTwilightPhase: Sky, pntFixAvailability: Fix } = M.PNT;
const { gncAutonomyLevel: Autonomy, gncNavSensorType: NavSensor } = M.GNC;
const { catUnRegistrationStatus: Registration } = M.CAT;

// ---- The array of the $PPS, $PNL and $OOE cases: out, in to 40 %, stowed, out again. One sample every 600 s.
const ARRAY = { id: 'example/solvan-roll-out-array', epoch: Date.UTC(2026, 11, 20, 6), area: 12, efficiency: 0.3, solar: 1361 };
const SAMPLES_S = [0, 600, 1200, 1800, 2400, 3000];
const EXTENSION = [0, 1, 1, 0.4, 0, 1];
const at = (seconds) => new Date(ARRAY.epoch + seconds * 1000).toISOString();
const arrayEvent = (name, category, seconds, extension) => make('OOE', 'OOE', {
  ID: `ooe/example-roll-out-${name}`,
  ORIG_OBJECT_ID: ARRAY.id,
  CATEGORY: category,
  RESULT: Result.NOMINAL,
  EVENT_TIME: at(seconds),
  EVENT_TYPE: 'SOLAR_ARRAY',
  EXTENSION_FRACTION: extension,
});

// ---- The maneuver of the $GNC and $MNV cases: Hera at Didymos, navigating by the centroid of the body.
const HERA = { id: '2024-180A', time: '2026-12-10T08:00:00Z', dv: [3e-5, -4e-5, 0] };

const CASES = {
  GVH: {
    pegasus: make('GVH', 'GVH', {
      SPEED: 2.5, // m/s
      HEADING: 135,
      VEHICLE_TYPE: VehicleType.LUNAR_TERRAIN_VEHICLE,
      DRIVE_TYPE: DriveType.WHEELED_4X4_ALL_STEER,
      ENGINE_RUNNING: 1,
      CENTRAL_BODY: 'MOON',
      REFERENCE_FRAME: 'MOON_ME',
      POWER_SOURCE: gvhPowerSource.SOLAR_BATTERY,
      BATTERY_SOC: 0.82,
      CONTROL_MODE: gvhControlMode.SUPERVISED_AUTONOMY,
      CREW_ONBOARD: 2,
      NAV_SOLUTION_SOURCE: gvhNavSolutionSource.VISION_TERRAIN_RELATIVE,
      DEVELOPMENT_STATUS: gvhDevelopmentStatus.IN_DEVELOPMENT,
    }),
    marsRover: make('GVH', 'GVH', {
      VEHICLE_TYPE: VehicleType.PLANETARY_ROVER,
      DRIVE_TYPE: DriveType.WHEELED_6X6_ROCKER_BOGIE,
      CENTRAL_BODY: 'MARS',
      REFERENCE_FRAME: 'IAU_MARS',
      POWER_SOURCE: gvhPowerSource.RTG_RADIOISOTOPE,
      BATTERY_SOC: 0, // an empty battery is a statement
      CONTROL_MODE: gvhControlMode.AUTONOMOUS,
      NAV_SOLUTION_SOURCE: gvhNavSolutionSource.DEAD_RECKONING,
      DEVELOPMENT_STATUS: gvhDevelopmentStatus.OPERATIONAL,
    }),
    tank: make('GVH', 'GVH', { SPEED: 12, VEHICLE_TYPE: VehicleType.MBT, DRIVE_TYPE: DriveType.TRACKED, FUEL_LEVEL: 0.5 }), // as before 1.397.0
  },
  PPS: {
    rollOut: make('PPS', 'PPS', {
      RUN_ID: 'pps/example-roll-out',
      STATUS: M.PPS.ppsStatus.Nominal,
      PRODUCTS: [M.PPS.ppsProduct.Power],
      SCENARIO: make('PPS', 'ppsScenario', {
        SCENARIO_ID: 'example-roll-out',
        START_EPOCH_MS: BigInt(ARRAY.epoch),
        DURATION_S: 3000,
        STEP_S: 600,
        OBJECT_ID: ARRAY.id,
        SOLAR_ARRAY: make('PPS', 'ppsSolarArray', {
          AREA_M2: ARRAY.area,
          EFFICIENCY: ARRAY.efficiency,
          SOLAR_CONSTANT_W_M2: ARRAY.solar,
          DEPLOYABLE_TYPE: M.PPS.ppsDeployableType.ROLL_OUT_RETRACTABLE,
          FULL_AREA_M2: ARRAY.area,
          RATED_DEPLOY_CYCLES: 100,
          EXTENSION_FRACTION: EXTENSION,
        }),
      }),
      TELEMETRY: make('PPS', 'ppsTelemetry', {
        SAMPLE_COUNT: SAMPLES_S.length,
        ELAPSED_S: SAMPLES_S,
        ILLUMINATION: SAMPLES_S.map(() => 1),
        GENERATED_POWER_W: EXTENSION.map((x) => ARRAY.area * x * ARRAY.efficiency * ARRAY.solar),
        SOLAR_ARRAY_EXTENSION_FRACTION: EXTENSION,
      }),
    }),
    rosa: make('PPS', 'PPS', {
      RUN_ID: 'pps/example-iss-rosa',
      SCENARIO: make('PPS', 'ppsScenario', { SOLAR_ARRAY: make('PPS', 'ppsSolarArray', { AREA_M2: 60, DEPLOYABLE_TYPE: M.PPS.ppsDeployableType.ROLL_OUT_ONE_SHOT }) }),
    }),
  },
  PNL: {
    rollOut: make('PNL', 'PNL', {
      OBJECT_ID: ARRAY.id,
      BODY_FRAME: 'SC_BODY',
      EPOCH: at(0),
      PANELS: [
        make('PNL', 'PNLPanel', { PANEL_ID: 'array', AREA_M2: ARRAY.area, NORMAL_Z: 1, TRACKING_MODE: M.PNL.pnlTrackingMode.SUN_TRACKING, EXTENSION_FRACTION: EXTENSION[0], EXTENSION_EPOCHS_S: SAMPLES_S, EXTENSION_SCHEDULE: EXTENSION }),
        make('PNL', 'PNLPanel', { PANEL_ID: 'body', AREA_M2: 2, NORMAL_X: 1 }), // as before 1.397.0
      ],
    }),
  },
  OOE: {
    deploy: arrayEvent('deploy', Event.DEPLOYMENT, SAMPLES_S[1], 1),
    partial: arrayEvent('partial', Event.PARTIAL_DEPLOYMENT, SAMPLES_S[3], 0.4),
    retract: arrayEvent('retract', Event.RETRACTION, SAMPLES_S[4], 0),
    redeploy: arrayEvent('redeploy', Event.DEPLOYMENT, SAMPLES_S[5], 1),
    undock: make('OOE', 'OOE', { ID: 'ooe/example-undock', CATEGORY: Event.UNDOCK, RESULT: Result.NOMINAL }), // as before 1.397.0
  },
  PNT: {
    skypass: make('PNT', 'PNT', {
      ID: 'pnt/example-skypass-0001',
      PLATFORM_ID: 'entity/example-uas',
      SENSOR_ID: 'skypass/unit-0001',
      EPOCH: '2026-12-28T22:45:00Z',
      SOURCE_TYPE: Source.FUSED,
      CONTRIBUTING_SOURCES: [Source.SKY_POLARIZATION, Source.CELESTIAL_STAR, Source.CELESTIAL_MOON],
      AVAILABILITY: Fix.AVAILABLE,
      GNSS_STATUS: Gnss.JAMMED,
      LATITUDE_DEG: 34.7304,
      LONGITUDE_DEG: -86.5861,
      ALTITUDE_M: 450,
      HORIZONTAL_POS_SIGMA_M: 180,
      VERTICAL_POS_SIGMA_M: 60,
      HEADING_DEG: 271.4,
      HEADING_SIGMA_DEG: 0.1,
      PITCH_DEG: 1.5,
      PITCH_SIGMA_DEG: 0.2,
      ROLL_DEG: -2.25,
      ROLL_SIGMA_DEG: 0.2,
      TIME_TO_FIX_S: 1.5,
      SUN_ELEVATION_DEG: -3.5,
      MOON_ELEVATION_DEG: 21,
      MOON_ILLUMINATION_FRACTION: 0.78,
      TWILIGHT_PHASE: Sky.CIVIL_TWILIGHT,
      CLOUD_COVER_FRACTION: 0.15,
      CENTRAL_BODY: 'EARTH',
      REFERENCE_FRAME: 'WGS84',
      CONFIDENCE: 0.93,
      PROVENANCE_SOURCE: 'Synthetic round-trip fixture',
    }),
    headingOnly: make('PNT', 'PNT', { // a polarization compass: north, and no position
      ID: 'pnt/example-heading-only',
      SOURCE_TYPE: Source.SKY_POLARIZATION,
      AVAILABILITY: Fix.AVAILABLE,
      GNSS_STATUS: Gnss.DENIED,
      HEADING_DEG: 0,
      HEADING_SIGMA_DEG: 0.3,
    }),
    moonRover: make('PNT', 'PNT', {
      ID: 'pnt/example-moon-rover',
      SOURCE_TYPE: Source.TERRAIN_RELATIVE,
      AVAILABILITY: Fix.DEGRADED,
      GNSS_STATUS: Gnss.DENIED,
      LATITUDE_DEG: -89.45,
      LONGITUDE_DEG: 222.7,
      HORIZONTAL_POS_SIGMA_M: 10,
      CENTRAL_BODY: 'MOON',
      REFERENCE_FRAME: 'MOON_ME',
    }),
  },
  GNC: {
    hera: make('GNC', 'GNC', {
      INVOCATION_ID: 'gnc/example-hera-0001',
      OBJECT_ID: HERA.id,
      ENVELOPE_KIND: M.GNC.gncEnvelopeKind.STEP_OUTPUT,
      INVOCATION_TIME_NS: BigInt(Date.parse(HERA.time)) * 1000000n,
      BURN_REQUESTED: true,
      BURN_APPLIED: true,
      AUTONOMY_LEVEL: Autonomy.FULL_ONBOARD_AUTONOMY,
      NAV_SENSOR_TYPES: [NavSensor.OPTICAL_CENTROID, NavSensor.STAR_TRACKER, NavSensor.INERTIAL_IMU],
      TARGET_BODY_ID: '65803 Didymos',
    }),
  },
  MNV: {
    hera: make('MNV', 'MNV', {
      ID: 'mnv/example-hera-0001',
      ORIG_OBJECT_ID: HERA.id,
      STATUS: M.MNV.maneuverStatus.EXECUTED,
      EVENT_START_TIME: HERA.time,
      DELTA_VEL: Math.hypot(...HERA.dv),
      DELTA_VEL_U: HERA.dv[0],
      DELTA_VEL_V: HERA.dv[1],
      DELTA_VEL_W: HERA.dv[2],
      AUTONOMOUSLY_COMPUTED: true,
      AUTONOMY_LEVEL: Autonomy.FULL_ONBOARD_AUTONOMY,
      NAV_SENSOR_SOURCE: 'OPTICAL_CENTROID',
    }),
    ground: make('MNV', 'MNV', { ID: 'mnv/example-ground', AUTONOMY_LEVEL: Autonomy.GROUND_COMMANDED, NAV_SENSOR_SOURCE: 'RADIOMETRIC_GROUND' }),
  },
  CAT: {
    registered: make('CAT', 'CAT', {
      OBJECT_NAME: 'EXAMPLE REGISTERED',
      NORAD_CAT_ID: 99001,
      UN_REGISTRATION_STATUS: Registration.REGISTERED,
      UN_STATE_OF_REGISTRY: 'Luxembourg',
      UN_REGISTRATION_DOC: 'ST/SG/SER.E/1142',
      UN_REGISTRATION_DATE: '2023-08-04',
    }),
    unregistered: make('CAT', 'CAT', { OBJECT_NAME: 'EXAMPLE UNREGISTERED', NORAD_CAT_ID: 99002, UN_REGISTRATION_STATUS: Registration.UNREGISTERED }),
    unchecked: make('CAT', 'CAT', { OBJECT_NAME: 'EXAMPLE UNCHECKED', NORAD_CAT_ID: 99003 }), // as before 1.397.0
  },
};
// One $REC with every record above. A standard with an ordinal in RecordTypeExtended is tagged with it; the others go by name.
const { RecordTypeExtended } = M.REC;
CASES.REC = { all: make('REC', 'REC', { RECORDS: Object.entries(CASES).flatMap(([code, records]) => Object.values(records).map((record) => make('REC', 'Record', { standard: code, EXTENDED_TYPE: RecordTypeExtended[code] ?? RecordTypeExtended.NONE, EXTENDED_VALUE: [...encode(code, record)] }))) }) };

const REQUIRED = { PNL: { OBJECT_ID: 'bare' } };

// ---- What the records mean together.
const together = (read) => {
  { // #4469
    const ltv = read('GVH', 'pegasus'), rover = read('GVH', 'marsRover'), tank = read('GVH', 'tank');
    assert.deepEqual([ltv.VEHICLE_TYPE, ltv.DRIVE_TYPE, ltv.CENTRAL_BODY, ltv.REFERENCE_FRAME], [16, 5, 'MOON', 'MOON_ME']);
    assert.deepEqual([ltv.CONTROL_MODE, ltv.NAV_SOLUTION_SOURCE, ltv.CREW_ONBOARD], [gvhControlMode.SUPERVISED_AUTONOMY, gvhNavSolutionSource.VISION_TERRAIN_RELATIVE, 2]);
    near(ltv.BATTERY_SOC, 0.82, 1e-7, 'state of charge');
    assert.ok(rover.BATTERY_SOC === 0 && Number.isNaN(tank.BATTERY_SOC), 'an empty battery is not an unknown one');
    assert.ok(tank.CENTRAL_BODY === null && tank.CONTROL_MODE === gvhControlMode.UNSPECIFIED && tank.VEHICLE_TYPE === VehicleType.MBT, 'a vehicle of before states none of it');
    assert.equal(GVHEngineType.ELECTRIC, 5);
  }
  { // #4457: the scenario, the telemetry, the panel and the events tell one story.
    const { SCENARIO, TELEMETRY } = read('PPS', 'rollOut'), array = SCENARIO.SOLAR_ARRAY, [panel, fixed] = read('PNL', 'rollOut').PANELS;
    assert.deepEqual([array.EXTENSION_FRACTION.length, TELEMETRY.SOLAR_ARRAY_EXTENSION_FRACTION.length, TELEMETRY.ELAPSED_S.length], Array(3).fill(TELEMETRY.SAMPLE_COUNT), 'one extension per sample');
    TELEMETRY.SOLAR_ARRAY_EXTENSION_FRACTION.forEach((x, i) => assert.equal(TELEMETRY.GENERATED_POWER_W[i], array.FULL_AREA_M2 * x * array.EFFICIENCY * array.SOLAR_CONSTANT_W_M2, 'the power goes with the area that is out'));
    assert.ok(array.DEPLOYABLE_TYPE === M.PPS.ppsDeployableType.ROLL_OUT_RETRACTABLE && array.RATED_DEPLOY_CYCLES > 1, 'it can come in again');
    const rosa = read('PPS', 'rosa').SCENARIO.SOLAR_ARRAY;
    assert.ok(rosa.FULL_AREA_M2 === 0 && rosa.RATED_DEPLOY_CYCLES === 0 && rosa.EXTENSION_FRACTION.length === 0, 'AREA_M2 stands, deployed once and out throughout');
    assert.deepEqual([panel.EXTENSION_EPOCHS_S, panel.EXTENSION_SCHEDULE], [TELEMETRY.ELAPSED_S, array.EXTENSION_FRACTION], 'the panel follows the same schedule');
    assert.ok(panel.EXTENSION_FRACTION === 0 && fixed.EXTENSION_FRACTION === 1 && fixed.EXTENSION_SCHEDULE.length === 0, 'stowed is stated; a panel that states nothing is at its full size');
    const events = ['deploy', 'partial', 'retract', 'redeploy'].map((n) => read('OOE', n));
    for (const e of events) {
      const i = SAMPLES_S.indexOf((Date.parse(e.EVENT_TIME) - Number(SCENARIO.START_EPOCH_MS)) / 1000);
      assert.equal(e.EXTENSION_FRACTION, array.EXTENSION_FRACTION[i], `${e.ID}: the extension at its time`);
    }
    assert.deepEqual(events.map((e) => e.CATEGORY), [11, 22, 21, 11]);
    assert.ok(Number.isNaN(read('OOE', 'undock').EXTENSION_FRACTION), 'an event of another kind has none, and not 0');
  }
  { // #4367
    const fix = read('PNT', 'skypass'), heading = read('PNT', 'headingOnly'), rover = read('PNT', 'moonRover');
    assert.ok(fix.GNSS_STATUS === Gnss.JAMMED && fix.SOURCE_TYPE === Source.FUSED && fix.CONTRIBUTING_SOURCES.includes(Source.SKY_POLARIZATION) && !fix.CONTRIBUTING_SOURCES.includes(Source.GNSS), 'a fix without GNSS');
    assert.ok(fix.TWILIGHT_PHASE === Sky.CIVIL_TWILIGHT && fix.SUN_ELEVATION_DEG < 0 && fix.SUN_ELEVATION_DEG >= -6, 'the phase is that of the Sun elevation');
    assert.ok(heading.HEADING_DEG === 0 && Number.isNaN(heading.LATITUDE_DEG) && Number.isNaN(heading.PITCH_DEG), 'due north is a heading, and no position is not 0, 0');
    assert.deepEqual([rover.CENTRAL_BODY, rover.REFERENCE_FRAME], ['MOON', read('GVH', 'pegasus').REFERENCE_FRAME]);
  }
  { // #2217: the flight software's record and the maneuver's agree.
    const gnc = read('GNC', 'hera'), mnv = read('MNV', 'hera'), ground = read('MNV', 'ground');
    assert.ok(mnv.ORIG_OBJECT_ID === gnc.OBJECT_ID && BigInt(Date.parse(mnv.EVENT_START_TIME)) * 1000000n === gnc.INVOCATION_TIME_NS);
    assert.ok(mnv.AUTONOMOUSLY_COMPUTED && mnv.AUTONOMY_LEVEL === gnc.AUTONOMY_LEVEL && gnc.AUTONOMY_LEVEL === 4, '$MNV carries the ordinal of gncAutonomyLevel');
    assert.ok(gnc.NAV_SENSOR_TYPES.includes(NavSensor[mnv.NAV_SENSOR_SOURCE]) && NavSensor[ground.NAV_SENSOR_SOURCE] === 5, '$MNV names a member of gncNavSensorType');
    assert.ok(!ground.AUTONOMOUSLY_COMPUTED && ground.AUTONOMY_LEVEL === Autonomy.GROUND_COMMANDED);
  }
  { // #2273
    const yes = read('CAT', 'registered'), no = read('CAT', 'unregistered'), unchecked = read('CAT', 'unchecked');
    assert.deepEqual([yes.UN_REGISTRATION_STATUS, yes.UN_REGISTRATION_DOC], [Registration.REGISTERED, 'ST/SG/SER.E/1142']);
    assert.ok(no.UN_REGISTRATION_STATUS === Registration.UNREGISTERED && no.UN_REGISTRATION_DOC === null && no.UN_REGISTRATION_DATE === null);
    assert.equal(unchecked.UN_REGISTRATION_STATUS, Registration.UNSPECIFIED, 'nobody looked, which is not unregistered');
  }
  { // $REC: every record comes back from its own bytes.
    const { RECORDS } = read('REC', 'all'), sent = Object.entries(CASES).filter(([code]) => code !== 'REC').flatMap(([code, records]) => Object.values(records).map((record) => [code, record]));
    assert.equal(RECORDS.length, sent.length);
    sent.forEach(([code, record], i) => {
      assert.equal(RECORDS[i].standard, code);
      assert.deepEqual(plain(decode(code, RECORDS[i].EXTENDED_VALUE)), plain(record), `$REC carries $${code}`);
    });
    const wide = Object.fromEntries(RECORDS.filter((r) => r.EXTENDED_TYPE !== 0).map((r) => [r.standard, r.EXTENDED_TYPE]));
    assert.deepEqual(wide, { PPS: 273, PNT: 365, GNC: 319 }, 'the standards beyond the 255 of the union');
  }
};

// ---- FlatSQL: the new fields are columns.
const sql = async (ingest) => {
  const fixes = await ingest('PNT'), vehicles = await ingest('GVH'), events = await ingest('OOE'), maneuvers = await ingest('MNV'), invocations = await ingest('GNC'), catalog = await ingest('CAT');
  assert.deepEqual(await fixes(`SELECT ID FROM PNT WHERE GNSS_STATUS = ${Gnss.JAMMED} AND TWILIGHT_PHASE = ${Sky.CIVIL_TWILIGHT}`), [['pnt/example-skypass-0001']]);
  assert.deepEqual(await fixes('SELECT ID FROM PNT WHERE HEADING_SIGMA_DEG <= 0.3 ORDER BY HEADING_SIGMA_DEG'), [['pnt/example-skypass-0001'], ['pnt/example-heading-only']]);
  assert.deepEqual(await vehicles(`SELECT REFERENCE_FRAME FROM GVH WHERE CENTRAL_BODY = 'MOON' AND CONTROL_MODE = ${gvhControlMode.SUPERVISED_AUTONOMY}`), [['MOON_ME']]);
  assert.deepEqual(await events(`SELECT ID FROM OOE WHERE CATEGORY IN (${Event.RETRACTION}, ${Event.PARTIAL_DEPLOYMENT}) ORDER BY EXTENSION_FRACTION`), [['ooe/example-roll-out-retract'], ['ooe/example-roll-out-partial']]);
  assert.deepEqual(await maneuvers("SELECT ID FROM MNV WHERE NAV_SENSOR_SOURCE = 'OPTICAL_CENTROID'"), [['mnv/example-hera-0001']]);
  assert.deepEqual(await invocations(`SELECT TARGET_BODY_ID FROM GNC WHERE AUTONOMY_LEVEL = ${Autonomy.FULL_ONBOARD_AUTONOMY}`), [['65803 Didymos']], 'a column after vectors');
  assert.deepEqual(await catalog(`SELECT OBJECT_NAME FROM CAT WHERE UN_REGISTRATION_STATUS = ${Registration.UNREGISTERED}`), [['EXAMPLE UNREGISTERED']]);
};

// ---- $EPM is signed over its own schema: this release leaves the file as it was.
const epm = 'schema/EPM/main.fbs';
assert.ok(fs.readFileSync(path.join(root, epm)).equals(execFileSync('git', ['-C', root, 'show', `v${PRIOR}:${epm}`])), '$EPM is not touched');

await checkWave(wave, {
  release: '1.397.0',
  prior: PRIOR,
  cases: CASES,
  required: REQUIRED,
  unreferenced: ['VehicleType', 'DriveType'], // $GVH carries both as ubyte
  control: { code: 'PNT', name: 'skypass', field: 'HEADING_SIGMA_DEG' },
  together,
  sql,
});
