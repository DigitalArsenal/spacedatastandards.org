#!/usr/bin/env node
// One E2E for 1.392.0: append-only extensions of 6 standards (stack #3987, #3466, #3312, #2878, #2775, #2019,
// plus forward-enabling additive fields for #4227/#1973 on $MNV and #2779 on $EXO).
//
// lib/additive-wave.mjs checks wire compatibility against v1.391.0, slot preservation, default values,
// round-trip equality across all new enums/tables/fields, and FlatSQL querying.
import assert from 'node:assert/strict';
import { checkWave, doubles, members, near, openWave, strings } from './lib/additive-wave.mjs';

const WARHEAD_ENUM = members(
  0,
  'UNSPECIFIED',
  'HE_FRAG',
  'BLAST_FRAG',
  'SHAPED_CHARGE',
  'SHAPED_CHARGE_TANDEM',
  'EFP_WIDE_CONE',
  'LINEAR_SHAPED_CHARGE',
  'THERMOBARIC',
  'PENETRATOR',
  'KINETIC_HTK',
  'SUBMUNITION',
  'OTHER',
);

const ADDED = {
  WPN: { // #3987, #2775, #3466
    WeaponType: members(23, 'ROCKET_GUIDED', 'FLUID_PROJECTILE_CUAS', 'HEL', 'HPM', 'DEW_OTHER'),
    wpnWarheadKind: WARHEAD_ENUM,
    WPNEngagementEnvelope: doubles('RATE_OF_FIRE_RPM', 'SLEW_RATE_DEG_S', 'PROJECTILE_ENERGY_J'),
    WPNWarheadProfile: [
      'WARHEAD_TYPE:wpnWarheadKind=UNSPECIFIED',
      ...doubles('WARHEAD_MASS_KG', 'LINER_DIAMETER_M', 'NOMINAL_STANDOFF_M'),
      'TARGET_CLASS_COUPLING:string',
      'ESTIMATE_UNCERTAINTY_FRAC:double=nan',
      'PROVENANCE_NOTE:string',
    ],
    WPNDirectedEnergyParams: [
      'EMITTER_ARCHITECTURE:string',
      ...doubles('WAVELENGTH_NM', 'FREQUENCY_GHZ', 'NOMINAL_POWER_KW', 'APERTURE_DIAMETER_M', 'DUTY_CYCLE'),
      'MAGAZINE_PULSES:uint32=0',
      ...doubles('MIN_RANGE_M', 'MAX_RANGE_M', 'ATMOSPHERIC_EXTINCTION_DB_KM'),
      'PROVENANCE_NOTE:string',
    ],
    WPN: ['WARHEAD_PROFILE:WPNWarheadProfile', 'DIRECTED_ENERGY_PARAMS:WPNDirectedEnergyParams'],
  },
  MSL: { // #3312, #2019, #3466
    MissileType: members(19, 'MIDCOURSE_INTERCEPTOR', 'OWA_STRIKE_DRONE'),
    GuidanceLaw: members(11, 'MAN_IN_THE_LOOP', 'HYBRID_MIDCOURSE_MITL'),
    MissilePhase: members(9, 'SEPARATION', 'MIDCOURSE_COAST', 'DIVERT_ATTITUDE_CONTROL', 'ACQUISITION', 'VIRTUAL_INTERCEPT'),
    mslDatalinkKind: members(0, 'NONE', 'DIRECT_LOS', 'AIRBORNE_RELAY', 'SATCOM_BLOS', 'MESH_RELAY'),
    mslDatalinkState: members(0, 'OFF', 'CONNECTED', 'DEGRADED', 'JAMMED', 'LOST'),
    mslWarheadKind: WARHEAD_ENUM,
    MSLWarheadProfile: [
      'WARHEAD_TYPE:mslWarheadKind=UNSPECIFIED',
      ...doubles('WARHEAD_MASS_KG', 'LINER_DIAMETER_M', 'NOMINAL_STANDOFF_M'),
      'TARGET_CLASS_COUPLING:string',
      'ESTIMATE_UNCERTAINTY_FRAC:double=nan',
      'PROVENANCE_NOTE:string',
    ],
    MSLTestFlight: [
      ...strings('TEST_MISSION_ID', 'BOOSTER_VEHICLE', 'LAUNCH_SITE_ID'),
      'OBJECTIVES:[string]',
      'IS_VIRTUAL_INTERCEPT:bool=false',
      ...strings('DEVELOPMENT_STATUS', 'OUTCOME'),
    ],
    MSL: [
      'DATALINK_MODE:mslDatalinkKind=NONE',
      'DATALINK_STATUS:mslDatalinkState=OFF',
      'RELAY_ENTITY_ID:string',
      'DATALINK_LATENCY_MS:float=nan',
      'TERMINAL_AIMPOINT_ID:string',
      'SEEKER_FOV_DEG:float=nan',
      'WARHEAD_PROFILE:MSLWarheadProfile',
      'TEST_FLIGHT:MSLTestFlight',
    ],
  },
  DMG: { // #3466
    ModuleType: members(45, 'STRUCTURAL_PIER', 'STRUCTURAL_SPAN', 'STRUCTURAL_GIRDER'),
    DestructionCause: members(12, 'STRUCTURAL_MEMBER_SEVERANCE', 'PIER_COLLAPSE'),
  },
  EWR: { // #2878
    JammingType: members(19, 'C_UAS_RF_DISRUPTION', 'GNSS_JAMMING'),
    ewrDeploymentKind: members(0, 'UNSPECIFIED', 'HANDHELD', 'VEHICLE_MOUNTED', 'FIXED_SITE', 'AIRBORNE', 'MARITIME'),
    EWRActiveJamming: [
      'TARGET_FREQUENCY_BANDS_MHZ:[string]',
      'DEPLOYMENT_CLASS:ewrDeploymentKind=UNSPECIFIED',
      ...doubles('BEAMWIDTH_DEG', 'EFFECTIVE_RANGE_MIN_M', 'EFFECTIVE_RANGE_MAX_M'),
    ],
  },
  MNV: { // #4227, #1973
    maneuverCharacterization: members(10, 'HEO_SLOT_ACQUISITION', 'OFF_SLOT_INSERTION', 'OFF_STATION_DRIFT'),
  },
  EXO: { // #2779
    EXO: [
      'DIRECT_IMAGING_CONTRAST_LIMIT:EXOParameter',
      ...doubles('DIRECT_IMAGING_WAVELENGTH_UM', 'DIRECT_IMAGING_SEPARATION_ARCSEC'),
      'DIRECT_IMAGING_INSTRUMENT:string',
    ],
  },
};

