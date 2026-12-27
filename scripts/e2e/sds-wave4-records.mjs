#!/usr/bin/env node
// One E2E for 1.391.0: append-only extensions of 11 standards (stack #4231, #4235, #4236, #3912, #4086, #2858, #3820,
// #3137, #3850).
//
// lib/additive-wave.mjs says what it checks, against v1.390.0. Beside that, $CVG and $CVP, whose metric is an enum of
// $RFL, carry its new member; FlatSQL finds records by the new values; and the figures of a case must agree with each
// other by the physics, the clock or the arithmetic that joins them ("together").
//
// From a source: the sensitivity and the frequency of the cesium receiver are of Jing et al., Nature Physics 16, 911
// (2020), and the terahertz imager is of Downes et al., Physical Review X 10, 011027 (2020); sea states are WMO code
// table 3700; the names of the aerosol fields are those of NASA GEOS. The number of roaming terminals and the date of
// their cutover are as reported in stack #4086. Every other figure is rounded or made up for the test. None is a
// reference.
import assert from 'node:assert/strict';
import { checkWave, doubles, members, near, openWave, strings } from './lib/additive-wave.mjs';

// ---- What 1.391.0 adds: table or enum -> the declarations after the last released one, in order.
const SURFACE_INTERFACE = [...strings('INTERFACE_STANDARD', 'MOUNTING_CLASS'), ...doubles('POWER_BUS_VOLTAGE_V', 'MAX_POWER_W'), 'DATA_BUS_PROTOCOL:string', ...doubles('MAX_MASS_KG', 'ENVELOPE_X_M', 'ENVELOPE_Y_M', 'ENVELOPE_Z_M'), 'DEPLOYMENT_RAMP_REQUIRED:bool=false'];
const ADDED = {
  MDE: { // #4231
    mdeEventDisposition: members(0, 'UNSPECIFIED', 'CONFIRMED_MANEUVER', 'SUSPECTED_CATALOG_CROSSTAG', 'QUARANTINED_UNPHYSICAL'),
    MDEDetectOptions: doubles('MAX_CONTINUOUS_ACCEL_M_S2', 'CROSSTAG_BOUND_MULTIPLIER'),
    MDEEvent: ['DISPOSITION:mdeEventDisposition=UNSPECIFIED', ...doubles('IMPLIED_ACCEL_M_S2', 'PROPULSION_BOUND_RATIO'), 'INTERMEDIATE_EPOCHS:uint32=0', 'CANDIDATE_SWAP_NORAD_ID:uint32=0'],
  },
  LDM: { LaunchWeatherCriterionType: members(9, 'SEA_STATE', 'SIGNIFICANT_WAVE_HEIGHT') }, // #4235
  RFL: { rflBudgetTerm: members(37, 'OPTICAL_VISIBILITY_SCORE') }, // #4236
  CVG: {}, CVP: {}, // their METRIC is a rflBudgetTerm
  WXF: { // #3912
    wxfVariable: members(71, 'TotalAerosolOpticalDepth', 'DustAerosolOpticalDepth', 'BlackCarbonAerosolOpticalDepth', 'OrganicCarbonAerosolOpticalDepth', 'SeaSaltAerosolOpticalDepth', 'SulfateAerosolOpticalDepth',
      'DustColumnMassDensity', 'BlackCarbonColumnMassDensity', 'OrganicCarbonColumnMassDensity', 'SeaSaltColumnMassDensity', 'SulfateColumnMassDensity'),
  },
  COM: { // #4086
    COM: ['ROAMING_OVERLAY:ComRoamingOverlay'],
    ComNetworkGovernanceTier: members(0, 'UNSPECIFIED', 'COMMERCIAL', 'SOVEREIGN_GOVERNMENT', 'HYBRID_ROAMING'),
    ComRoamingOverlay: ['GOVERNANCE_TIER:ComNetworkGovernanceTier=UNSPECIFIED', ...strings('C2_AUTHORITY_EPM_ID', 'HOST_CONSTELLATION_ID', 'FALLBACK_CONSTELLATION_ID', 'SERVICE_PROFILE', 'THEATER_SCOPE'), 'ROAMING_TERMINAL_COUNT:uint32=0', 'CUTOVER_TARGET_EPOCH:string', 'DISPLACED_LAUNCH_IDS:[string]'],
  },
  CAT: { CAT: strings('MANUFACTURER_EPM_ID', 'OPERATIONAL_CONTROL_EPM_ID') }, // #4086
  ROC: { // #2858
    StageRecoveryMode: members(0, 'UNSPECIFIED', 'EXPENDABLE', 'VTVL_PROPULSIVE', 'TOWER_CATCH', 'WINGED_RUNWAY', 'PARACHUTE', 'OTHER'),
    STAGE: ['REUSABLE:bool=false', 'RECOVERY_MODE:StageRecoveryMode=UNSPECIFIED', 'RATED_REUSE_CYCLES:uint16=0', 'MANUFACTURER_EPM_ID:string', 'COMPATIBLE_PARTNER_STAGES:[string]', ...doubles('HYPERSONIC_L_OVER_D')],
  },
  SEN: { // #3820
    SEN: ['QUANTUM_RF_RECEIVER:QuantumRfReceiverSpec'],
    QuantumRfTransducerKind: members(0, 'UNSPECIFIED', 'RYDBERG_VAPOR_CELL', 'SUPERCONDUCTING_SQUID', 'NV_DIAMOND', 'OPTICAL_MAGNETOMETER'),
    QuantumRfReceiverSpec: ['TRANSDUCER_KIND:QuantumRfTransducerKind=UNSPECIFIED', ...strings('ATOMIC_SPECIES', 'INTERROGATION_METHOD'), ...doubles('MIN_FREQ_HZ', 'MAX_FREQ_HZ', 'FIELD_SENSITIVITY_UV_M_RT_HZ'), 'RF_IMAGING_CAPABLE:bool=false'],
  },
  BUS: { BUS: ['SURFACE_INTERFACES:[BusSurfaceInterface]'], BusSurfaceInterface: SURFACE_INTERFACE }, // #3137
  PLD: { PLD: ['HOST_INTERFACE:PldHostInterface'], PldHostInterface: SURFACE_INTERFACE }, // #3137
  SIT: { SiteType: members(34, 'EXPEDITIONARY_MANUFACTURING_UNIT') }, // #3850
};
const wave = await openWave({ added: ADDED });
const { M, make, each } = wave;
const at = (iso) => BigInt(Date.parse(iso));

// ---- #4231: two satellites whose element sets were exchanged, one that maneuvered, and a change nothing explains.
const { mdeEventDisposition: Verdict } = M.MDE;
const SWAPPED = [900001, 900002];
const event = (from, to, fields, evidence = {}) => make('MDE', 'MDEEvent', { DETECTOR: M.MDE.mdeDetector.Crossing, TIME_MS: (at(from) + at(to)) / 2n, ...fields, EVIDENCE: make('MDE', 'MDEEvidence', { DETECTOR: M.MDE.mdeDetector.Crossing, SPAN_START_MS: at(from), SPAN_STOP_MS: at(to), ...evidence }) });
const screened = (norad, sma, events) => make('MDE', 'MDEObjectDetection', { OBJECT_KEY: `NORAD:${norad}`, NORAD_CAT_ID: norad, ELEMENT_SETS: 20, STATUS: M.MDE.mdeObjectStatus.Screened, LEVELS: [make('MDE', 'MDELevel', { SMA_KM: sma })], DETECTOR_EVENTS: events, EVENTS: events.filter((e) => e.MNV_ID) });
const exchanged = (other, inTrack, sma, accel, ratio) => event('2026-12-20T00:00:00Z', '2026-12-20T06:00:00Z', { IN_TRACK_M_S: inTrack, IN_TRACK_FIRED: true, DELTA_SMA_KM: sma, BLOCK_BEFORE: 10, BLOCK_AFTER: 13, DISPOSITION: Verdict.SUSPECTED_CATALOG_CROSSTAG, IMPLIED_ACCEL_M_S2: accel, PROPULSION_BOUND_RATIO: ratio, INTERMEDIATE_EPOCHS: 2, CANDIDATE_SWAP_NORAD_ID: other });

// ---- #3912: one hour of aerosols over a desert, a forest fire and an ocean: optical depth, then kg/m^2.
const AEROSOLS = {
  Dust: { short: 'DU', mass: 'DUCMASS', depth: [0.8, 0.05, 0.02], column: [1.29e-3, 8.1e-5, 3.2e-5] },
  BlackCarbon: { short: 'BC', mass: 'BCCMASS', depth: [0.004, 0.06, 0.002], column: [4.2e-7, 6.3e-6, 2.1e-7] },
  OrganicCarbon: { short: 'OC', mass: 'OCCMASS', depth: [0.01, 0.45, 0.01], column: [1.9e-6, 8.7e-5, 1.9e-6] },
  SeaSalt: { short: 'SS', mass: 'SSCMASS', depth: [0.01, 0.01, 0.12], column: [3.7e-6, 3.7e-6, 4.4e-5] },
  Sulfate: { short: 'SU', mass: 'SO4CMASS', depth: [0.03, 0.05, 0.04], column: [6e-6, 1e-5, 8e-6] },
};
const aerosol = (variable, name, UNITS, values, more) => make('WXF', 'WXF', { FIELD_ID: `wxf/example/aerosol/${name}`, MODEL_CLASS: M.WXF.wxfModelClass.NumericalGlobalDeterministic, MEMBER_KIND: M.WXF.wxfMemberKind.Deterministic, VALID_TIME_MS: at('2026-12-27T01:00:00Z'), VARIABLE: M.WXF.wxfVariable[variable], VARIABLE_NAME: name, UNITS,
  LEVEL_KIND: M.WXF.wxfLevelKind.EntireAtmosphere, TEMPORAL_KIND: M.WXF.wxfTemporalKind.Averaged, ACCUMULATION_HOURS: 1, GRID: make('WXF', 'WXFGrid', { LAT0: 25, LON0: -10, DLAT: 1, DLON: 60, NLAT: 1, NLON: 3 }), VALUES: values, VALUE_MIN: Math.min(...values), VALUE_MAX: Math.max(...values), TIME_BASIS: M.WXF.wxfTimeBasis.ValidTimeOnly, ...more });