const wave = await openWave({ added: ADDED });
const { M, make } = wave;

const CASES = {
  WPN: {
    fluidTurret: make('WPN', 'WPN', {
      ENTITY_ID: 'entity/example-cuas-turret',
      NAME: 'Example non-Newtonian fluid C-UAS effector',
      WEAPON_TYPE: M.WPN.WeaponType.FLUID_PROJECTILE_CUAS,
      ENGAGEMENT_ENVELOPE: make('WPN', 'WPNEngagementEnvelope', {
        MAX_RANGE_M: 400,
        RATE_OF_FIRE_RPM: 1200,
        SLEW_RATE_DEG_S: 180,
        PROJECTILE_ENERGY_J: 960,
      }),
    }),
    guidedRocket: make('WPN', 'WPN', {
      ENTITY_ID: 'entity/example-guided-rocket-pod',
      NAME: 'Example laser-guided 70mm rocket',
      WEAPON_TYPE: M.WPN.WeaponType.ROCKET_GUIDED,
      WARHEAD_PROFILE: make('WPN', 'WPNWarheadProfile', {
        WARHEAD_TYPE: M.WPN.wpnWarheadKind.SHAPED_CHARGE_TANDEM,
        WARHEAD_MASS_KG: 4.5,
        LINER_DIAMETER_M: 0.07,
        NOMINAL_STANDOFF_M: 0.25,
        TARGET_CLASS_COUPLING: 'ARMOR',
        ESTIMATE_UNCERTAINTY_FRAC: 0.15,
        PROVENANCE_NOTE: 'Synthetic round-trip fixture',
      }),
    }),
    helEmitter: make('WPN', 'WPN', {
      ENTITY_ID: 'entity/example-hel',
      NAME: 'Example PCSEL HEL',
      WEAPON_TYPE: M.WPN.WeaponType.HEL,
      DIRECTED_ENERGY_PARAMS: make('WPN', 'WPNDirectedEnergyParams', {
        EMITTER_ARCHITECTURE: 'PCSEL_ARRAY',
        WAVELENGTH_NM: 1064,
        NOMINAL_POWER_KW: 50,
        APERTURE_DIAMETER_M: 0.35,
        DUTY_CYCLE: 0.8,
        MAGAZINE_PULSES: 0,
        MIN_RANGE_M: 200,
        MAX_RANGE_M: 5000,
        ATMOSPHERIC_EXTINCTION_DB_KM: 0.4,
        PROVENANCE_NOTE: 'Synthetic round-trip fixture',
      }),
    }),
    hpmEmitter: make('WPN', 'WPN', {
      ENTITY_ID: 'entity/example-hpm',
      NAME: 'Example diamond-PCSS HPM',
      WEAPON_TYPE: M.WPN.WeaponType.HPM,
      DIRECTED_ENERGY_PARAMS: make('WPN', 'WPNDirectedEnergyParams', {
        EMITTER_ARCHITECTURE: 'DIAMOND_PCSS_HPM',
        FREQUENCY_GHZ: 3.0,
        APERTURE_DIAMETER_M: 1.5,
        DUTY_CYCLE: 0.1,
        MAGAZINE_PULSES: 500,
        MIN_RANGE_M: 50,
        MAX_RANGE_M: 1500,
        PROVENANCE_NOTE: 'Synthetic round-trip fixture; power unstated',
      }),
    }),
    defaultWarhead: make('WPN', 'WPN', {
      ENTITY_ID: 'entity/example-default-wpn',
      WEAPON_TYPE: M.WPN.WeaponType.MG_SMALL,
      WARHEAD_PROFILE: make('WPN', 'WPNWarheadProfile', { WARHEAD_TYPE: M.WPN.wpnWarheadKind.UNSPECIFIED }),
    }),
  },
  MSL: {
    mitlCruise: make('MSL', 'MSL', {
      ENTITY_ID: 'entity/example-mitl-cruise',
      TYPE: M.MSL.MissileType.CRUISE,
      GUIDANCE_LAW: M.MSL.GuidanceLaw.HYBRID_MIDCOURSE_MITL,
      PHASE: M.MSL.MissilePhase.TERMINAL,
      DATALINK_MODE: M.MSL.mslDatalinkKind.AIRBORNE_RELAY,
      DATALINK_STATUS: M.MSL.mslDatalinkState.CONNECTED,
      RELAY_ENTITY_ID: 'entity/example-relay-uav',
      DATALINK_LATENCY_MS: 85.5,
      TERMINAL_AIMPOINT_ID: 'aimpoint/bridge-pier-04',
      SEEKER_FOV_DEG: 6.5,
      WARHEAD_PROFILE: make('MSL', 'MSLWarheadProfile', {
        WARHEAD_TYPE: M.MSL.mslWarheadKind.EFP_WIDE_CONE,
        WARHEAD_MASS_KG: 60,
        LINER_DIAMETER_M: 0.42,
        NOMINAL_STANDOFF_M: 2.0,
        TARGET_CLASS_COUPLING: 'REINFORCED_CONCRETE_PIER',
        ESTIMATE_UNCERTAINTY_FRAC: 0.25,
        PROVENANCE_NOTE: 'Synthetic round-trip fixture',
      }),
    }),
    virtualTest: make('MSL', 'MSL', {
      ENTITY_ID: 'entity/example-midcourse-kv',
      TYPE: M.MSL.MissileType.MIDCOURSE_INTERCEPTOR,
      GUIDANCE_LAW: M.MSL.GuidanceLaw.OPTIMAL_GUIDANCE,
      PHASE: M.MSL.MissilePhase.VIRTUAL_INTERCEPT,
      TEST_FLIGHT: make('MSL', 'MSLTestFlight', {
        TEST_MISSION_ID: 'test/example-haste-2027-02',
        BOOSTER_VEHICLE: 'Rocket Lab HASTE',
        LAUNCH_SITE_ID: 'site/mars-lc2-wallops',
        OBJECTIVES: ['SEPARATION', 'DIVERT_PROPULSION', 'ACQUISITION', 'VIRTUAL_INTERCEPT'],
        IS_VIRTUAL_INTERCEPT: true,
        DEVELOPMENT_STATUS: 'FLIGHT_TEST_PENDING',
        OUTCOME: 'PENDING',
      }),
    }),
    owaDrone: make('MSL', 'MSL', {
      ENTITY_ID: 'entity/example-owa',
      TYPE: M.MSL.MissileType.OWA_STRIKE_DRONE,
      GUIDANCE_LAW: M.MSL.GuidanceLaw.MAN_IN_THE_LOOP,
      PHASE: M.MSL.MissilePhase.ACQUISITION,
      DATALINK_MODE: M.MSL.mslDatalinkKind.MESH_RELAY,
      DATALINK_STATUS: M.MSL.mslDatalinkState.DEGRADED,
      WARHEAD_PROFILE: make('MSL', 'MSLWarheadProfile', { WARHEAD_TYPE: M.MSL.mslWarheadKind.UNSPECIFIED }),
    }),
  },
  DMG: {
    bridgeSevered: make('DMG', 'DMG', {
      ENTITY_ID: 'site/example-bridge',
      IS_DESTROYED: 1,
      DESTRUCTION_CAUSE: M.DMG.DestructionCause.PIER_COLLAPSE,
      SUBSYSTEMS: [
        make('DMG', 'DMGSubsystemState', {
          SUBSYSTEM: M.DMG.ModuleType.STRUCTURAL_PIER,
          STATE: M.DMG.ModuleState.DESTROYED,
          HEALTH_BPS: 0,
          CAUSE: M.DMG.DestructionCause.STRUCTURAL_MEMBER_SEVERANCE,
          LABEL: 'pier-04',
        }),
        make('DMG', 'DMGSubsystemState', {
          SUBSYSTEM: M.DMG.ModuleType.STRUCTURAL_GIRDER,
          STATE: M.DMG.ModuleState.CRITICAL,
          HEALTH_BPS: 1500,
          CAUSE: M.DMG.DestructionCause.STRUCTURAL_MEMBER_SEVERANCE,
          LABEL: 'span-04-girder-north',
        }),
        make('DMG', 'DMGSubsystemState', {
          SUBSYSTEM: M.DMG.ModuleType.ENGINE,
          STATE: M.DMG.ModuleState.OPERATIONAL,
          HEALTH_BPS: 10000,
          CAUSE: M.DMG.DestructionCause.NONE,
          LABEL: 'aux-generator',
        }),
      ],
    }),
  },
  EWR: {
    cuasHandheld: make('EWR', 'EWR', {
      SYSTEM_ID: 101,
      HOST_ENTITY_ID: 'entity/example-dronebuster',
      ECM_ACTIVE: true,
      TYPED_JAMMING: [
        make('EWR', 'EWRActiveJamming', {
          TARGET_ENTITY_ID: 'entity/example-small-uas',
          TECHNIQUE: M.EWR.JammingType.C_UAS_RF_DISRUPTION,
          FREQUENCY_MHZ: 2450,
          BANDWIDTH_MHZ: 83.5,
          EIRP_DBW: 10,
          WAVEFORM: M.EWR.WaveformType.NOISE_SWEPT ?? M.EWR.WaveformType.CHIRP,
          TARGET_FREQUENCY_BANDS_MHZ: ['2400-2483.5', '5150-5250', '5725-5875'],
          DEPLOYMENT_CLASS: M.EWR.ewrDeploymentKind.HANDHELD,
          BEAMWIDTH_DEG: 45,
          EFFECTIVE_RANGE_MIN_M: 10,
          EFFECTIVE_RANGE_MAX_M: 2000,
        }),
        make('EWR', 'EWRActiveJamming', {
          TARGET_ENTITY_ID: 'entity/example-small-uas',
          TECHNIQUE: M.EWR.JammingType.GNSS_JAMMING,
          FREQUENCY_MHZ: 1575.42,
          BANDWIDTH_MHZ: 20,
          EIRP_DBW: 5,
          WAVEFORM: M.EWR.WaveformType.CW,
          TARGET_FREQUENCY_BANDS_MHZ: ['1559-1610'],
          DEPLOYMENT_CLASS: M.EWR.ewrDeploymentKind.FIXED_SITE,
          BEAMWIDTH_DEG: 90,
          EFFECTIVE_RANGE_MIN_M: 50,
          EFFECTIVE_RANGE_MAX_M: 5000,
        }),
        make('EWR', 'EWRActiveJamming', {
          TARGET_ENTITY_ID: 'entity/example-radar',
          TECHNIQUE: M.EWR.JammingType.NOISE_BARRAGE,
          DEPLOYMENT_CLASS: M.EWR.ewrDeploymentKind.UNSPECIFIED,
        }),
      ],
    }),
  },
  MNV: {
    heoAcq: make('MNV', 'MNV', {
      ID: 'mnv/example-eks-acq',
      SAT_NO: 99001,
      STATUS: M.MNV.maneuverStatus.DETECTED,
      CHARACTERIZATION: M.MNV.maneuverCharacterization.HEO_SLOT_ACQUISITION,
    }),
    offSlot: make('MNV', 'MNV', {
      ID: 'mnv/example-eks-offslot',
      SAT_NO: 99002,
      STATUS: M.MNV.maneuverStatus.DETECTED,
      CHARACTERIZATION: M.MNV.maneuverCharacterization.OFF_SLOT_INSERTION,
    }),
    offStation: make('MNV', 'MNV', {
      ID: 'mnv/example-tundra-drift',
      SAT_NO: 44552,
      STATUS: M.MNV.maneuverStatus.CONFIRMED,
      CHARACTERIZATION: M.MNV.maneuverCharacterization.OFF_STATION_DRIFT,
    }),
    nominalInPlane: make('MNV', 'MNV', {
      ID: 'mnv/example-inplane',
      SAT_NO: 44552,
      STATUS: M.MNV.maneuverStatus.CONFIRMED,
      CHARACTERIZATION: M.MNV.maneuverCharacterization.IN_PLANE,
    }),
  },
  EXO: {
    jwstDirect: make('EXO', 'EXO', {
      PL_NAME: 'Example-Direct-b',
      HOSTNAME: 'Example-Star',
      RETRIEVED_AT: '2026-12-27T00:00:00Z',
      DIRECT_IMAGING_CONTRAST_LIMIT: make('EXO', 'EXOParameter', {
        VALUE: 1.5e-6,
        LIMIT: 1,
        UNIT: '1',
        REFERENCE_TEXT: 'Synthetic JWST/NIRCam F444W 5-sigma contrast limit',
        RETRIEVED_AT: '2026-12-27T00:00:00Z',
      }),
      DIRECT_IMAGING_WAVELENGTH_UM: 4.44,
      DIRECT_IMAGING_SEPARATION_ARCSEC: 0.75,
      DIRECT_IMAGING_INSTRUMENT: 'JWST/NIRCam-F444W',
    }),
  },
};