const depth = (variable, name, values) => aerosol(variable, name, '1', values, { CHANNEL_WAVELENGTH_UM: 0.55 });

// ---- #4236: how well a twilight plume is seen from a raster of places, and the contour of a score of one half.
const PLUME = { map: 'cvg/example/plume', launch: 'lam/example/twilight', lon: [-82, -81, -80, -79], lat: [27.5, 28.5, 29.5] };
const cells = PLUME.lat.flatMap((lat) => PLUME.lon.map((lon) => [lon, lat]));
const { rflBudgetTerm: Metric } = M.RFL;

// ---- #3137: a lander with two ports, and rovers that fit one, or none.
const PORT_KEYS = SURFACE_INTERFACE.map((f) => f.split(':')[0]);
const need = (row) => make('PLD', 'PLD', { MASS_AT_LAUNCH: row[5], HOST_INTERFACE: each('PLD', 'PldHostInterface', PORT_KEYS, [row])[0] });

const GOVERNMENT = 'epm/example-government', BUILDER = 'epm/example-spacecraft-maker', LAUNCH = 'ldm/example/commercial-42';
const ENDPOINT = (id) => make('RFL', 'RFLEndpoint', { ENDPOINT_ID: id });
const CASES = {
  MDE: {
    request: make('MDE', 'MDE', { DETECT_OPTIONS: make('MDE', 'MDEDetectOptions', { MAX_CONTINUOUS_ACCEL_M_S2: 3.3e-4 }) }),
    report: make('MDE', 'MDE', { DETECT_REPORT: make('MDE', 'MDEDetectReport', { STATUS: M.MDE.mdeRunStatus.Detected, OPTIONS: make('MDE', 'MDEDetectOptions', { MAX_CONTINUOUS_ACCEL_M_S2: 3.3e-4, CROSSTAG_BOUND_MULTIPLIER: 2 }), OBJECTS_SCREENED: 4, DETECTIONS: 1, OBJECTS: [
      screened(SWAPPED[0], 6921, [exchanged(SWAPPED[1], 21.9305, 40, 1.015301e-3, 3.07667)]),
      screened(SWAPPED[1], 6961, [exchanged(SWAPPED[0], -21.7418, -40, 1.006565e-3, 3.0502)]),
      screened(900003, 6921, [
        event('2026-12-21T00:00:00Z', '2026-12-21T06:00:00Z', { IN_TRACK_M_S: 0.548263, IN_TRACK_FIRED: true, DELTA_SMA_KM: 1, BLOCK_BEFORE: 4, BLOCK_AFTER: 5, MNV_ID: 'mnv/900003/1', DISPOSITION: Verdict.CONFIRMED_MANEUVER, IMPLIED_ACCEL_M_S2: 2.53825e-5, PROPULSION_BOUND_RATIO: 0.0769167 }),
        event('2026-12-22T00:00:00Z', '2026-12-22T06:00:00Z', { BLOCK_BEFORE: 8, BLOCK_AFTER: 9 }), // nobody compared this one
      ]),
      screened(900004, 7078, [event('2026-12-21T00:00:00Z', '2026-12-21T02:00:00Z', { CROSS_TRACK_M_S: 150, CROSS_TRACK_FIRED: true, BLOCK_BEFORE: 6, BLOCK_AFTER: 7, DISPOSITION: Verdict.QUARANTINED_UNPHYSICAL, IMPLIED_ACCEL_M_S2: 0.0208333, PROPULSION_BOUND_RATIO: 63.1313 })]),
    ] }) }),
  },
  LDM: {
    seaLaunch: make('LDM', 'LDM', { MISSION_NAME: 'Example sea launch', SITE: make('LDM', 'SIT', { ID: 'site/example-platform', MOBILITY_TYPE: M.LDM.SiteMobilityType.OFFSHORE_PLATFORM, OFFSHORE_CONSTRAINTS: make('LDM', 'OffshoreConstraints', { MAX_SEA_STATE: 4, MAX_SIG_WAVE_HEIGHT_M: 2.5 }) }),
      WEATHER_CONSTRAINTS: each('LDM', 'LaunchWeatherConstraint', ['CONSTRAINT_ID', 'CRITERION_TYPE', 'THRESHOLD_VALUE', 'THRESHOLD_UNITS', 'EVALUATED_VALUE', 'EVALUATION_EPOCH', 'RESULT', 'THRESHOLD_PUBLISHED'], [
        ['sea-state', M.LDM.LaunchWeatherCriterionType.SEA_STATE, 4, '1', 5, '2026-12-26T12:00:00Z', M.LDM.LaunchWeatherResult.NO_GO, true],
        ['waves', M.LDM.LaunchWeatherCriterionType.SIGNIFICANT_WAVE_HEIGHT, 2.5, 'm', 3.1, '2026-12-26T12:00:00Z', M.LDM.LaunchWeatherResult.NO_GO, true]]), SCRUB_WEATHER_CONSTRAINT_ID: 'waves' }),
    displaced: make('LDM', 'LDM', { MISSION_NAME: 'Example commercial launch', CANONICAL_ID: LAUNCH, PREVIOUS_NET: '2027-01-10T00:00:00Z', NET: '2027-04-10T00:00:00Z', WEATHER_CONSTRAINTS: [make('LDM', 'LaunchWeatherConstraint', { CONSTRAINT_ID: 'kind-not-stated' })] }),
  },
  RFL: {
    jammed: make('RFL', 'RFL', { RFL_ID: 'rfl/example/jammed', LINKS: [make('RFL', 'RFLLink', { LINK_ID: 'downlink', TRANSMIT_ENDPOINT: ENDPOINT('satellite'), RECEIVE_ENDPOINT: ENDPOINT('terminal'), THRESHOLD_TERM: Metric.JAMMER_TO_SIGNAL, THRESHOLD_VALUE: 10, THRESHOLD_UNITS: 'dB', THRESHOLD_COMPARISON: M.RFL.rflComparison.GREATER_THAN_OR_EQUAL }),
      make('RFL', 'RFLLink', { LINK_ID: 'no threshold', TRANSMIT_ENDPOINT: ENDPOINT('satellite'), RECEIVE_ENDPOINT: ENDPOINT('terminal') })],
      SAMPLE_COUNT: 1, SAMPLE_LINK_INDEXES: [0], SAMPLE_EPOCHS: [1798333200], PROVENANCE: make('RFL', 'RFLProvenance', { SOURCE: 'made up for the test' }) }),
  },
  CVG: {
    plume: make('CVG', 'CVG', { COVERAGE_ID: PLUME.map, GRID_SCHEME: 'ENU_RASTER', GRID_WIDTH: 4, GRID_HEIGHT: 3, WINDOW_START: 1799795713, WINDOW_STOP: 1799795713, METRIC: Metric.OPTICAL_VISIBILITY_SCORE, METRIC_UNITS: '1', METRIC_VALUES: [0.1, 0.4, 0.45, 0.2, 0.3, 0.8, 1, 0.35, 0, 0.6, 0.7, 0.25],
      CELL_LONGITUDE_DEG: cells.map(([lon]) => lon), CELL_LATITUDE_DEG: cells.map(([, lat]) => lat), PROVENANCE: make('CVG', 'CVPProvenance', { SOURCE: 'made up for the test' }), PLUME_VISIBILITY_REF_ID: PLUME.launch }),
  },
  CVP: {
    plume: make('CVP', 'CVP', { COVERAGE_ID: 'cvp/example/plume', GEOMETRY_KIND: M.CVP.cvpGeometryKind.THRESHOLD_CONTOUR, METRIC: Metric.OPTICAL_VISIBILITY_SCORE, METRIC_UNITS: '1', THRESHOLD_VALUE: 0.5, THRESHOLD_UNITS: '1', THRESHOLD_COMPARISON: M.CVP.rflComparison.GREATER_THAN_OR_EQUAL, EPOCH: 1799795713,
      VERTEX_LONGITUDE_DEG: [-81.4, -79.6, -79.6, -81.4, -81.4], VERTEX_LATITUDE_DEG: [28, 28, 30, 30, 28], RING_OFFSETS: [0, 5], RING_POLYGON_INDEXES: [0], RING_ROLES: [M.CVP.cvpRingRole.OUTER], POLYGON_COUNT: 1, POLYGON_LEVEL_VALUES: [0.5], CVG_COVERAGE_ID: PLUME.map, PROVENANCE: make('CVP', 'CVPProvenance', { SOURCE: 'made up for the test' }) }),
  },
  WXF: {
    total: depth('TotalAerosolOpticalDepth', 'TOTEXTTAU', [0.854, 0.62, 0.192]),
    ...Object.fromEntries(Object.entries(AEROSOLS).flatMap(([species, a]) => [[`depth${species}`, depth(`${species}AerosolOpticalDepth`, `${a.short}EXTTAU`, a.depth)], [`mass${species}`, aerosol(`${species}ColumnMassDensity`, a.mass, 'kg m-2', a.column)]])),
  },
  COM: {
    roaming: make('COM', 'COM', { SYSTEM_ID: 1, LAST_UPDATE_MS: at('2026-12-26T00:00:00Z'), USER_TERMINAL_CLASS: M.COM.ComUserTerminalClass.DEDICATED_SATCOM, ROAMING_OVERLAY: make('COM', 'ComRoamingOverlay', { GOVERNANCE_TIER: M.COM.ComNetworkGovernanceTier.HYBRID_ROAMING, C2_AUTHORITY_EPM_ID: GOVERNMENT, HOST_CONSTELLATION_ID: 'constellation/example-commercial', FALLBACK_CONSTELLATION_ID: 'constellation/example-reserve',
      SERVICE_PROFILE: 'interim roaming', THEATER_SCOPE: 'Eastern Europe', ROAMING_TERMINAL_COUNT: 3500, CUTOVER_TARGET_EPOCH: '2027-03-31T00:00:00Z', DISPLACED_LAUNCH_IDS: [LAUNCH] }) }),
    afterCutover: make('COM', 'COM', { SYSTEM_ID: 1, LAST_UPDATE_MS: at('2027-04-02T00:00:00Z'), ROAMING_OVERLAY: make('COM', 'ComRoamingOverlay', { GOVERNANCE_TIER: M.COM.ComNetworkGovernanceTier.SOVEREIGN_GOVERNMENT, C2_AUTHORITY_EPM_ID: GOVERNMENT, HOST_CONSTELLATION_ID: 'constellation/example-government', FALLBACK_CONSTELLATION_ID: 'constellation/example-commercial' }) }),
  },
  CAT: {
    government: make('CAT', 'CAT', { OBJECT_NAME: 'EXAMPLE-G1', NORAD_CAT_ID: 900010, MANUFACTURER_EPM_ID: BUILDER, OPERATIONAL_CONTROL_EPM_ID: GOVERNMENT }),
    commercial: make('CAT', 'CAT', { OBJECT_NAME: 'EXAMPLE-C1', NORAD_CAT_ID: 900011, MANUFACTURER_EPM_ID: BUILDER, OPERATIONAL_CONTROL_EPM_ID: BUILDER }),
    unresolved: make('CAT', 'CAT', { OBJECT_NAME: 'EXAMPLE-U1', NORAD_CAT_ID: 900012 }),
  },
  ROC: {
    modular: make('ROC', 'ROC', { NAME: 'Example with stages of two makers', STAGES: [
      make('ROC', 'STAGE', { STAGE_NUMBER: 1, REUSABLE: true, RECOVERY_MODE: M.ROC.StageRecoveryMode.VTVL_PROPULSIVE, RATED_REUSE_CYCLES: 20, MANUFACTURER_EPM_ID: 'epm/example-booster-maker', COMPATIBLE_PARTNER_STAGES: ['stage/example-glider'] }),
      make('ROC', 'STAGE', { STAGE_NUMBER: 2, REUSABLE: true, RECOVERY_MODE: M.ROC.StageRecoveryMode.WINGED_RUNWAY, RATED_REUSE_CYCLES: 50, MANUFACTURER_EPM_ID: 'epm/example-glider-maker', COMPATIBLE_PARTNER_STAGES: ['stage/example-booster-a', 'stage/example-booster-b'], HYPERSONIC_L_OVER_D: 1.5,
        FIGURE_SOURCES: [make('ROC', 'ROCFigureSource', { FIELDS: ['HYPERSONIC_L_OVER_D'], BASIS: M.ROC.rocFigureBasis.ASSUMED, CITATION: 'made up for the test' })] })] }),
    expendable: make('ROC', 'ROC', { NAME: 'Example that is used once', STAGES: [make('ROC', 'STAGE', { STAGE_NUMBER: 1, RECOVERY_MODE: M.ROC.StageRecoveryMode.EXPENDABLE })] }),
  },
  SEN: {
    superhet: make('SEN', 'SEN', { ID: 'sen/example/cesium-superhet', QUANTUM_RF_RECEIVER: make('SEN', 'QuantumRfReceiverSpec', { TRANSDUCER_KIND: M.SEN.QuantumRfTransducerKind.RYDBERG_VAPOR_CELL, ATOMIC_SPECIES: 'Cs-133', INTERROGATION_METHOD: 'SUPERHETERODYNE_OPTICAL', MIN_FREQ_HZ: 6.94674e9, MAX_FREQ_HZ: 6.94674e9, FIELD_SENSITIVITY_UV_M_RT_HZ: 5.5 }) }),
    imager: make('SEN', 'SEN', { ID: 'sen/example/terahertz-imager', QUANTUM_RF_RECEIVER: make('SEN', 'QuantumRfReceiverSpec', { TRANSDUCER_KIND: M.SEN.QuantumRfTransducerKind.RYDBERG_VAPOR_CELL, ATOMIC_SPECIES: 'Cs-133', MIN_FREQ_HZ: 0.55e12, MAX_FREQ_HZ: 0.55e12, RF_IMAGING_CAPABLE: true }) }),
  },
  BUS: {
    lander: make('BUS', 'BUS', { ID: 'bus/example-lander', PAYLOAD_MASS: 100, PAYLOAD_POWER: 200, SURFACE_INTERFACES: each('BUS', 'BusSurfaceInterface', PORT_KEYS, [
      ['example-rover-interface/1', 'ramp, 4 bolts', 28, 150, 'SpaceWire', 60, 1.2, 1, 0.8, true], ['example-rover-interface/1', 'deck, 8 bolts', 28, 50, 'RS-422', 40, 0.6, 0.6, 0.5, false]]) }),
  },
  PLD: {
    rover: need(['example-rover-interface/1', 'ramp, 4 bolts', 28, 90, 'SpaceWire', 35, 1, 0.8, 0.6, true]),
    otherVoltage: need(['example-rover-interface/1', 'deck, 8 bolts', 120, 40, 'RS-422', 20, 0.5, 0.5, 0.4, false]),
  },
  SIT: {
    workshop: make('SIT', 'SIT', { ID: 'site/example-workshop', NAME: 'Workshop in two containers', SITE_TYPE: M.SIT.SiteType.EXPEDITIONARY_MANUFACTURING_UNIT, LATITUDE: 34.9, LONGITUDE: -117.9, MOBILITY_TYPE: M.SIT.SiteMobilityType.MOBILE_LAND }),
    factory: make('SIT', 'SIT', { ID: 'site/example-factory', SITE_TYPE: M.SIT.SiteType.MANUFACTURING_FACILITY }),
  },
};
// The smallest record of each standard, with none of the new fields.
const source = (code, table) => make(code, table, { SOURCE: 'bare' });
const REQUIRED = {
  RFL: { RFL_ID: 'bare', PROVENANCE: source('RFL', 'RFLProvenance') }, CVG: { COVERAGE_ID: 'bare' }, CVP: { COVERAGE_ID: 'bare', PROVENANCE: source('CVP', 'CVPProvenance') },
  WXF: { FIELD_ID: 'bare', GRID: make('WXF', 'WXFGrid') },
};