const REQUIRED = {
  EXO: { PL_NAME: 'bare', RETRIEVED_AT: '2026-12-27T00:00:00Z' },
};

const together = (read) => {
  const hel = read('WPN', 'helEmitter').DIRECTED_ENERGY_PARAMS;
  const hpm = read('WPN', 'hpmEmitter').DIRECTED_ENERGY_PARAMS;
  assert.ok(!Number.isNaN(hel.WAVELENGTH_NM) && Number.isNaN(hel.FREQUENCY_GHZ), 'HEL carries wavelength, not RF frequency');
  assert.ok(Number.isNaN(hpm.WAVELENGTH_NM) && !Number.isNaN(hpm.FREQUENCY_GHZ) && Number.isNaN(hpm.NOMINAL_POWER_KW), 'HPM carries RF frequency and leaves unstated power NaN');
  near(read('WPN', 'fluidTurret').ENGAGEMENT_ENVELOPE.PROJECTILE_ENERGY_J, 960, 1e-12, 'fluid projectile salvo energy');

  const mitl = read('MSL', 'mitlCruise');
  const test = read('MSL', 'virtualTest');
  assert.equal(mitl.DATALINK_MODE, M.MSL.mslDatalinkKind.AIRBORNE_RELAY);
  assert.equal(mitl.DATALINK_STATUS, M.MSL.mslDatalinkState.CONNECTED);
  assert.equal(mitl.WARHEAD_PROFILE.WARHEAD_TYPE, M.MSL.mslWarheadKind.EFP_WIDE_CONE);
  assert.ok(test.TEST_FLIGHT.IS_VIRTUAL_INTERCEPT && test.PHASE === M.MSL.MissilePhase.VIRTUAL_INTERCEPT);
  assert.ok(Number.isNaN(test.DATALINK_LATENCY_MS) && Number.isNaN(test.SEEKER_FOV_DEG), 'absent floats stay NaN');

  const dmg = read('DMG', 'bridgeSevered');
  assert.equal(dmg.DESTRUCTION_CAUSE, M.DMG.DestructionCause.PIER_COLLAPSE);
  assert.equal(dmg.SUBSYSTEMS[0].SUBSYSTEM, M.DMG.ModuleType.STRUCTURAL_PIER);
  assert.equal(dmg.SUBSYSTEMS[0].CAUSE, M.DMG.DestructionCause.STRUCTURAL_MEMBER_SEVERANCE);

  const ewr = read('EWR', 'cuasHandheld');
  assert.equal(ewr.TYPED_JAMMING[0].TECHNIQUE, M.EWR.JammingType.C_UAS_RF_DISRUPTION);
  assert.equal(ewr.TYPED_JAMMING[0].DEPLOYMENT_CLASS, M.EWR.ewrDeploymentKind.HANDHELD);
  assert.equal(ewr.TYPED_JAMMING[1].TECHNIQUE, M.EWR.JammingType.GNSS_JAMMING);

  assert.equal(read('MNV', 'heoAcq').CHARACTERIZATION, 10);
  assert.equal(read('MNV', 'offSlot').CHARACTERIZATION, 11);
  assert.equal(read('MNV', 'offStation').CHARACTERIZATION, 12);

  assert.equal(M.WPN.WeaponType.ROCKET_GUIDED, 23);
  assert.equal(M.WPN.WeaponType.FLUID_PROJECTILE_CUAS, 24);
  assert.equal(M.WPN.WeaponType.HEL, 25);
  assert.equal(M.WPN.WeaponType.HPM, 26);
  assert.equal(M.WPN.WeaponType.DEW_OTHER, 27);
  assert.equal(M.MSL.MissileType.MIDCOURSE_INTERCEPTOR, 19);
  assert.equal(M.MSL.MissileType.OWA_STRIKE_DRONE, 20);
  assert.equal(M.MSL.GuidanceLaw.MAN_IN_THE_LOOP, 11);
  assert.equal(M.MSL.GuidanceLaw.HYBRID_MIDCOURSE_MITL, 12);
  assert.equal(M.MSL.MissilePhase.SEPARATION, 9);
  assert.equal(M.MSL.MissilePhase.MIDCOURSE_COAST, 10);
  assert.equal(M.MSL.MissilePhase.DIVERT_ATTITUDE_CONTROL, 11);
  assert.equal(M.MSL.MissilePhase.ACQUISITION, 12);
  assert.equal(M.MSL.MissilePhase.VIRTUAL_INTERCEPT, 13);

  const exo = read('EXO', 'jwstDirect');
  near(exo.DIRECT_IMAGING_CONTRAST_LIMIT.VALUE, 1.5e-6, 1e-12, '5-sigma contrast limit');
  near(exo.DIRECT_IMAGING_WAVELENGTH_UM, 4.44, 1e-12, 'NIRCam F444W wavelength');
};