// ---- What the records mean together.
const MU = 3.986004418e14; // m^3/s^2
const SEA_STATE_TOP_M = [0, 0.1, 0.5, 1.25, 2.5, 4, 6, 9, 14, Infinity]; // WMO code table 3700: the highest wave of each code
/** Whether a lander's port gives what a payload needs. */
const mates = (port, load) => ['INTERFACE_STANDARD', 'MOUNTING_CLASS', 'POWER_BUS_VOLTAGE_V', 'DATA_BUS_PROTOCOL', 'DEPLOYMENT_RAMP_REQUIRED'].every((k) => port[k] === load[k]) && ['MAX_POWER_W', 'MAX_MASS_KG', 'ENVELOPE_X_M', 'ENVELOPE_Y_M', 'ENVELOPE_Z_M'].every((k) => port[k] >= load[k]);
const together = (read) => {
  { // #4231: the figures of each event follow from the jump, and only a maneuver has a $MNV.
    const { OPTIONS: limits, OBJECTS: objects } = read('MDE', 'report').DETECT_REPORT;
    for (const o of objects) for (const e of o.DETECTOR_EVENTS) {
      if (e.DISPOSITION === Verdict.UNSPECIFIED) { assert.ok(Number.isNaN(e.IMPLIED_ACCEL_M_S2) && Number.isNaN(e.PROPULSION_BOUND_RATIO) && e.INTERMEDIATE_EPOCHS === 0 && e.CANDIDATE_SWAP_NORAD_ID === 0, 'an event nobody compared states nothing'); continue; }
      const sma = o.LEVELS[0].SMA_KM, seconds = Number(e.EVIDENCE.SPAN_STOP_MS - e.EVIDENCE.SPAN_START_MS) / 1e3, dv = Math.hypot(e.IN_TRACK_M_S, e.CROSS_TRACK_M_S);
      if (e.IN_TRACK_FIRED) near(e.IN_TRACK_M_S, (Math.sqrt(MU / (sma * 1e3)) * e.DELTA_SMA_KM) / (2 * sma), 1e-4, `${o.OBJECT_KEY}: speed for the change of the semi-major axis`);
      near(e.IMPLIED_ACCEL_M_S2, dv / seconds, 1e-4, `${o.OBJECT_KEY}: that speed in the time between the sets`);
      near(e.PROPULSION_BOUND_RATIO, e.IMPLIED_ACCEL_M_S2 / limits.MAX_CONTINUOUS_ACCEL_M_S2, 1e-4, `${o.OBJECT_KEY}: against the most that propulsion gives`);
      assert.equal(e.INTERMEDIATE_EPOCHS, e.BLOCK_AFTER - e.BLOCK_BEFORE - 1, 'the sets between the two blocks');
      const maneuver = e.DISPOSITION === Verdict.CONFIRMED_MANEUVER;
      assert.ok((e.PROPULSION_BOUND_RATIO > limits.CROSSTAG_BOUND_MULTIPLIER) === !maneuver && (e.MNV_ID !== null) === maneuver && o.EVENTS.length === (maneuver ? 1 : 0), 'beyond the limit it is quarantined and is no $MNV');
    }
    const [a, b] = objects, [ea, eb] = [a, b].map((o) => o.DETECTOR_EVENTS[0]);
    assert.ok(ea.CANDIDATE_SWAP_NORAD_ID === b.NORAD_CAT_ID && eb.CANDIDATE_SWAP_NORAD_ID === a.NORAD_CAT_ID && a.LEVELS[0].SMA_KM + ea.DELTA_SMA_KM === b.LEVELS[0].SMA_KM && ea.DELTA_SMA_KM === -eb.DELTA_SMA_KM && ea.TIME_MS === eb.TIME_MS, 'each jumps to the orbit of the other at the same time');
    assert.ok(Number.isNaN(read('MDE', 'request').DETECT_OPTIONS.CROSSTAG_BOUND_MULTIPLIER), 'a request can leave the factor to the detector');
  }
  { // #4235: the state of the sea and the height of its waves are one sea, and the platform's limits are the site's.
    const { SITE: { OFFSHORE_CONSTRAINTS: platform }, WEATHER_CONSTRAINTS: [state, waves], SCRUB_WEATHER_CONSTRAINT_ID } = read('LDM', 'seaLaunch');
    const code = (height) => SEA_STATE_TOP_M.findIndex((top) => height <= top);
    assert.deepEqual([state.THRESHOLD_VALUE, waves.THRESHOLD_VALUE], [platform.MAX_SEA_STATE, platform.MAX_SIG_WAVE_HEIGHT_M]);
    assert.deepEqual([state.THRESHOLD_VALUE, state.EVALUATED_VALUE], [code(waves.THRESHOLD_VALUE), code(waves.EVALUATED_VALUE)], 'WMO code of the waves');
    for (const c of [state, waves]) assert.equal(c.RESULT === M.LDM.LaunchWeatherResult.NO_GO, c.EVALUATED_VALUE > c.THRESHOLD_VALUE);
    assert.equal(SCRUB_WEATHER_CONSTRAINT_ID, waves.CONSTRAINT_ID);
  }
  { // #4236: the contour holds the places that score one half or more, and no others.
    const map = read('CVG', 'plume'), line = read('CVP', 'plume'), [west, east] = [Math.min(...line.VERTEX_LONGITUDE_DEG), Math.max(...line.VERTEX_LONGITUDE_DEG)], [south, north] = [Math.min(...line.VERTEX_LATITUDE_DEG), Math.max(...line.VERTEX_LATITUDE_DEG)];
    assert.ok(line.CVG_COVERAGE_ID === map.COVERAGE_ID && line.METRIC === map.METRIC && line.METRIC_UNITS === map.METRIC_UNITS && map.METRIC_VALUES.length === map.GRID_WIDTH * map.GRID_HEIGHT);
    map.METRIC_VALUES.forEach((score, i) => {
      const [lon, lat] = [map.CELL_LONGITUDE_DEG[i], map.CELL_LATITUDE_DEG[i]];
      assert.ok(score >= 0 && score <= 1 && (score >= line.THRESHOLD_VALUE) === (lon > west && lon < east && lat > south && lat < north), `${lat}, ${lon}: ${score}`);
    });
    assert.equal(read('RFL', 'jammed').LINKS[0].THRESHOLD_TERM, 36, 'the term before it keeps its number');
    for (const code of ['RFL', 'CVG', 'CVP']) assert.equal(M[code].rflBudgetTerm.OPTICAL_VISIBILITY_SCORE, 37, `$${code}: its own bindings have the term`);
  }
  { // #3912: the species add up to the total, and each depth goes with its mass.
    const total = read('WXF', 'total'), species = Object.keys(AEROSOLS), depths = species.map((s) => read('WXF', `depth${s}`)), masses = species.map((s) => read('WXF', `mass${s}`));
    for (const f of [total, ...depths]) assert.ok(f.UNITS === '1' && f.CHANNEL_WAVELENGTH_UM === Math.fround(0.55));
    for (const f of [total, ...depths, ...masses]) assert.equal(f.LEVEL_KIND, M.WXF.wxfLevelKind.EntireAtmosphere);
    total.VALUES.forEach((tau, i) => near(tau, depths.reduce((sum, f) => sum + f.VALUES[i], 0), 1e-6, `cell ${i}: optical depths add up`));
    species.forEach((s, k) => depths[k].VALUES.forEach((tau, i) => { const m2PerG = tau / (masses[k].VALUES[i] * 1e3); assert.ok(masses[k].UNITS === 'kg m-2' && m2PerG > 0.3 && m2PerG < 15, `${s}: ${m2PerG} m^2/g`); }));
    assert.deepEqual([0, 1, 2].map((i) => species[depths.map((f) => f.VALUES[i]).reduce((best, v, k, all) => (v > all[best] ? k : best), 0)]), ['Dust', 'OrganicCarbon', 'SeaSalt'], 'desert, fire, ocean');
  }
  { // #4086: the authority behind the terminals commands the spacecraft that it did not build.
    const { LAST_UPDATE_MS, ROAMING_OVERLAY: now } = read('COM', 'roaming'), later = read('COM', 'afterCutover'), craft = read('CAT', 'government'), launch = read('LDM', 'displaced');
    assert.ok(craft.OPERATIONAL_CONTROL_EPM_ID === now.C2_AUTHORITY_EPM_ID && craft.MANUFACTURER_EPM_ID !== craft.OPERATIONAL_CONTROL_EPM_ID && later.ROAMING_OVERLAY.C2_AUTHORITY_EPM_ID === now.C2_AUTHORITY_EPM_ID);
    assert.ok(now.DISPLACED_LAUNCH_IDS.includes(launch.CANONICAL_ID) && launch.NET > launch.PREVIOUS_NET, 'the launch it names was put off');
    const cutover = BigInt(Date.parse(now.CUTOVER_TARGET_EPOCH));
    assert.ok(LAST_UPDATE_MS < cutover && cutover < later.LAST_UPDATE_MS && now.ROAMING_TERMINAL_COUNT === 3500 && later.ROAMING_OVERLAY.ROAMING_TERMINAL_COUNT === 0 && later.ROAMING_OVERLAY.HOST_CONSTELLATION_ID !== now.HOST_CONSTELLATION_ID, 'after the cutover nobody roams');
    assert.ok(read('CAT', 'unresolved').MANUFACTURER_EPM_ID === null && read('CAT', 'unresolved').OPERATIONAL_CONTROL_EPM_ID === null, 'an organization nobody resolved is absent');
  }
  { // #2858: stages of two makers that fit each other; a glide ratio belongs to wings and names its source.
    const { STAGES: [booster, glider] } = read('ROC', 'modular'), [once] = read('ROC', 'expendable').STAGES;
    assert.ok(booster.MANUFACTURER_EPM_ID !== glider.MANUFACTURER_EPM_ID && booster.COMPATIBLE_PARTNER_STAGES.includes('stage/example-glider') && glider.COMPATIBLE_PARTNER_STAGES.length === 2);
    for (const s of [booster, glider, once]) assert.equal(!Number.isNaN(s.HYPERSONIC_L_OVER_D), s.RECOVERY_MODE === M.ROC.StageRecoveryMode.WINGED_RUNWAY);
    assert.ok(glider.FIGURE_SOURCES.some((f) => f.FIELDS.includes('HYPERSONIC_L_OVER_D') && f.BASIS !== M.ROC.rocFigureBasis.UNSPECIFIED));
    assert.ok(!once.REUSABLE && once.RATED_REUSE_CYCLES === 0 && booster.RATED_REUSE_CYCLES > 0);
  }
  { // #3820: the published 55 nV/cm in 1 Hz, and an image at 0.55 THz.
    const receiver = read('SEN', 'superhet').QUANTUM_RF_RECEIVER, imager = read('SEN', 'imager').QUANTUM_RF_RECEIVER;
    near(receiver.FIELD_SENSITIVITY_UV_M_RT_HZ, (55e-9 / 1e-2) * 1e6, 1e-12, 'nV/cm to uV/m');
    near(299792458 / imager.MIN_FREQ_HZ, 0.545e-3, 1e-3, 'waves of half a millimeter');
    assert.ok(receiver.MIN_FREQ_HZ <= receiver.MAX_FREQ_HZ && imager.RF_IMAGING_CAPABLE && !receiver.RF_IMAGING_CAPABLE && Number.isNaN(imager.FIELD_SENSITIVITY_UV_M_RT_HZ), 'a sensitivity nobody stated is not zero');
  }
  { // #3137: the rover fits one port of the lander, and the other payload fits none.
    const lander = read('BUS', 'lander'), ports = lander.SURFACE_INTERFACES, rover = read('PLD', 'rover'), other = read('PLD', 'otherVoltage');
    assert.deepEqual([rover, other].map((p) => ports.map((port) => mates(port, p.HOST_INTERFACE))), [[true, false], [false, false]]);
    assert.ok(mates(ports[1], { ...other.HOST_INTERFACE, POWER_BUS_VOLTAGE_V: 28 }), 'its voltage alone keeps the other payload off');
    assert.ok(ports.reduce((kg, p) => kg + p.MAX_MASS_KG, 0) <= lander.PAYLOAD_MASS && ports.reduce((w, p) => w + p.MAX_POWER_W, 0) <= lander.PAYLOAD_POWER && rover.MASS_AT_LAUNCH <= rover.HOST_INTERFACE.MAX_MASS_KG);
    assert.deepEqual(Object.keys(ports[0]), Object.keys(rover.HOST_INTERFACE), '$BUS and $PLD name the same things alike');
  }
  const workshop = read('SIT', 'workshop'), factory = read('SIT', 'factory'); // #3850
  assert.ok(workshop.SITE_TYPE === 34 && workshop.MOBILITY_TYPE === M.SIT.SiteMobilityType.MOBILE_LAND && factory.MOBILITY_TYPE === M.SIT.SiteMobilityType.FIXED, 'the workshop moves and the factory does not');
};