const sql = async (ingest) => {
  const [wpn, msl, dmg, mnv, exo] = [
    await ingest('WPN'),
    await ingest('MSL'),
    await ingest('DMG'),
    await ingest('MNV'),
    await ingest('EXO'),
  ];
  assert.deepEqual(
    await wpn(`SELECT ENTITY_ID FROM WPN WHERE WEAPON_TYPE = ${M.WPN.WeaponType.FLUID_PROJECTILE_CUAS}`),
    [['entity/example-cuas-turret']],
  );
  assert.deepEqual(
    await msl(`SELECT ENTITY_ID FROM MSL WHERE DATALINK_MODE = ${M.MSL.mslDatalinkKind.AIRBORNE_RELAY}`),
    [['entity/example-mitl-cruise']],
  );
  assert.deepEqual(
    await dmg(`SELECT ENTITY_ID FROM DMG WHERE DESTRUCTION_CAUSE = ${M.DMG.DestructionCause.PIER_COLLAPSE}`),
    [['site/example-bridge']],
  );
  assert.deepEqual(
    await mnv(`SELECT ID FROM MNV WHERE CHARACTERIZATION = ${M.MNV.maneuverCharacterization.HEO_SLOT_ACQUISITION}`),
    [['mnv/example-eks-acq']],
  );
  assert.deepEqual(
    await exo(`SELECT PL_NAME FROM EXO WHERE DIRECT_IMAGING_INSTRUMENT = 'JWST/NIRCam-F444W'`),
    [['Example-Direct-b']],
  );
};

await checkWave(wave, {
  release: '1.392.0',
  prior: '1.391.0',
  cases: CASES,
  required: REQUIRED,
  unreferenced: ['WeaponType', 'MissileType', 'GuidanceLaw', 'MissilePhase'],
  control: { code: 'WPN', table: 'WPNEngagementEnvelope', name: 'fluidTurret', field: 'PROJECTILE_ENERGY_J', at: (r) => r.ENGAGEMENT_ENVELOPE },
  together,
  sql,
});