// ---- FlatSQL: the new values and fields are found.
const sql = async (ingest) => {
  const [craft, sites, maps, fields] = [await ingest('CAT'), await ingest('SIT'), await ingest('CVG'), await ingest('WXF')];
  assert.deepEqual(await craft('SELECT OBJECT_NAME FROM CAT WHERE MANUFACTURER_EPM_ID <> OPERATIONAL_CONTROL_EPM_ID'), [['EXAMPLE-G1']], 'built by one, commanded by another');
  assert.deepEqual(await sites(`SELECT ID FROM SIT WHERE SITE_TYPE = ${M.SIT.SiteType.EXPEDITIONARY_MANUFACTURING_UNIT}`), [['site/example-workshop']]);
  assert.deepEqual(await maps(`SELECT PLUME_VISIBILITY_REF_ID FROM CVG WHERE METRIC = ${Metric.OPTICAL_VISIBILITY_SCORE}`), [[PLUME.launch]]);
  const { TotalAerosolOpticalDepth: first, SulfateAerosolOpticalDepth: last } = M.WXF.wxfVariable;
  assert.deepEqual(await fields(`SELECT VARIABLE_NAME FROM WXF WHERE VARIABLE BETWEEN ${first} AND ${last} ORDER BY VARIABLE`), [['TOTEXTTAU'], ...Object.values(AEROSOLS).map((a) => [`${a.short}EXTTAU`])]);
};

await checkWave(wave, { release: '1.391.0', prior: '1.390.0', cases: CASES, required: REQUIRED, control: { code: 'ROC', table: 'STAGE', name: 'modular', field: 'HYPERSONIC_L_OVER_D', at: (r) => r.STAGES[1] }, together, sql });
