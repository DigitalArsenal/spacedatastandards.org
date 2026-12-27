#!/usr/bin/env node
// One E2E for 1.390.0: the new standards $FIR and $SVC, and append-only extensions of 15 standards (stack #3555, #3544,
// #3375, #3181, #2535, #2828, #1977, #2578, #2231, #1971).
//
// lib/additive-wave.mjs says what it checks, against v1.389.0. Beside that, one $REC carries every record of the
// cases, FlatSQL finds them by their new columns, and the figures of a case must agree with each other by the physics,
// the clock or the arithmetic that joins them ("together").
//
// From a source: the two FIRMS rows are as NASA LANCE published them; the signal of Cosmos 2518 is as S. Tilley
// published it; the randomizer is of CCSDS 131.0-B; the profile of the air is the AFGL tropical atmosphere; places are
// from GeoNames; ranges, pixel sizes and dates of the pictures, of BepiColombo and of MEV-1 are as published. The
// other figures are rounded public ones or made up for the test, all of them for the lunar passageway, LID-1 and the
// plume. None is a reference.
import assert from 'node:assert/strict';
import { checkWave, doubles, floats, members, near, openWave, plain, strings } from './lib/additive-wave.mjs';

// ---- What 1.390.0 adds: table or enum -> the declarations after the last released one, in order.
const NIGHT_ARCH = members(0, 'UNSPECIFIED', 'RHU', 'RTG_MMRTG', 'BATTERY_HEATER', 'REGENERATIVE_FUEL_CELL', 'PHASE_CHANGE_THERMAL_MASS', 'HYBRID');
const night = (arch) => [...doubles('LUNAR_NIGHT_SURVIVAL_HR', 'MIN_OPERATING_TEMP_K', 'NIGHT_KEEP_ALIVE_POWER_W'), `THERMAL_SURVIVAL_ARCH:${arch}=UNSPECIFIED`];
const ADDED = {
  FIR: { // #3181
    FIR: [...strings('ID', 'PROVIDER', 'SATELLITE'), 'INSTRUMENT:firInstrument=UNKNOWN', ...strings('ACQ_EPOCH', 'RETRIEVED_AT'), ...doubles('LAT_DEG', 'LON_DEG', 'FRP_MW', 'BRIGHTNESS_PRIMARY_K', 'BRIGHTNESS_SECONDARY_K'),
      'CONFIDENCE_CLASS:firConfidenceClass=UNKNOWN', ...floats('CONFIDENCE_PCT'), 'DAY_NIGHT:firDayNight=UNKNOWN', ...floats('SCAN_KM', 'TRACK_KM'), 'EVENT_TYPE:firEventType=UNKNOWN', ...strings('PRODUCT_VERSION', 'SOURCE_URL', 'ATTRIBUTION', 'PROVENANCE_ID')],
    firInstrument: members(0, 'UNKNOWN', 'VIIRS', 'MODIS', 'LANDSAT', 'ABI', 'SEVIRI', 'AHI', 'SLSTR', 'OTHER'),
    firConfidenceClass: members(0, 'UNKNOWN', 'LOW', 'NOMINAL', 'HIGH'),
    firDayNight: members(0, 'UNKNOWN', 'DAY', 'NIGHT'),
    firEventType: members(0, 'UNKNOWN', 'VEGETATION_FIRE', 'VOLCANO', 'STATIC_LAND', 'OFFSHORE_MARITIME', 'INDUSTRIAL_FLARE', 'OTHER'),
  },
  SVC: { // #2535
    SVC: ['ID:string', 'OPERATION_TYPE:svcOperationType=UNKNOWN', 'PHASE:svcOperationPhase=PLANNED', ...strings('SERVICER_OBJECT_ID', 'CLIENT_OBJECT_ID', 'ATTACHED_MODULE_ID', 'DCK_REF_ID', 'START_EPOCH', 'END_EPOCH'), ...floats('EXPECTED_LIFE_EXTENSION_YR'),
      ...strings('SERVICER_EPM_ID', 'CLIENT_EPM_ID', 'PROPELLANT_TYPE'), 'FUEL_INTERFACE_TYPE:svcFuelInterfaceType=UNKNOWN', 'FUEL_INTERFACE_VENDOR:string', ...doubles('PROPELLANT_MASS_TRANSFERRED_KG'), 'TRANSFER_STATUS:svcTransferStatus=PLANNED',
      ...strings('HOST_STATION_ID', 'BERTH_PORT_ID'), ...doubles('PRESSURIZED_VOLUME_M3', 'CARGO_MASS_KG'), 'CREW_ACCESSIBLE:bool=false', 'NOTES:string'],
    svcOperationType: members(0, 'UNKNOWN', 'LIFE_EXTENSION_DOCK', 'MEP_INSTALL', 'INSPECTION', 'REPAIR', 'RELOCATION', 'REFUEL', 'DEORBIT_TOW', 'BERTHED_LOGISTICS', 'OTHER'),
    svcOperationPhase: members(0, 'PLANNED', 'EN_ROUTE', 'PROXIMITY_OPS', 'CAPTURED', 'EXECUTING', 'COMPLETE', 'DEPARTED', 'ABORTED'),
    svcFuelInterfaceType: members(0, 'UNKNOWN', 'RAFTI', 'GRIP', 'OSAM', 'GENERIC_VENDOR'),
    svcTransferStatus: members(0, 'PLANNED', 'IN_PROGRESS', 'COMPLETED', 'PARTIAL', 'ABORTED'),
  },
  DCK: { // #3555
    DCK: ['SURFACE_MATING:SurfaceMatingInterface'],
    SurfaceMatingStandard: members(0, 'UNSPECIFIED', 'IDSS_DERIVED', 'LUNAR_COMMON_BERTHING', 'PROPRIETARY', 'OTHER'),
    SurfaceMatingInterface: ['IS_PRESSURIZED:bool=false', ...doubles('INTERNAL_PRESSURE_KPA', 'DEPLOYED_LENGTH_M', 'STOWED_VOLUME_M3', 'CLEAR_DIAMETER_M', 'MAX_SLOPE_DEG', 'LATERAL_MISALIGNMENT_TOL_M', 'VERTICAL_OFFSET_TOL_M', 'STRUCTURAL_LOAD_CAPACITY_N', 'POWER_TRANSFER_KW', 'DATA_LINK_MBPS'),
      'THERMAL_LOOP_TRANSFER:bool=false', 'FLUID_GAS_TRANSFER:bool=false', 'MATING_STANDARD:SurfaceMatingStandard=UNSPECIFIED', 'INTERFACE_NAME:string'],
  },
  PLD: { // #3555, #1971
    PLD: [...night('pldThermalSurvivalArch'), 'MISSION_ROLE_ASSIGNMENTS:[MissionRoleAssignment]'],
    pldThermalSurvivalArch: NIGHT_ARCH,
    pldMissionRole: members(10, 'EARLY_WARNING', 'STRATEGIC_COMMS_RELAY', 'C3I', 'DATA_RELAY', 'SIGINT'),
    pldRoleBasis: members(0, 'UNKNOWN', 'OFFICIAL', 'REPORTED', 'INFERRED', 'OBSERVED'),
    pldDataVisibility: members(0, 'PUBLIC', 'PUBLIC_APPROXIMATION', 'NON_PUBLIC'),
    MissionRoleAssignment: ['ROLE:pldMissionRole=UNSPECIFIED', 'IS_PRIMARY:bool=true', 'BASIS:pldRoleBasis=UNKNOWN', 'PROVENANCE:string', ...floats('CONFIDENCE'), 'DATA_VISIBILITY:pldDataVisibility=PUBLIC', 'NOTES:string'],
  },
  BUS: { // #3555, #2828
    BUS: [...night('busThermalSurvivalArch'), 'COMPOSITE_MODULES:[CompositeModule]', 'ATTACHMENT_HISTORY:[ModuleAttachmentInterval]'],
    busThermalSurvivalArch: NIGHT_ARCH,
    CompositeAttachmentState: members(0, 'UNKNOWN', 'ATTACHED', 'SEPARATED', 'SEPARATION_COMMANDED_UNCONFIRMED'),
    CompositeModule: strings('MODULE_ID', 'MODULE_NAME', 'ROLE', 'AGENCY', 'BUILDER_EPM_ID', 'PARENT_MODULE_ID'),
    ModuleAttachmentInterval: [...strings('PARENT_MODULE_ID', 'CHILD_MODULE_ID'), 'STATE:CompositeAttachmentState=UNKNOWN', ...strings('VALID_FROM', 'VALID_TO', 'SOURCE')],
  },
  WTH: { // #3544
    WTH: ['UPPER_AIR_SOUNDING:UpperAirSounding'],
    UpperAirSourceType: members(0, 'UNSPECIFIED', 'RADIOSONDE', 'DROPSONDE', 'NWP_GFS', 'NWP_ECMWF', 'NWP_AROME', 'REANALYSIS', 'DOPPLER_LIDAR'),
    UpperAirProfileLevel: [...doubles('PRESSURE_HPA', 'GEOPOTENTIAL_HEIGHT_M', 'TEMPERATURE_K'), ...floats('RELATIVE_HUMIDITY_PCT', 'WIND_SPEED_MS', 'WIND_DIR_DEG', 'WIND_U_MS', 'WIND_V_MS', 'WIND_SHEAR_S_INV'), ...doubles('DRIFT_LAT_DEG', 'DRIFT_LON_DEG')],
    UpperAirSounding: [...strings('STATION_ID', 'SITE_ID'), 'SOURCE_TYPE:UpperAirSourceType=UNSPECIFIED', ...strings('RELEASE_EPOCH', 'VALID_EPOCH'), 'LEVELS:[UpperAirProfileLevel]'],
  },
  LDM: { // #3544
    LDM: ['WEATHER_CONSTRAINTS:[LaunchWeatherConstraint]', 'SCRUB_WEATHER_CONSTRAINT_ID:string'],
    LaunchWeatherCriterionType: members(0, 'UNSPECIFIED', 'UPPER_LEVEL_WIND', 'WIND_SHEAR', 'SURFACE_WIND', 'LIGHTNING_CONVECTIVE', 'THICK_CLOUD', 'SURFACE_TEMPERATURE', 'PRECIPITATION', 'SOLAR_RADIATION'),
    LaunchWeatherResult: members(0, 'UNKNOWN', 'GO', 'MARGINAL', 'NO_GO'),
    LaunchWeatherConstraint: ['CONSTRAINT_ID:string', 'CRITERION_TYPE:LaunchWeatherCriterionType=UNSPECIFIED', ...doubles('ALT_MIN_M', 'ALT_MAX_M', 'THRESHOLD_VALUE'), 'THRESHOLD_UNITS:string', ...doubles('EVALUATED_VALUE'), 'EVALUATION_EPOCH:string',
      'RESULT:LaunchWeatherResult=UNKNOWN', 'THRESHOLD_PUBLISHED:bool=false', ...strings('SOURCE_SOUNDING_ID', 'PROVENANCE')],
  },
  LAM: { // #3375
    LAM: [...floats('TRAJECTORY_CONFIDENCE'), 'PLUME_OPTICAL_STATES:[PlumeOpticalState]', 'PLUME_VISIBILITY_GRID:[LaunchPlumeVisibilityCell]', 'VIEWING_RECOMMENDATIONS:[LaunchViewingRecommendation]'],
    PlumeOpticalState: [...doubles('T_PLUS_S', 'ALTITUDE_KM', 'EXPANSION_RADIUS_KM'), ...floats('SOLAR_ILLUMINATION_FRAC'), 'IN_EARTH_PENUMBRA:bool=false', 'PERSISTENT_ICE_CLOUD:bool=false', ...doubles('BURN_RADIANCE_W_SR', 'SCATTERED_RADIANCE_W_SR')],
    LaunchPlumeVisibilityCell: [...doubles('T0_OFFSET_S', 'LAT_DEG', 'LON_DEG', 'ELEV_M'), ...floats('TERRAIN_OCCLUSION_FRAC', 'TWILIGHT_SKY_MAG', 'APPARENT_ANGULAR_SIZE_DEG', 'PEAK_VISIBILITY_SCORE', 'SUSTAINED_QUALITY_SCORE'), ...strings('VISIBLE_START_EPOCH', 'VISIBLE_END_EPOCH')],
    LaunchViewingRecommendation: [...strings('GEONAMES_ID', 'PLACE_NAME'), 'POPULATION:uint32', ...doubles('LAT_DEG', 'LON_DEG'), ...floats('PEAK_SCORE', 'SUSTAINED_SCORE', 'AZIMUTH_DEG', 'ELEVATION_DEG')],
  },
  CVG: { CVG: ['PLUME_VISIBILITY_REF_ID:string', 'TERRAIN_OCCLUDED:bool=false'] }, // #3375
  OOE: { // #2828, #2535, #1977
    OOE: ['SECONDARY_OBJECT_ID:string', 'ATTACHMENT_MODE:ooeAttachmentMode=UNKNOWN', ...strings('PLANNED_EPOCH', 'SEPARATION_MECHANISM'), 'OUT_OF_CONTACT:bool=false', 'CONFIRMATION_OUTCOME:ooeAssessmentOutcome=INCONCLUSIVE', 'ASSESSMENTS:[OOEAssessment]',
      ...strings('INVESTIGATION_STATUS', 'SPACECRAFT_SAFETY_STATE'), 'OPERATIONAL_CONSTRAINTS:[string]', ...strings('NEXT_UPDATE_DUE', 'SOURCE_CITATION')],
    eventCategory: members(9, 'SEPARATION', 'RELEASE', 'DEPLOYMENT', 'CAPTURE', 'RECAPTURE', 'DOCK', 'UNDOCK', 'SERVICING_DOCK', 'PAYLOAD_INSTALL', 'REFUEL', 'BERTH', 'UNBERTH'),
    ooeAttachmentMode: members(0, 'UNKNOWN', 'FREE', 'DOCKED_EXTERNAL', 'GRAPPLED', 'INSIDE_PAYLOAD_BAY', 'BERTHED'),
    ooeAssessmentOutcome: members(0, 'INCONCLUSIVE', 'INDICATED_SUCCESS', 'CONFIRMED', 'CONTRADICTED'),
    ooeEvidenceType: members(0, 'UNKNOWN', 'DIRECT_TELEMETRY', 'INDIRECT_OBSERVABLE', 'TRACKING', 'IMAGING', 'OPERATOR_STATEMENT'),
    OOEAssessment: [...strings('ASSESSMENT_EPOCH', 'SOURCE'), 'OUTCOME:ooeAssessmentOutcome=INCONCLUSIVE', 'EVIDENCE_TYPE:ooeEvidenceType=UNKNOWN', 'EVIDENCE_DESCRIPTION:string', 'SUPERSEDED:bool=false'],
  },
  ANI: { // #1977
    ANI: [...strings('IMAGER_OBJECT_ID', 'TARGET_OBJECT_ID'), ...doubles('IMAGER_TARGET_RANGE_KM', 'TARGET_GSD_CM'), 'VIEW_GEOMETRY:aniViewGeometry=UNKNOWN', ...strings('IMAGE_URI', 'LICENSE_CLASS', 'SOURCE_CITATION'), 'CALLOUTS:[ANICallout]'],
    aniViewGeometry: members(0, 'UNKNOWN', 'TOP_DOWN', 'OBLIQUE', 'VENTRAL', 'LIMB_PROFILE', 'NADIR'),
    aniCalloutFeatureType: members(0, 'UNKNOWN', 'PAYLOAD_BAY', 'BAY_DOOR', 'SOLAR_ARRAY', 'INTERNAL_COMPONENT', 'DOCKED_OBJECT', 'RELEASED_OBJECT', 'ANTENNA', 'THRUSTER', 'OTHER'),
    ANICallout: ['LABEL:string', 'FEATURE_TYPE:aniCalloutFeatureType=UNKNOWN', ...doubles('MEASURED_VALUE'), 'UNITS:string', ...doubles('UNCERTAINTY'), ...floats('ANCHOR_X_PX', 'ANCHOR_Y_PX'), 'NOTES:string'],
  },
  OPP: { // #1977
    OPP: ['OBSERVED_CONFIGS:[ObservedConfigSnapshot]'],
    oppElementDeployState: members(0, 'UNKNOWN', 'CLOSED', 'OPEN', 'PARTIAL', 'DEPLOYED', 'FOLDED', 'STOWED'),
    ObservedElementState: [...strings('ELEMENT_NAME', 'ELEMENT_KIND'), 'STATE:oppElementDeployState=UNKNOWN', ...floats('ANGLE_DEG', 'DIMENSION_M'), 'COUNT:uint16', 'VAM_NODE_NAME:string'],
    ObservedConfigSnapshot: [...strings('OBS_EPOCH', 'ANI_REF_ID', 'VAM_VARIANT_ID'), 'ELEMENTS:[ObservedElementState]', 'DOCKED_OBJECT_IDS:[string]', 'BAY_CONTENTS_DESC:string', 'BASELINE_DEVIATION_FLAG:bool=false', ...strings('DEVIATION_SUMMARY', 'SOURCE_CITATION')],
  },
  IHE: { // #1977
    IHE: ['SUBSATELLITE_ID:string', 'CUSTODY_STATE:iheCustodyState=UNKNOWN'],
    iheHypothesisClass: members(9, 'CAPTURE_RETRIEVAL', 'RE_RELEASE'),
    iheCustodyState: members(0, 'UNKNOWN', 'ATTACHED', 'FREE_COORBITING', 'RECAPTURED', 'INSIDE_BAY'),
  },
  SOI: { // #2578
    SOI: ['CHARACTERIZATION:SOICharacterization'],
    soiShapeClass: members(0, 'UNKNOWN', 'BOX_WING', 'CYLINDER', 'SPHERE', 'FLAT_PANEL', 'HEX_PRISM', 'CONE', 'IRREGULAR'),
    soiCharacterizationMethod: members(0, 'UNKNOWN', 'CONVEX_INVERSION', 'LIGHT_CURVE_MODEL_FIT', 'MULTISPECTRAL_UNMIXING', 'ML_INFERENCE', 'HYBRID'),
    SOIMaterialEstimate: [...strings('MATERIAL_CLASS', 'BRDF_MODEL'), ...floats('AREA_FRACTION', 'CONFIDENCE')],
    SOIVisibilitySignature: [...floats('PHASE_ANGLE_DEG', 'PREDICTED_VMAG'), 'SENSOR_NAME:string', 'DETECTABLE:bool=false'],
    SOICharacterization: ['EPOCH:string', 'SOURCE_SOI_IDS:[string]', ...doubles('SPIN_PERIOD_S', 'SPIN_AXIS_RA_DEG', 'SPIN_AXIS_DEC_DEG'), 'TUMBLING:bool=false', 'ATTITUDE_QUAT:[double]', 'ATTITUDE_COV:[double]', 'SHAPE_CLASS:soiShapeClass=UNKNOWN',
      ...floats('EST_LENGTH_M', 'EST_WIDTH_M', 'EST_HEIGHT_M'), 'VAM_MESH_URI:string', 'MATERIALS:[SOIMaterialEstimate]', 'VISIBILITY_SIGNATURES:[SOIVisibilitySignature]', 'METHOD:soiCharacterizationMethod=UNKNOWN', ...strings('SOFTWARE_VERSION', 'PRODUCER_EPM_ID')],
  },
  ACR: { // #2231
    ACR: ['IS_NEAR_SPACE_HAPS:bool=false', ...doubles('ENDURANCE_HOURS', 'SERVICE_CEILING_M', 'WINGSPAN_M'), 'POWER_SOURCE:acrPowerSource=UNKNOWN', 'PAYLOAD_ROLES:[string]', ...doubles('STATION_KEEPING_RADIUS_KM'), 'OPERATIONAL_STATUS:acrOperationalStatus=UNKNOWN'],
    AircraftType: members(12, 'HAPS_SOLAR_UAV'),
    acrPowerSource: members(0, 'UNKNOWN', 'JET_FUEL', 'AVGAS', 'ELECTRIC_BATTERY', 'SOLAR_BATTERY', 'HYDROGEN_FUEL_CELL', 'HYBRID'),
    acrOperationalStatus: members(0, 'UNKNOWN', 'DEVELOPMENT', 'FLIGHT_TEST', 'OPERATIONAL', 'RETIRED'),
  },
  RFO: { // #1971
    RFO: ['SIGNAL_STRUCTURE:RFOSignalStructure', ...strings('FIRST_OBSERVED', 'LAST_OBSERVED', 'OBSERVER'), 'SIBLING_COMPARISON:rfoSiblingComparison=UNKNOWN', 'SIBLING_GROUP:string'],
    rfoFecType: members(0, 'UNKNOWN', 'NONE', 'CONVOLUTIONAL', 'TURBO', 'LDPC', 'REED_SOLOMON', 'BCH', 'CONCATENATED'),
    rfoContentAssessment: members(0, 'UNKNOWN', 'PLAINTEXT', 'SCRAMBLED_ONLY', 'LIKELY_ENCRYPTED', 'FILLER'),
    rfoSiblingComparison: members(0, 'UNKNOWN', 'OBJECT_ONLY', 'SOME_SIBLINGS', 'ALL_SIBLINGS'),
    RFOSignalStructure: ['MODULATION_TYPE:string', 'DIFFERENTIAL_CODING:bool=false', ...doubles('SYMBOL_RATE_BAUD'), 'INTERLEAVER_TYPE:string', 'INTERLEAVER_ROWS:uint32', 'INTERLEAVER_COLS:uint32', 'INTERLEAVER_SIZE:uint32', 'FEC_TYPE:rfoFecType=UNKNOWN', 'FEC_CONSTRAINT_LENGTH:uint16', ...strings('FEC_RATE', 'FEC_GENERATORS', 'SCRAMBLER_TYPE'),
      'SCRAMBLER_STAGES:uint16', 'SCRAMBLER_TAPS:string', 'SCRAMBLER_PERIOD_BITS:uint32', 'SYNC_MARKER_SYMBOLS:uint32', 'RECORD_SIZE_BYTES:uint32', ...doubles('SERVICE_CYCLE_S'), 'SERVICE_FIELD_BITS:uint32', 'COUNTER_BITS:uint16', 'CONTENT_ASSESSMENT:rfoContentAssessment=UNKNOWN', ...strings('DECODER_NAME', 'DECODER_URL', 'DECODER_LICENSE')],
  },
  OOA: { // #1971
    OOA: ['PHASED_ARRAY_SUBTYPE:ooaPhasedArraySubtype=UNKNOWN', 'ARRAY_FUNCTION:ooaArrayFunction=UNKNOWN'],
    ooaPhasedArraySubtype: members(0, 'UNKNOWN', 'ACTIVE_ESA', 'PASSIVE_ESA'),
    ooaArrayFunction: members(0, 'UNKNOWN', 'COMMS', 'RADAR', 'BOTH'),
  },
  REC: { RecordTypeExtended: members(360, 'FIR', 'SVC') },
};
// A record of $REC carries each of these standards as its own bytes, so the union of them all stays unset.
const wave = await openWave({ added: ADDED, hidden: { REC: { Record: ['value'] } } });
const { M, make, each, encode, decode } = wave;

// ---- #3181: a row of a FIRMS file, by the mapping in schema/FIR/main.fbs. A file names each satellite in short.
const FIRMS_SATELLITE = { N: 'Suomi NPP', N20: 'NOAA-20', N21: 'NOAA-21', T: 'Terra', A: 'Aqua' };
const FIRMS_CLASS = { l: 'LOW', low: 'LOW', n: 'NOMINAL', nominal: 'NOMINAL', h: 'HIGH', high: 'HIGH' };
const FIRMS_TYPE = ['VEGETATION_FIRE', 'VOLCANO', 'STATIC_LAND', 'OFFSHORE_MARITIME'];
const fromFirms = (header, row, instrument, more) => {
  const cells = row.split(','), r = Object.fromEntries(header.split(',').map((name, i) => [name, cells[i]]));
  const { firInstrument, firConfidenceClass, firDayNight, firEventType } = M.FIR;
  const stated = r.confidence in FIRMS_CLASS ? { CONFIDENCE_CLASS: firConfidenceClass[FIRMS_CLASS[r.confidence]] } : { CONFIDENCE_PCT: Number(r.confidence) };
  return make('FIR', 'FIR', {
    PROVIDER: 'NASA LANCE FIRMS', SATELLITE: FIRMS_SATELLITE[r.satellite], INSTRUMENT: firInstrument[instrument], ACQ_EPOCH: `${r.acq_date}T${r.acq_time.slice(0, 2)}:${r.acq_time.slice(2)}:00Z`,
    LAT_DEG: Number(r.latitude), LON_DEG: Number(r.longitude), FRP_MW: Number(r.frp), BRIGHTNESS_PRIMARY_K: Number(r.bright_ti4 ?? r.brightness), BRIGHTNESS_SECONDARY_K: Number(r.bright_ti5 ?? r.bright_t31), ...stated,
    DAY_NIGHT: firDayNight[{ D: 'DAY', N: 'NIGHT' }[r.daynight]], SCAN_KM: Number(r.scan), TRACK_KM: Number(r.track), EVENT_TYPE: r.type === undefined ? firEventType.UNKNOWN : firEventType[FIRMS_TYPE[r.type]], PRODUCT_VERSION: r.version,
    ATTRIBUTION: "NASA's Fire Information for Resource Management System (FIRMS)", ...more,
  });
};
const FIRMS_URL = 'https://firms.modaps.eosdis.nasa.gov/data/active_fire';

// ---- #3544: scrubs of Ariane 6 VA272 by the wind aloft, and the sounding behind the last one.
const VA272 = { sounding: 'wth/cayenne/2026-12-21T23Z', wind: 'upper-wind', site: 'site/csg-ela-4' };
const LEVEL_KEYS = ['PRESSURE_HPA', 'GEOPOTENTIAL_HEIGHT_M', 'TEMPERATURE_K', 'RELATIVE_HUMIDITY_PCT', 'WIND_SPEED_MS', 'WIND_DIR_DEG', 'WIND_U_MS', 'WIND_V_MS', 'WIND_SHEAR_S_INV', 'DRIFT_LAT_DEG', 'DRIFT_LON_DEG'];

// ---- #3375: a launch to the northeast from Cape Canaveral after sunset. The Sun is 8 degrees below the horizon.
const TWILIGHT = { id: 'lam/example/twilight', t0: '2027-01-12T23:15:13Z' };
const after = (seconds) => new Date(Date.parse(TWILIGHT.t0) + seconds * 1e3).toISOString().replace('.000Z', 'Z');
const CELL_KEYS = ['T0_OFFSET_S', 'LAT_DEG', 'LON_DEG', 'ELEV_M', 'TERRAIN_OCCLUSION_FRAC', 'TWILIGHT_SKY_MAG', 'APPARENT_ANGULAR_SIZE_DEG', 'PEAK_VISIBILITY_SCORE', 'SUSTAINED_QUALITY_SCORE', 'VISIBLE_START_EPOCH', 'VISIBLE_END_EPOCH'];
const cells = each('LAM', 'LaunchPlumeVisibilityCell', CELL_KEYS, [
  [0, 28.61222, -80.80755, 3, 0, 10.4, 20.377, 0.97, 0.88, after(4), after(480)], // Titusville
  [0, 28.53834, -81.37924, 30, 0.04, 10.0, 17.927, 0.94, 0.85, after(18), after(470)], // Orlando
  [0, 35.60095, -82.55402, 650, 1, 12.5, 0, 0, 0, null, null], // Asheville, behind its mountains
  [3600, 28.53834, -81.37924, 30, 0.04, 21.5, 17.927, 0.35, 0.12, after(3618), after(3790)], // Orlando, an hour later
]);

// ---- #1977: PRC Test Spacecraft 4 and the object it lets go and takes back; months are all that is public.
const PLANE = { sat: 67689, id: 'norad/67689', sub: 'norad/69673' };
const [WV2, WV3] = ['norad/35946', 'norad/40115'];
const NEI = 'Vantor release of 2026-12-08';
const { eventCategory: Event, eventResult: Result, ooeAttachmentMode: Attached, ooeAssessmentOutcome: Outcome, ooeEvidenceType: Evidence } = M.OOE;
const custody = (month, CATEGORY, ATTACHMENT_MODE) => make('OOE', 'OOE', { ID: `ooe/67689/${month}`, SAT_NO: PLANE.sat, EVENT_TIME: month, EVENT_TIME_NOTES: 'only the month is public', CATEGORY, RESULT: Result.NOMINAL, SECONDARY_OBJECT_ID: PLANE.sub, ATTACHMENT_MODE, CONFIRMATION_OUTCOME: Outcome.CONFIRMED,
  ASSESSMENTS: [make('OOE', 'OOEAssessment', { SOURCE: 'U.S. Space Force', OUTCOME: Outcome.CONFIRMED, EVIDENCE_TYPE: Evidence.TRACKING })], SOURCE_CITATION: NEI });
const callouts = (rows) => each('ANI', 'ANICallout', ['LABEL', 'FEATURE_TYPE', 'MEASURED_VALUE', 'UNITS', 'UNCERTAINTY', 'ANCHOR_X_PX', 'ANCHOR_Y_PX', 'NOTES'], rows.map(([label, type, ...more]) => [label, M.ANI.aniCalloutFeatureType[type], ...more]));
const picture = (ID, fields) => make('ANI', 'ANI', { ID, ANALYTIC_TYPE: M.ANI.analyticProfile.FEATURE_EXTRACTION, LICENSE_CLASS: 'cite only', SOURCE_CITATION: NEI, ...fields });
const { iheHypothesisClass: Intent, iheCustodyState: Custody } = M.IHE;
const intent = (ID, month, leading, CUSTODY_STATE, scores) => make('IHE', 'IHE', { EVALUATION_ID: ID, CHASER_OBJECT_ID: PLANE.id, TARGET_OBJECT_ID: PLANE.sub, SUBSATELLITE_ID: PLANE.sub, LEADING_HYPOTHESIS: leading, LEADING_POSTERIOR: Math.max(...scores.map(([, p]) => p)),
  ENTROPY_BITS: scores.reduce((sum, [, p]) => sum - p * Math.log2(p), 0), WINDOW_START_EPOCH_S: Date.UTC(2026, month - 1, 1) / 1e3, WINDOW_END_EPOCH_S: Date.UTC(2026, month, 1) / 1e3, CUSTODY_STATE,
  HYPOTHESES: scores.map(([HYPOTHESIS_CLASS, POSTERIOR_PROBABILITY]) => make('IHE', 'IHEHypothesisScore', { HYPOTHESIS_CLASS, PRIOR_PROBABILITY: 1 / scores.length, POSTERIOR_PROBABILITY })) });

// ---- #2828: BepiColombo comes apart, and nobody can say whether its sunshield (MOSIF) is off.
const BEPI = { mtmOff: '2026-09-03', mioOff: '2026-12-09T22:47:00Z', mosifOff: '2026-12-16T21:35:00Z', launch: '2018-10-20T01:45:00Z' };
const bepi = (name, EVENT_TIME, more) => make('OOE', 'OOE', { ID: `ooe/bepicolombo/${name}`, SAT_NO: 43653, ORIG_OBJECT_ID: '2018-080A', EVENT_TIME, CATEGORY: Event.SEPARATION, SECONDARY_OBJECT_ID: `bepicolombo/${name}`, SOURCE_CITATION: 'ESA', ...more });
const { CompositeAttachmentState: Joined } = M.BUS;

const sphereMagnitude = (phaseDeg) => { // a white Lambert sphere of radius 1 m, albedo 0.8, at 38,000 km
  const phase = (phaseDeg * Math.PI) / 180, lit = (Math.sin(phase) + (Math.PI - phase) * Math.cos(phase)) / Math.PI;
  return Math.round((-26.74 - 2.5 * Math.log10((2 / 3) * 0.8 * (1 / 3.8e7) ** 2 * lit)) * 1e3) / 1e3;
};
const LIMIT = 16; // magnitude that the sensor of the test still sees

const CASES = {
  FIR: {
    kilauea: fromFirms('latitude,longitude,bright_ti4,scan,track,acq_date,acq_time,satellite,confidence,version,bright_ti5,frp,daynight', '19.41342,-155.27205,338.33,0.55,0.68,2026-12-25,0030,N20,low,2.0NRT,311.77,17.97,D', 'VIIRS',
      { ID: 'fir/viirs-n20/2026-12-25T00:30Z/19.41342/-155.27205', RETRIEVED_AT: '2026-12-27T01:33:53Z', SOURCE_URL: `${FIRMS_URL}/noaa-20-viirs-c2/csv/J1_VIIRS_C2_Global_24h.csv`, PROVENANCE_ID: 'pvn/firms/2026-12-27T01:33:53Z' }),
    arabia: fromFirms('latitude,longitude,brightness,scan,track,acq_date,acq_time,satellite,confidence,version,bright_t31,frp,daynight', '27.51338,43.08031,304.17,1.03,1.01,2026-12-25,0124,A,59,6.1NRT,274.9,11.23,N', 'MODIS',
      { ID: 'fir/modis-aqua/2026-12-25T01:24Z/27.51338/43.08031', RETRIEVED_AT: '2026-12-27T01:33:52Z', SOURCE_URL: `${FIRMS_URL}/modis-c6.1/csv/MODIS_C6_1_Global_24h.csv` }),
    archive: fromFirms('latitude,longitude,bright_ti4,scan,track,acq_date,acq_time,satellite,confidence,version,bright_ti5,frp,daynight,type', '0,0.5,331.2,0.4,0.4,2025-06-01,0112,N,h,2,290.1,0,N,3', 'VIIRS', { ID: 'fir/example/archive' }), // made up: on the equator, at sea, and an archive states the kind
  },
  SVC: {
    mrv: make('SVC', 'SVC', { ID: 'svc/mrv/mep-1', OPERATION_TYPE: M.SVC.svcOperationType.MEP_INSTALL, PHASE: M.SVC.svcOperationPhase.EN_ROUTE, SERVICER_OBJECT_ID: 'spacelogistics/mrv', ATTACHED_MODULE_ID: 'spacelogistics/mep-1', EXPECTED_LIFE_EXTENSION_YR: 6, SERVICER_EPM_ID: 'epm/northrop-grumman-spacelogistics' }),
    warehouse: make('SVC', 'SVC', { ID: 'svc/gravitics/axiom-1', OPERATION_TYPE: M.SVC.svcOperationType.BERTHED_LOGISTICS, SERVICER_OBJECT_ID: 'gravitics/logistics-vehicle-1', CLIENT_OBJECT_ID: 'axiom-station', HOST_STATION_ID: 'axiom-station', BERTH_PORT_ID: 'port/example', START_EPOCH: '2029-01-01', END_EPOCH: '2029-07-01',
      SERVICER_EPM_ID: 'epm/gravitics', CLIENT_EPM_ID: 'epm/axiom-space', PRESSURIZED_VOLUME_M3: 60, CARGO_MASS_KG: 4000, CREW_ACCESSIBLE: true, NOTES: 'Volume and shortest stay as announced; dates, port and mass are made up.' }),
    mev1: make('SVC', 'SVC', { ID: 'svc/mev-1/intelsat-901', OPERATION_TYPE: M.SVC.svcOperationType.LIFE_EXTENSION_DOCK, PHASE: M.SVC.svcOperationPhase.DEPARTED, SERVICER_OBJECT_ID: 'norad/44625', CLIENT_OBJECT_ID: 'norad/26824', DCK_REF_ID: 'dck/mev-1/intelsat-901', START_EPOCH: '2020-02-25', END_EPOCH: '2025-04-09', EXPECTED_LIFE_EXTENSION_YR: 5 }),
    refuel: make('SVC', 'SVC', { ID: 'svc/example/refuel', OPERATION_TYPE: M.SVC.svcOperationType.REFUEL, PHASE: M.SVC.svcOperationPhase.EXECUTING, PROPELLANT_TYPE: 'HYDRAZINE', FUEL_INTERFACE_TYPE: M.SVC.svcFuelInterfaceType.RAFTI, FUEL_INTERFACE_VENDOR: 'Orbit Fab RAFTI', PROPELLANT_MASS_TRANSFERRED_KG: 12.5, TRANSFER_STATUS: M.SVC.svcTransferStatus.IN_PROGRESS }),
    katalyst: make('SVC', 'SVC', { ID: 'svc/katalyst/pod', OPERATION_TYPE: M.SVC.svcOperationType.REFUEL, FUEL_INTERFACE_TYPE: M.SVC.svcFuelInterfaceType.GENERIC_VENDOR, FUEL_INTERFACE_VENDOR: 'Katalyst Space Propellant Orbital Delivery (POD)', PROPELLANT_MASS_TRANSFERRED_KG: 0 }),
  },
  DCK: {
    thunderbirdLink: make('DCK', 'DCK', { CASE_ID: 'dck/max-space/thunderbird-link', CONTACT_MODE: M.DCK.dckMode.UNSPECIFIED, SURFACE_MATING: make('DCK', 'SurfaceMatingInterface', { IS_PRESSURIZED: true, INTERNAL_PRESSURE_KPA: 70.3, DEPLOYED_LENGTH_M: 5, STOWED_VOLUME_M3: 3.2, CLEAR_DIAMETER_M: 1.2, MAX_SLOPE_DEG: 10,
      LATERAL_MISALIGNMENT_TOL_M: 0.3, VERTICAL_OFFSET_TOL_M: 0.86, STRUCTURAL_LOAD_CAPACITY_N: 160000, POWER_TRANSFER_KW: 5, DATA_LINK_MBPS: 1000, THERMAL_LOOP_TRANSFER: true, FLUID_GAS_TRANSFER: true, MATING_STANDARD: M.DCK.SurfaceMatingStandard.IDSS_DERIVED, INTERFACE_NAME: 'Thunderbird Link' }) }),
    umbilical: make('DCK', 'DCK', { CASE_ID: 'dck/example/umbilical', CONTACT_MODE: M.DCK.dckMode.UNSPECIFIED, SURFACE_MATING: make('DCK', 'SurfaceMatingInterface', { INTERNAL_PRESSURE_KPA: 0, POWER_TRANSFER_KW: 1.5 }) }),
  },
  PLD: {
    lid1: make('PLD', 'PLD', { LUNAR_NIGHT_SURVIVAL_HR: 354.37, MIN_OPERATING_TEMP_K: 95, NIGHT_KEEP_ALIVE_POWER_W: 45, THERMAL_SURVIVAL_ARCH: M.PLD.pldThermalSurvivalArch.BATTERY_HEATER }),
    cosmos2518: make('PLD', 'PLD', { PAYLOAD_ROLE: M.PLD.pldMissionRole.EARLY_WARNING, MISSION_ROLE_ASSIGNMENTS: [
      make('PLD', 'MissionRoleAssignment', { ROLE: M.PLD.pldMissionRole.EARLY_WARNING, BASIS: M.PLD.pldRoleBasis.OFFICIAL, CONFIDENCE: 1 }),
      ...['STRATEGIC_COMMS_RELAY', 'C3I'].map((role) => make('PLD', 'MissionRoleAssignment', { ROLE: M.PLD.pldMissionRole[role], IS_PRIMARY: false, BASIS: M.PLD.pldRoleBasis.REPORTED, PROVENANCE: 'https://x.com/krakek1/status/2130954840289235289', CONFIDENCE: 0.5, DATA_VISIBILITY: M.PLD.pldDataVisibility.PUBLIC_APPROXIMATION, NOTES: 'from the S-band array' })),
    ] }),
  },
  BUS: {
    lid1: make('BUS', 'BUS', { ID: 'bus/lid-1', BATTERY_CAPACITY: 18000, LUNAR_NIGHT_SURVIVAL_HR: 354.37, MIN_OPERATING_TEMP_K: 95, NIGHT_KEEP_ALIVE_POWER_W: 45, THERMAL_SURVIVAL_ARCH: M.BUS.busThermalSurvivalArch.BATTERY_HEATER }),
    bepiColombo: make('BUS', 'BUS', { ID: 'bus/bepicolombo', COMPOSITE_MODULES: each('BUS', 'CompositeModule', ['MODULE_ID', 'MODULE_NAME', 'ROLE', 'AGENCY', 'BUILDER_EPM_ID', 'PARENT_MODULE_ID'], [
      ['bepicolombo/mtm', 'Mercury Transfer Module', 'propulsion', 'ESA', 'epm/airbus-defence-and-space', null], ['bepicolombo/mpo', 'Mercury Planetary Orbiter', 'orbiter', 'ESA', 'epm/airbus-defence-and-space', 'bepicolombo/mtm'],
      ['bepicolombo/mio', 'Mercury Magnetospheric Orbiter', 'orbiter', 'JAXA', null, 'bepicolombo/mpo'], ['bepicolombo/mosif', 'Magnetospheric Orbiter Sunshield and Interface Structure', 'sunshield', 'ESA', null, 'bepicolombo/mpo']]),
    ATTACHMENT_HISTORY: [['mtm', 'mpo', BEPI.mtmOff, Joined.SEPARATED], ['mpo', 'mio', BEPI.mioOff, Joined.SEPARATED], ['mpo', 'mosif', BEPI.mosifOff, Joined.SEPARATION_COMMANDED_UNCONFIRMED]].flatMap(([parent, child, off, state]) => each('BUS', 'ModuleAttachmentInterval', ['PARENT_MODULE_ID', 'CHILD_MODULE_ID', 'STATE', 'VALID_FROM', 'VALID_TO', 'SOURCE'], [
      [`bepicolombo/${parent}`, `bepicolombo/${child}`, Joined.ATTACHED, BEPI.launch, off, 'ESA'], [`bepicolombo/${parent}`, `bepicolombo/${child}`, state, off, null, 'ESA']])) }),
  },
  WTH: {
    cayenne: make('WTH', 'WTH', { ID: VA272.sounding, OB_TIME: '2026-12-21T23:00:00Z', UPPER_AIR_SOUNDING: make('WTH', 'UpperAirSounding', { STATION_ID: 'FGM00081405', SITE_ID: VA272.site, SOURCE_TYPE: M.WTH.UpperAirSourceType.RADIOSONDE, RELEASE_EPOCH: '2026-12-21T23:00:00Z', VALID_EPOCH: '2026-12-22T00:00:00Z', LEVELS: each('WTH', 'UpperAirProfileLevel', LEVEL_KEYS, [
      [1013, 0, 299.7, 82, 3, 70, -2.819, -1.026, NaN, 4.8222, -52.365], [559, 4996.1, 270.3, 45, 6, 100, -5.909, 1.042, 0.000744, 4.8223, -52.4044], [286, 9984.3, 237, 38, 14, 250, 13.156, 4.788, 0.003895, 4.8484, -52.3717], [132, 14964.7, 203.7, 30, 24, 262, 23.766, 3.34, 0.00215, 4.8848, -52.2058],
      [111, 15959.8, 197, 25, 28, 265, 27.893, 2.44, 0.004245, 4.89, -52.1594], [93.7, 16954.7, 194.8, 20, 31.11, 268, 31.091, 1.086, 0.003491, 4.8932, -52.1064], [78.9, 17949.2, 198.8, 12, 24, 275, 23.909, -2.092, 0.007897, 4.8923, -52.057]]) }) }),
  },
  LDM: {
    va272: make('LDM', 'LDM', { ID: 'launch/va272', MISSION_NAME: 'VA272', SITE: make('LDM', 'SIT', { ID: VA272.site }), PREVIOUS_NET: '2026-12-22T00:36:00Z', NET: '2026-12-23T00:36:00Z', STATUS_REASON: 'high-altitude wind conditions are again not in favor of a launch today', SCRUB_WEATHER_CONSTRAINT_ID: VA272.wind, WEATHER_CONSTRAINTS: [
      make('LDM', 'LaunchWeatherConstraint', { CONSTRAINT_ID: VA272.wind, CRITERION_TYPE: M.LDM.LaunchWeatherCriterionType.UPPER_LEVEL_WIND, ALT_MIN_M: 9000, ALT_MAX_M: 18000, THRESHOLD_UNITS: 'm/s', EVALUATED_VALUE: 31.11, EVALUATION_EPOCH: '2026-12-22T00:00:00Z', RESULT: M.LDM.LaunchWeatherResult.NO_GO, SOURCE_SOUNDING_ID: VA272.sounding, PROVENANCE: 'Arianespace: no-go for wind aloft, limit not published' })] }),
    crewDragon: make('LDM', 'LDM', { ID: 'launch/example/crew-dragon', WEATHER_CONSTRAINTS: [
      make('LDM', 'LaunchWeatherConstraint', { CONSTRAINT_ID: 'pad-wind', CRITERION_TYPE: M.LDM.LaunchWeatherCriterionType.SURFACE_WIND, ALT_MIN_M: 0, ALT_MAX_M: 49.4, THRESHOLD_VALUE: 13.4112, THRESHOLD_UNITS: 'm/s', EVALUATED_VALUE: 7.2, EVALUATION_EPOCH: '2026-12-20T10:00:00Z', RESULT: M.LDM.LaunchWeatherResult.GO, THRESHOLD_PUBLISHED: true, PROVENANCE: 'NASA Crew Dragon launch weather criteria: sustained wind at the 162-foot level above 30 mph' })] }),
  },
  LAM: {
    twilight: make('LAM', 'LAM', { MESSAGE_ID: TWILIGHT.id, LAUNCH_EPOCH: TWILIGHT.t0, TIME_FROM_LAUNCH_S: [100, 130, 146, 160, 230], LATITUDE_DEG: [28.689, 28.8667, 29.0061, 29.1643, 30.4517], LONGITUDE_DEG: [-80.4322, -80.2287, -80.0682, -79.8854, -78.3645], ALTITUDE_M: [30000, 50000, 62500, 75000, 110000], TRAJECTORY_CONFIDENCE: 0.8,
      PLUME_OPTICAL_STATES: each('LAM', 'PlumeOpticalState', ['T_PLUS_S', 'ALTITUDE_KM', 'EXPANSION_RADIUS_KM', 'SOLAR_ILLUMINATION_FRAC', 'IN_EARTH_PENUMBRA', 'PERSISTENT_ICE_CLOUD', 'BURN_RADIANCE_W_SR', 'SCATTERED_RADIANCE_W_SR'], [
        [100, 30, 0.5, 0, false, false, 9e6, 0], [130, 50, 2, 0, false, false, 9e6, 0], [146, 62.5, 6, 0.4974, true, false, 9e6, 2e7], [160, 75, 14, 1, false, true, 1e6, 6e7], [230, 110, 60, 1, false, true, 1e6, 4e7]]),
      PLUME_VISIBILITY_GRID: cells,
      VIEWING_RECOMMENDATIONS: each('LAM', 'LaunchViewingRecommendation', ['GEONAMES_ID', 'PLACE_NAME', 'POPULATION', 'LAT_DEG', 'LON_DEG', 'PEAK_SCORE', 'SUSTAINED_SCORE', 'AZIMUTH_DEG', 'ELEVATION_DEG'], [
        ['4175437', 'Titusville', 45393, 28.61222, -80.80755, 0.97, 0.88, 48.53, 17.83], ['4167147', 'Orlando', 334854, 28.53834, -81.37924, 0.94, 0.85, 53.17, 15.18]]) }),
  },
  CVG: {
    twilight: make('CVG', 'CVG', { COVERAGE_ID: 'cvg/example/twilight', WINDOW_START: Date.parse(TWILIGHT.t0) / 1e3, WINDOW_STOP: Date.parse(TWILIGHT.t0) / 1e3 + 600, CELL_LATITUDE_DEG: [28.61222, 28.53834, 35.60095], CELL_LONGITUDE_DEG: [-80.80755, -81.37924, -82.55402], ACCESS_COUNTS: [1, 1, 0], ACCESS_TOTAL_S: [476, 452, 0], COVERAGE_FRACTION: [476 / 600, 452 / 600, 0], PLUME_VISIBILITY_REF_ID: TWILIGHT.id, TERRAIN_OCCLUDED: true }),
  },
  OOE: {
    mtm: bepi('mpo', BEPI.mtmOff, { RESULT: Result.NOMINAL, CONFIRMATION_OUTCOME: Outcome.CONFIRMED }),
    mio: bepi('mio', BEPI.mioOff, { RESULT: Result.NOMINAL, ATTACHMENT_MODE: Attached.FREE, CONFIRMATION_OUTCOME: Outcome.CONFIRMED, ASSESSMENTS: [make('OOE', 'OOEAssessment', { SOURCE: 'ESA', OUTCOME: Outcome.CONFIRMED, EVIDENCE_TYPE: Evidence.TRACKING, EVIDENCE_DESCRIPTION: 'Doppler shift' })] }),
    mosif: bepi('mosif', null, { PLANNED_EPOCH: BEPI.mosifOff, RESULT: Result.PENDING, SEPARATION_MECHANISM: 'springs', OUT_OF_CONTACT: true, CONFIRMATION_OUTCOME: Outcome.CONTRADICTED, INVESTIGATION_STATUS: 'under investigation', SPACECRAFT_SAFETY_STATE: 'safe', OPERATIONAL_CONSTRAINTS: ['long eclipse season', 'solar conjunction'], NEXT_UPDATE_DUE: '2027-01-15',
      ASSESSMENTS: each('OOE', 'OOEAssessment', ['ASSESSMENT_EPOCH', 'SOURCE', 'OUTCOME', 'EVIDENCE_TYPE', 'EVIDENCE_DESCRIPTION', 'SUPERSEDED'], [
        ['2026-12-16T23:34:00Z', 'ESA', Outcome.INDICATED_SUCCESS, Evidence.DIRECT_TELEMETRY, 'first telemetry after the pass', true], ['2026-12-18T09:04:00Z', 'ESA', Outcome.CONTRADICTED, Evidence.INDIRECT_OBSERVABLE, 'other measurements do not fit a spacecraft without its sunshield', false]]) }),
    release1: custody('2026-06', Event.RELEASE, Attached.FREE), recapture1: custody('2026-07', Event.RECAPTURE, Attached.UNKNOWN), release2: custody('2026-08', Event.RELEASE, Attached.FREE), recapture2: custody('2026-09', Event.RECAPTURE, Attached.UNKNOWN),
    mev1Docks: make('OOE', 'OOE', { ID: 'ooe/mev-1/dock', SAT_NO: 44625, EVENT_TIME: '2020-02-25', CATEGORY: Event.SERVICING_DOCK, RESULT: Result.NOMINAL, SECONDARY_OBJECT_ID: 'norad/26824', ATTACHMENT_MODE: Attached.DOCKED_EXTERNAL }),
    mev1Leaves: make('OOE', 'OOE', { ID: 'ooe/mev-1/undock', SAT_NO: 44625, EVENT_TIME: '2025-04-09', CATEGORY: Event.UNDOCK, RESULT: Result.NOMINAL, SECONDARY_OBJECT_ID: 'norad/26824', ATTACHMENT_MODE: Attached.FREE }),
  },
  ANI: {
    may2024: picture('ani/nei/2024-05-28', { OBS_TIME: '2024-05-28', IMAGER_OBJECT_ID: WV3, TARGET_OBJECT_ID: 'prc/test-spacecraft-3', IMAGER_TARGET_RANGE_KM: 90, TARGET_GSD_CM: 4.5, CALLOUTS: callouts([['wide structure at the tail, a separate satellite', 'DOCKED_OBJECT', NaN, null, NaN, 610, 402, 'Vantor: docked. Not identified.'], ['solar panel array', 'SOLAR_ARRAY', 10, 'm', 0.3, 640, 420, 'or more']]) }),
    november23: picture('ani/nei/2026-11-23', { OBS_TIME: '2026-11-23', SAT_NO: PLANE.sat, IMAGER_OBJECT_ID: WV2, TARGET_OBJECT_ID: PLANE.id, IMAGER_TARGET_RANGE_KM: 196, TARGET_GSD_CM: 11.8, IMAGE_URI: 'https://example.org/nei/2026-11-23',
      CALLOUTS: callouts([['bay width', 'PAYLOAD_BAY', 1, 'm', 0.12, 300, 212, null], ['bay length', 'PAYLOAD_BAY', 2.5, 'm', 0.12, 310, 220, null], ['component that does not fill the bay', 'INTERNAL_COMPONENT', NaN, null, NaN, 305, 216, 'not identified'], ['solar array', 'SOLAR_ARRAY', 2.8, 'm', 0.12, 340, 260, 'square, likely folds into the bay']]) }),
    november30: picture('ani/nei/2026-11-30', { OBS_TIME: '2026-11-30', SAT_NO: PLANE.sat, IMAGER_OBJECT_ID: WV3, TARGET_OBJECT_ID: PLANE.id, IMAGER_TARGET_RANGE_KM: 121, TARGET_GSD_CM: 6.1, VIEW_GEOMETRY: M.ANI.aniViewGeometry.OBLIQUE, CALLOUTS: callouts([['bay depth', 'PAYLOAD_BAY', 1, 'm', 0.07, 512, 388, null]]) }),
  },
  OPP: {
    plane: make('OPP', 'OPP', { ID: 'opp/67689', NORAD_CAT_ID: PLANE.sat, OBSERVED_CONFIGS: [make('OPP', 'ObservedConfigSnapshot', { OBS_EPOCH: '2026-11-23', ANI_REF_ID: 'ani/nei/2026-11-23', VAM_VARIANT_ID: 'bay-open', BAY_CONTENTS_DESC: 'one component that does not fill the bay, not identified', BASELINE_DEVIATION_FLAG: true, DEVIATION_SUMMARY: 'nothing docked at the tail, unlike the mission of 2024', SOURCE_CITATION: NEI,
      ELEMENTS: each('OPP', 'ObservedElementState', ['ELEMENT_NAME', 'ELEMENT_KIND', 'STATE', 'ANGLE_DEG', 'DIMENSION_M', 'COUNT', 'VAM_NODE_NAME'], [['PAYLOAD_BAY_DOORS', 'DOOR', M.OPP.oppElementDeployState.OPEN, 110, 2.5, 2, 'bay_doors'], ['SOLAR_ARRAY', 'SOLAR_ARRAY', M.OPP.oppElementDeployState.DEPLOYED, NaN, 2.8, 1, 'array']]) })] }),
    before: make('OPP', 'OPP', { ID: 'opp/test-spacecraft-3', OBSERVED_CONFIGS: [make('OPP', 'ObservedConfigSnapshot', { OBS_EPOCH: '2024-05-28', ANI_REF_ID: 'ani/nei/2024-05-28', DOCKED_OBJECT_IDS: ['UNKNOWN'] })] }),
  },
  IHE: {
    takesBack: intent('ihe/67689/2026-07', 7, Intent.CAPTURE_RETRIEVAL, Custody.RECAPTURED, [[Intent.CAPTURE_RETRIEVAL, 0.875], [Intent.INSPECTION_FLYAROUND, 0.125]]),
    letsGo: intent('ihe/67689/2026-08', 8, Intent.RE_RELEASE, Custody.FREE_COORBITING, [[Intent.RE_RELEASE, 0.75], [Intent.DISPOSAL_DEORBIT, 0.125], [Intent.NATURAL_DRIFT_DEBRIS, 0.125]]),
  },
  SOI: {
    spinner: make('SOI', 'SOI', { ID: 'soi/example/spinner', SAT_NO: 99999, NUM_OBS: 840, CHARACTERIZATION: make('SOI', 'SOICharacterization', { EPOCH: '2026-12-20T04:00:00Z', SOURCE_SOI_IDS: ['soi/example/1', 'soi/example/2'], SPIN_PERIOD_S: 11.72, SPIN_AXIS_RA_DEG: 214.5, SPIN_AXIS_DEC_DEG: -38.2,
      ATTITUDE_QUAT: [-0.7960975135590461, 0.418847163752939, 0.20338125516797861, -0.3865641827271645], ATTITUDE_COV: [4e-4, 5e-5, 0, 5e-5, 4e-4, 0, 0, 0, 9e-4], SHAPE_CLASS: M.SOI.soiShapeClass.BOX_WING, EST_LENGTH_M: 2.4, EST_WIDTH_M: 1.8, EST_HEIGHT_M: 14.5, VAM_MESH_URI: 'https://example.org/vam/box-wing.glb', METHOD: M.SOI.soiCharacterizationMethod.LIGHT_CURVE_MODEL_FIT, SOFTWARE_VERSION: '1.4.0', PRODUCER_EPM_ID: 'epm/example',
      MATERIALS: each('SOI', 'SOIMaterialEstimate', ['MATERIAL_CLASS', 'BRDF_MODEL', 'AREA_FRACTION', 'CONFIDENCE'], [['solar cell', 'Cook-Torrance', 0.6, 0.8], ['MLI', 'Phong', 0.3, 0.55]]) }) }),
    tumbler: make('SOI', 'SOI', { ID: 'soi/example/tumbler', CHARACTERIZATION: make('SOI', 'SOICharacterization', { TUMBLING: true }) }),
    sphere: make('SOI', 'SOI', { ID: 'soi/example/sphere', CHARACTERIZATION: make('SOI', 'SOICharacterization', { SHAPE_CLASS: M.SOI.soiShapeClass.SPHERE, EST_LENGTH_M: 2, EST_WIDTH_M: 2, EST_HEIGHT_M: 2, VISIBILITY_SIGNATURES: [0, 45, 90, 160].map((PHASE_ANGLE_DEG) => make('SOI', 'SOIVisibilitySignature', { PHASE_ANGLE_DEG, PREDICTED_VMAG: sphereMagnitude(PHASE_ANGLE_DEG), SENSOR_NAME: 'sensor/example', DETECTABLE: sphereMagnitude(PHASE_ANGLE_DEG) <= LIMIT })) }) }),
  },
  ACR: {
    cht7: make('ACR', 'ACR', { UNMANNED: true, MISSION_ROLES: [M.ACR.AircraftType.HAPS_SOLAR_UAV], IS_NEAR_SPACE_HAPS: true, ENDURANCE_HOURS: 720, SERVICE_CEILING_M: 20000, WINGSPAN_M: 48, POWER_SOURCE: M.ACR.acrPowerSource.SOLAR_BATTERY, PAYLOAD_ROLES: ['COMMUNICATIONS_RELAY', 'EARTH_OBSERVATION'] }),
    zephyr: make('ACR', 'ACR', { UNMANNED: true, MISSION_ROLES: [M.ACR.AircraftType.HAPS_SOLAR_UAV], IS_NEAR_SPACE_HAPS: true, ENDURANCE_HOURS: 64 * 24 + 18 + 26 / 60, SERVICE_CEILING_M: 23195, WINGSPAN_M: 25, POWER_SOURCE: M.ACR.acrPowerSource.SOLAR_BATTERY, OPERATIONAL_STATUS: M.ACR.acrOperationalStatus.FLIGHT_TEST }),
    station: make('ACR', 'ACR', { IS_NEAR_SPACE_HAPS: true, SERVICE_CEILING_M: 20000, STATION_KEEPING_RADIUS_KM: 40 }),
  },
  RFO: {
    cosmos2518: make('RFO', 'RFO', { ID: 'rfo/cosmos-2518/s-band', OBS_TYPE: M.RFO.rfObsType.EMISSION, SAT_NO: 42719, ORIG_OBJECT_ID: '2017-027A', FREQUENCY: 2211.02, BAUD_RATE: 16000, MODULATION: 'BPSK', LAST_OBSERVED: '2026-12-10', OBSERVER: 'S. Tilley', SIBLING_COMPARISON: M.RFO.rfoSiblingComparison.OBJECT_ONLY, SIBLING_GROUP: 'EKS (Tundra)',
      SIGNAL_STRUCTURE: make('RFO', 'RFOSignalStructure', { MODULATION_TYPE: 'BPSK', DIFFERENTIAL_CODING: true, SYMBOL_RATE_BAUD: 16000, INTERLEAVER_TYPE: 'BLOCK', INTERLEAVER_ROWS: 64, INTERLEAVER_COLS: 6, INTERLEAVER_SIZE: 384, FEC_TYPE: M.RFO.rfoFecType.CONVOLUTIONAL, FEC_CONSTRAINT_LENGTH: 7, FEC_RATE: '1/2', SCRAMBLER_TYPE: 'LFSR', SCRAMBLER_STAGES: 13, SCRAMBLER_PERIOD_BITS: 8191,
        SYNC_MARKER_SYMBOLS: 384, RECORD_SIZE_BYTES: 640, SERVICE_CYCLE_S: 10.24, SERVICE_FIELD_BITS: 128, COUNTER_BITS: 11, CONTENT_ASSESSMENT: M.RFO.rfoContentAssessment.LIKELY_ENCRYPTED, DECODER_NAME: 'SatDump plugin', DECODER_URL: 'https://github.com/ScottTilley/cosmos2518-sband-analysis', DECODER_LICENSE: 'GPL-3.0-only' }) }),
    ccsds: make('RFO', 'RFO', { ID: 'rfo/example/ccsds', FIRST_OBSERVED: '2026-01-01', SIGNAL_STRUCTURE: make('RFO', 'RFOSignalStructure', { FEC_TYPE: M.RFO.rfoFecType.CONCATENATED, FEC_CONSTRAINT_LENGTH: 7, FEC_RATE: '1/2', FEC_GENERATORS: '171,133 octal', SCRAMBLER_TYPE: 'LFSR', SCRAMBLER_STAGES: 8, SCRAMBLER_TAPS: '8,7,5,3,0', SCRAMBLER_PERIOD_BITS: 255 }) }),
  },
  OOA: { cosmos2518: make('OOA', 'OOA', { ID: 'ooa/cosmos-2518/s-band', ID_ON_ORBIT: '2017-027A', ANTENNA_TYPE: 'AESA', BAND: 'S', PHASED_ARRAY_SUBTYPE: M.OOA.ooaPhasedArraySubtype.ACTIVE_ESA, ARRAY_FUNCTION: M.OOA.ooaArrayFunction.COMMS }) },
};
// One $REC with every record above. A standard with an ordinal in RecordTypeExtended is tagged with it; the others go by name.
const { RecordTypeExtended } = M.REC;
CASES.REC = { all: make('REC', 'REC', { RECORDS: Object.entries(CASES).flatMap(([code, records]) => Object.values(records).map((record) => make('REC', 'Record', { standard: code, EXTENDED_TYPE: RecordTypeExtended[code] ?? RecordTypeExtended.NONE, EXTENDED_VALUE: [...encode(code, record)] }))) }) };
// The smallest record of each standard, with none of the new fields.
const REQUIRED = { CVG: { COVERAGE_ID: 'bare' }, OPP: { ID: 'bare' } };

// ---- What the records mean together.
const rad = Math.PI / 180, EARTH = 6371.0088;
/** Height of the Sun above the horizon, degrees: the low-precision formulas of the Astronomical Almanac, 0.01 degrees. */
const sunHeight = (epoch, lat, lon) => {
  const n = (typeof epoch === 'number' ? epoch : Date.parse(epoch)) / 864e5 + 2440587.5 - 2451545, g = (357.528 + 0.9856003 * n) * rad;
  const l = (280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad, tilt = (23.439 - 4e-7 * n) * rad, dec = Math.asin(Math.sin(tilt) * Math.sin(l));
  const hour = (280.46061837 + 360.98564736629 * n + lon) * rad - Math.atan2(Math.cos(tilt) * Math.sin(l), Math.cos(l));
  return Math.asin(Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(hour)) / rad;
};
/** Share of the Sun's disk above the horizon of a sphere, seen from `km` up, without refraction. */
const sunlit = (km, height) => { const x = Math.max(-1, Math.min(1, (Math.acos(EARTH / (EARTH + km)) / rad + height) / 0.2666)); return 0.5 + (x * Math.sqrt(1 - x * x) + Math.asin(x)) / Math.PI; };
/** Azimuth, elevation and distance of a point `km` up from a place on a sphere. */
const look = (lat, lon, atLat, atLon, km) => {
  const [a, b, d] = [lat * rad, atLat * rad, (atLon - lon) * rad], r = EARTH + km;
  const [east, north, up] = [r * Math.cos(b) * Math.sin(d), r * (Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(d)), r * (Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(d)) - EARTH];
  return { azimuth: (Math.atan2(east, north) / rad + 360) % 360, elevation: Math.atan2(up, Math.hypot(east, north)) / rad, range: Math.hypot(east, north, up) };
};
const within = (a, b, tolerance, message) => assert.ok(Math.abs(a - b) <= tolerance, `${message}: ${a} against ${b}`);
const years = (from, to) => (Date.parse(to) - Date.parse(from)) / (365.25 * 864e5);

const together = (read) => {
  for (const name of ['kilauea', 'arabia', 'archive']) { // #3181
    const f = read('FIR', name), height = sunHeight(f.ACQ_EPOCH, f.LAT_DEG, f.LON_DEG);
    assert.equal(f.DAY_NIGHT, height > 0 ? M.FIR.firDayNight.DAY : M.FIR.firDayNight.NIGHT, `${name}: the Sun stands at ${height.toFixed(1)} degrees`);
    assert.ok(f.BRIGHTNESS_PRIMARY_K > f.BRIGHTNESS_SECONDARY_K, `${name}: a fire is brighter near 4 micrometers`);
    assert.ok(Number.isNaN(f.CONFIDENCE_PCT) !== (f.CONFIDENCE_CLASS === M.FIR.firConfidenceClass.UNKNOWN), `${name}: one kind of confidence is stated, never both`);
  }
  const volcano = read('FIR', 'kilauea'), sea = read('FIR', 'archive');
  assert.ok(volcano.SATELLITE === 'NOAA-20' && look(19.4055, -155.281, volcano.LAT_DEG, volcano.LON_DEG, 0).range < 3 && volcano.EVENT_TYPE === M.FIR.firEventType.UNKNOWN, 'at the summit of Kilauea, but the row states no kind, so the record states none');
  assert.ok(sea.LAT_DEG === 0 && sea.FRP_MW === 0 && sea.EVENT_TYPE === M.FIR.firEventType.OFFSHORE_MARITIME, 'the equator is a place, and no power is a value');

  { // #2535: servicing, with its events.
    const mev = read('SVC', 'mev1'), docks = read('OOE', 'mev1Docks'), leaves = read('OOE', 'mev1Leaves');
    assert.deepEqual([mev.START_EPOCH, mev.END_EPOCH, mev.SERVICER_OBJECT_ID, mev.CLIENT_OBJECT_ID], [docks.EVENT_TIME, leaves.EVENT_TIME, `norad/${docks.SAT_NO}`, docks.SECONDARY_OBJECT_ID], 'the operation spans its two events');
    near(years(mev.START_EPOCH, mev.END_EPOCH), mev.EXPECTED_LIFE_EXTENSION_YR, 0.05, 'years docked');
    const store = read('SVC', 'warehouse');
    assert.ok(years(store.START_EPOCH, store.END_EPOCH) * 12 > 5.9 && store.HOST_STATION_ID === store.CLIENT_OBJECT_ID && store.CREW_ACCESSIBLE);
    assert.ok(read('SVC', 'katalyst').PROPELLANT_MASS_TRANSFERRED_KG === 0 && Number.isNaN(read('SVC', 'mrv').PROPELLANT_MASS_TRANSFERRED_KG), 'nothing transferred yet is not the same as not stated');
  }
  { // #3555: a passageway between two habitats, and a lander through the night.
    const link = read('DCK', 'thunderbirdLink').SURFACE_MATING, area = (Math.PI / 4) * link.CLEAR_DIAMETER_M ** 2;
    assert.ok(link.STRUCTURAL_LOAD_CAPACITY_N > link.INTERNAL_PRESSURE_KPA * 1e3 * area, 'it holds the force of its own pressure on its end');
    near(link.VERTICAL_OFFSET_TOL_M, link.DEPLOYED_LENGTH_M * Math.sin(link.MAX_SLOPE_DEG * rad), 0.02, 'slope and difference in height');
    assert.ok(link.STOWED_VOLUME_M3 < link.DEPLOYED_LENGTH_M * area, 'it is smaller when stowed');
    assert.ok(read('DCK', 'umbilical').SURFACE_MATING.INTERNAL_PRESSURE_KPA === 0 && Number.isNaN(read('DCK', 'hollow').SURFACE_MATING.INTERNAL_PRESSURE_KPA), 'vacuum is not the same as not stated');
    const bus = read('BUS', 'lid1'), load = read('PLD', 'lid1');
    near(load.LUNAR_NIGHT_SURVIVAL_HR, (29.530589 / 2) * 24, 1e-4, 'half a synodic month');
    assert.ok(bus.BATTERY_CAPACITY > bus.NIGHT_KEEP_ALIVE_POWER_W * bus.LUNAR_NIGHT_SURVIVAL_HR, 'the battery lasts the night');
    assert.equal(M.BUS.busThermalSurvivalArch[bus.THERMAL_SURVIVAL_ARCH], M.PLD.pldThermalSurvivalArch[load.THERMAL_SURVIVAL_ARCH], '$BUS and $PLD number the architectures alike');
  }
  { // #3544: the sounding obeys the air, and its strongest wind is the one that stopped the launch.
    const wth = read('WTH', 'cayenne'), { LEVELS: levels, SITE_ID } = wth.UPPER_AIR_SOUNDING, launch = read('LDM', 'va272');
    for (const [i, b] of levels.entries()) {
      within(b.WIND_U_MS, -b.WIND_SPEED_MS * Math.sin(b.WIND_DIR_DEG * rad), 2e-3, `level ${i}: wind toward the east`);
      within(b.WIND_V_MS, -b.WIND_SPEED_MS * Math.cos(b.WIND_DIR_DEG * rad), 2e-3, `level ${i}: wind toward the north`);
      if (i === 0) { assert.ok(Number.isNaN(b.WIND_SHEAR_S_INV)); continue; }
      const a = levels[i - 1], dz = b.GEOPOTENTIAL_HEIGHT_M - a.GEOPOTENTIAL_HEIGHT_M, dt = dz / 5; // rises 5 m/s
      near(a.PRESSURE_HPA * Math.exp((-9.80665 * dz) / (287.053 * (a.TEMPERATURE_K + b.TEMPERATURE_K) / 2)), b.PRESSURE_HPA, 0.005, `level ${i}: hypsometric pressure`);
      near(b.WIND_SHEAR_S_INV, Math.hypot(b.WIND_U_MS - a.WIND_U_MS, b.WIND_V_MS - a.WIND_V_MS) / dz, 2e-3, `level ${i}: shear`);
      within(b.DRIFT_LAT_DEG - a.DRIFT_LAT_DEG, ((a.WIND_V_MS + b.WIND_V_MS) / 2) * dt / 111195, 2e-4, `level ${i}: drift north`);
      within(b.DRIFT_LON_DEG - a.DRIFT_LON_DEG, ((a.WIND_U_MS + b.WIND_U_MS) / 2) * dt / (111195 * Math.cos(b.DRIFT_LAT_DEG * rad)), 2e-4, `level ${i}: drift east`);
    }
    const [wind] = launch.WEATHER_CONSTRAINTS.filter((c) => c.CONSTRAINT_ID === launch.SCRUB_WEATHER_CONSTRAINT_ID);
    const strongest = Math.max(...levels.filter((l) => l.GEOPOTENTIAL_HEIGHT_M >= wind.ALT_MIN_M && l.GEOPOTENTIAL_HEIGHT_M <= wind.ALT_MAX_M).map((l) => l.WIND_SPEED_MS));
    assert.ok(wind.SOURCE_SOUNDING_ID === wth.ID && SITE_ID === launch.SITE.ID && wind.RESULT === M.LDM.LaunchWeatherResult.NO_GO);
    near(wind.EVALUATED_VALUE, strongest, 1e-6, 'the strongest wind between the two heights');
    near(wind.EVALUATED_VALUE, 112 / 3.6, 1e-3, '112 km/h');
    assert.ok(!wind.THRESHOLD_PUBLISHED && Number.isNaN(wind.THRESHOLD_VALUE), 'a no-go without a published limit states no limit');
    assert.equal((Date.parse(launch.NET) - Date.parse(launch.PREVIOUS_NET)) / 36e5, 24, 'one day later');
    const [pad] = read('LDM', 'crewDragon').WEATHER_CONSTRAINTS;
    near(pad.THRESHOLD_VALUE, 30 * 0.44704, 1e-9, '30 mph');
    near(pad.ALT_MAX_M, 162 * 0.3048, 1e-3, '162 feet');
    assert.ok(pad.THRESHOLD_PUBLISHED && pad.EVALUATED_VALUE < pad.THRESHOLD_VALUE && pad.RESULT === M.LDM.LaunchWeatherResult.GO);
  }
  { // #3375: the plume rises out of the Earth's shadow.
    const lam = read('LAM', 'twilight'), states = lam.PLUME_OPTICAL_STATES, t0 = Date.parse(lam.LAUNCH_EPOCH);
    const share = (i, offset = 0) => sunlit(states[i].ALTITUDE_KM, sunHeight(t0 + (offset + states[i].T_PLUS_S) * 1e3, lam.LATITUDE_DEG[i], lam.LONGITUDE_DEG[i]));
    for (const [i, s] of states.entries()) {
      assert.deepEqual([s.T_PLUS_S, s.ALTITUDE_KM * 1e3], [lam.TIME_FROM_LAUNCH_S[i], lam.ALTITUDE_M[i]], 'the states follow the trajectory');
      within(s.SOLAR_ILLUMINATION_FRAC, share(i), 0.05, `sunlight at T+${s.T_PLUS_S} s`);
      assert.equal(s.IN_EARTH_PENUMBRA, s.SOLAR_ILLUMINATION_FRAC > 0 && s.SOLAR_ILLUMINATION_FRAC < 1);
      assert.equal(s.SCATTERED_RADIANCE_W_SR > 0, s.SOLAR_ILLUMINATION_FRAC > 0, 'what is not lit scatters nothing');
    }
    const seen = (lat, lon) => states.map((s, i) => { const at = look(lat, lon, lam.LATITUDE_DEG[i], lam.LONGITUDE_DEG[i], s.ALTITUDE_KM); return { ...at, size: (2 * Math.atan(s.EXPANSION_RADIUS_KM / at.range)) / rad }; });
    for (const c of lam.PLUME_VISIBILITY_GRID) {
      if (c.TERRAIN_OCCLUSION_FRAC === 1) {
        assert.ok(Math.max(...seen(c.LAT_DEG, c.LON_DEG).map((v) => v.elevation)) < 6 && c.PEAK_VISIBILITY_SCORE === 0 && c.VISIBLE_START_EPOCH === null, 'behind a mountain nothing is seen, and there is no time of it');
        continue;
      }
      within(c.APPARENT_ANGULAR_SIZE_DEG, Math.max(...seen(c.LAT_DEG, c.LON_DEG).map((v) => v.size)), 0.02, 'largest angular size');
      assert.ok(t0 + c.T0_OFFSET_S * 1e3 <= Date.parse(c.VISIBLE_START_EPOCH) && c.VISIBLE_START_EPOCH < c.VISIBLE_END_EPOCH && c.SUSTAINED_QUALITY_SCORE <= c.PEAK_VISIBILITY_SCORE);
    }
    const [, now, , later] = lam.PLUME_VISIBILITY_GRID;
    assert.ok(states.every((_, i) => share(i, later.T0_OFFSET_S) === 0) && later.PEAK_VISIBILITY_SCORE < now.PEAK_VISIBILITY_SCORE && later.TWILIGHT_SKY_MAG > now.TWILIGHT_SKY_MAG, 'an hour later the whole ascent is in the shadow, under a darker sky');
    for (const [i, place] of lam.VIEWING_RECOMMENDATIONS.entries()) {
      const best = seen(place.LAT_DEG, place.LON_DEG).at(-1), cell = lam.PLUME_VISIBILITY_GRID[i];
      within(place.AZIMUTH_DEG, best.azimuth, 0.02, `${place.PLACE_NAME}: azimuth`);
      within(place.ELEVATION_DEG, best.elevation, 0.02, `${place.PLACE_NAME}: elevation`);
      assert.deepEqual([place.LAT_DEG, place.LON_DEG, place.PEAK_SCORE, place.SUSTAINED_SCORE], [cell.LAT_DEG, cell.LON_DEG, cell.PEAK_VISIBILITY_SCORE, cell.SUSTAINED_QUALITY_SCORE], `${place.PLACE_NAME}: the scores of its cell`);
    }
    assert.ok(lam.VIEWING_RECOMMENDATIONS[0].PEAK_SCORE > lam.VIEWING_RECOMMENDATIONS[1].PEAK_SCORE, 'the best place comes first');
    const map = read('CVG', 'twilight');
    assert.ok(map.PLUME_VISIBILITY_REF_ID === lam.MESSAGE_ID && map.TERRAIN_OCCLUDED && map.WINDOW_START * 1e3 === t0);
    lam.PLUME_VISIBILITY_GRID.slice(0, 3).forEach((c, i) => {
      assert.deepEqual([map.CELL_LATITUDE_DEG[i], map.CELL_LONGITUDE_DEG[i]], [c.LAT_DEG, c.LON_DEG]);
      assert.equal(map.ACCESS_TOTAL_S[i], c.VISIBLE_START_EPOCH ? (Date.parse(c.VISIBLE_END_EPOCH) - Date.parse(c.VISIBLE_START_EPOCH)) / 1e3 : 0, 'seconds in the map and in the grid');
    });
  }
  { // #2828: two assessments that disagree, and the modules' history.
    const mosif = read('OOE', 'mosif'), [first, last] = mosif.ASSESSMENTS, { COMPOSITE_MODULES: modules, ATTACHMENT_HISTORY: history } = read('BUS', 'bepiColombo');
    assert.ok(first.SUPERSEDED && !last.SUPERSEDED && first.OUTCOME !== last.OUTCOME && first.ASSESSMENT_EPOCH < last.ASSESSMENT_EPOCH, 'the first assessment stays beside the one that replaces it');
    assert.ok(mosif.CONFIRMATION_OUTCOME === last.OUTCOME && mosif.EVENT_TIME === null && Date.parse(mosif.PLANNED_EPOCH) < Date.parse(first.ASSESSMENT_EPOCH), 'a separation that nothing confirms has a planned time and no time');
    assert.equal(modules.filter((m) => m.PARENT_MODULE_ID === null).length, 1, 'one module is the root');
    for (const [child, event] of [['mpo', 'mtm'], ['mio', 'mio'], ['mosif', 'mosif']].map(([c, e]) => [modules.find((m) => m.MODULE_ID === `bepicolombo/${c}`), read('OOE', e)])) {
      const spans = history.filter((h) => h.CHILD_MODULE_ID === child.MODULE_ID);
      assert.ok(event.SECONDARY_OBJECT_ID === child.MODULE_ID && spans.every((h) => h.PARENT_MODULE_ID === child.PARENT_MODULE_ID));
      assert.deepEqual([spans[0].VALID_TO, spans[1].VALID_FROM, spans[1].VALID_TO], [event.EVENT_TIME ?? event.PLANNED_EPOCH, spans[0].VALID_TO, null], `${child.MODULE_NAME}: joined until the event`);
      assert.equal(spans[1].STATE, event.CONFIRMATION_OUTCOME === Outcome.CONFIRMED ? Joined.SEPARATED : Joined.SEPARATION_COMMANDED_UNCONFIRMED);
    }
  }
  { // #1977: the pictures, the configuration in them, and an object let go and taken back twice.
    const angular = { [WV3]: 31 / 617, [WV2]: 46 / 770 }; // cm of ground in a pixel, by km up
    for (const name of ['may2024', 'november23', 'november30']) {
      const p = read('ANI', name);
      near(p.TARGET_GSD_CM, angular[p.IMAGER_OBJECT_ID] * p.IMAGER_TARGET_RANGE_KM, 0.02, `${name}: the size of a pixel goes with the range`);
      for (const c of p.CALLOUTS) assert.ok(Number.isNaN(c.MEASURED_VALUE) ? c.UNITS === null : c.UNITS === 'm' && c.UNCERTAINTY * 100 >= p.TARGET_GSD_CM, `${c.LABEL}: no finer than a pixel`);
    }
    const [seen] = read('OPP', 'plane').OBSERVED_CONFIGS, shown = read('ANI', 'november23');
    assert.ok(seen.ANI_REF_ID === shown.ID && seen.OBS_EPOCH === shown.OBS_TIME && seen.SOURCE_CITATION === shown.SOURCE_CITATION);
    for (const [part, label] of [[0, 'bay length'], [1, 'solar array']]) near(seen.ELEMENTS[part].DIMENSION_M, shown.CALLOUTS.find((c) => c.LABEL === label).MEASURED_VALUE, 1e-6, `${label} in both records`);
    assert.deepEqual(read('OPP', 'before').OBSERVED_CONFIGS[0].DOCKED_OBJECT_IDS, ['UNKNOWN'], 'docked, and nobody identified it');
    const sequence = ['release1', 'recapture1', 'release2', 'recapture2'].map((n) => read('OOE', n));
    sequence.forEach((e, i) => assert.ok(e.CATEGORY === (i % 2 ? Event.RECAPTURE : Event.RELEASE) && (i === 0 || sequence[i - 1].EVENT_TIME < e.EVENT_TIME) && (e.ATTACHMENT_MODE === Attached.FREE) === (i % 2 === 0), 'let go, then taken back'));
    for (const [name, event] of [['takesBack', 'recapture1'], ['letsGo', 'release2']]) {
      const e = read('IHE', name), scores = e.HYPOTHESES.map((h) => h.POSTERIOR_PROBABILITY), at = Date.parse(`${read('OOE', event).EVENT_TIME}-01`) / 1e3;
      assert.ok(at >= e.WINDOW_START_EPOCH_S && at < e.WINDOW_END_EPOCH_S && e.SUBSATELLITE_ID === read('OOE', event).SECONDARY_OBJECT_ID, `${name}: in the month of the event`);
      assert.ok(scores.reduce((a, b) => a + b, 0) === 1 && e.LEADING_HYPOTHESIS === e.HYPOTHESES[scores.indexOf(Math.max(...scores))].HYPOTHESIS_CLASS);
    }
  }
  { // #2578: the attitude turns the spin axis onto the body's Z axis; a white sphere fades by Lambert's law.
    const c = read('SOI', 'spinner').CHARACTERIZATION, [x, y, z, w] = c.ATTITUDE_QUAT, P = c.ATTITUDE_COV;
    const axis = [Math.cos(c.SPIN_AXIS_DEC_DEG * rad) * Math.cos(c.SPIN_AXIS_RA_DEG * rad), Math.cos(c.SPIN_AXIS_DEC_DEG * rad) * Math.sin(c.SPIN_AXIS_RA_DEG * rad), Math.sin(c.SPIN_AXIS_DEC_DEG * rad)];
    const matrix = [[x * x - y * y - z * z + w * w, 2 * (x * y + z * w), 2 * (x * z - y * w)], [2 * (x * y - z * w), -x * x + y * y - z * z + w * w, 2 * (y * z + x * w)], [2 * (x * z + y * w), 2 * (y * z - x * w), -x * x - y * y + z * z + w * w]];
    within(Math.hypot(x, y, z, w), 1, 1e-12, 'a unit quaternion');
    matrix.forEach((row, i) => within(row.reduce((s, v, j) => s + v * axis[j], 0), [0, 0, 1][i], 1e-12, 'GCRF to body, scalar last'));
    assert.ok(P.length === 9 && [[1, 3], [2, 6], [5, 7]].every(([a, b]) => P[a] === P[b]) && P[0] * P[4] > P[1] ** 2, 'a covariance');
    const shares = c.MATERIALS.map((m) => m.AREA_FRACTION);
    assert.ok(shares.reduce((a, b) => a + b, 0) <= 1 && shares.every((s, i) => i === 0 || s <= shares[i - 1]));
    const ball = read('SOI', 'sphere').CHARACTERIZATION, seen = ball.VISIBILITY_SIGNATURES;
    assert.ok(ball.EST_LENGTH_M === ball.EST_WIDTH_M && ball.EST_WIDTH_M === ball.EST_HEIGHT_M);
    near(seen[2].PREDICTED_VMAG - seen[0].PREDICTED_VMAG, 2.5 * Math.log10(Math.PI), 1e-3, 'half lit is fainter by a factor of pi');
    assert.deepEqual(seen.map((s) => s.DETECTABLE), seen.map((s) => s.PREDICTED_VMAG <= LIMIT));
    assert.ok(seen.some((s) => s.DETECTABLE) && seen.some((s) => !s.DETECTABLE));
    assert.ok(read('SOI', 'tumbler').CHARACTERIZATION.TUMBLING && read('SOI', 'tumbler').CHARACTERIZATION.ATTITUDE_QUAT.length === 0);
  }
  for (const name of ['cht7', 'zephyr']) { // #2231
    const a = read('ACR', name);
    assert.ok(a.IS_NEAR_SPACE_HAPS && a.SERVICE_CEILING_M >= 20000 && a.ENDURANCE_HOURS > 24 && a.POWER_SOURCE === M.ACR.acrPowerSource.SOLAR_BATTERY && a.MISSION_ROLES.includes(12), `${name}: flies through the night on batteries that the Sun fills`);
  }
  assert.equal(read('ACR', 'cht7').OPERATIONAL_STATUS, M.ACR.acrOperationalStatus.UNKNOWN, 'its status is not public');
  near(read('ACR', 'zephyr').ENDURANCE_HOURS, 1554.4333, 1e-6, '64 days, 18 hours and 26 minutes');
  { // #1971: the numbers of the signal fit each other.
    const rfo = read('RFO', 'cosmos2518'), s = rfo.SIGNAL_STRUCTURE, [k, n] = s.FEC_RATE.split('/').map(Number), array = read('OOA', 'cosmos2518');
    assert.equal(s.INTERLEAVER_ROWS * s.INTERLEAVER_COLS, s.INTERLEAVER_SIZE);
    assert.equal(s.SCRAMBLER_PERIOD_BITS, 2 ** s.SCRAMBLER_STAGES - 1, 'a register of 13 stages at its longest period');
    near((s.SERVICE_CYCLE_S * s.SYMBOL_RATE_BAUD * k) / n / (8 * s.RECORD_SIZE_BYTES), 16, 1e-12, 'records in a service cycle');
    assert.ok(s.SYMBOL_RATE_BAUD === rfo.BAUD_RATE && s.COUNTER_BITS < s.SERVICE_FIELD_BITS && s.SCRAMBLER_TAPS === null && s.FEC_GENERATORS === null, 'taps and generators were not published, so none are stated');
    assert.ok(array.ID_ON_ORBIT === rfo.ORIG_OBJECT_ID && array.ARRAY_FUNCTION === M.OOA.ooaArrayFunction.COMMS);
    const roles = read('PLD', 'cosmos2518').MISSION_ROLE_ASSIGNMENTS;
    assert.deepEqual(roles.map((r) => [r.IS_PRIMARY, r.BASIS === M.PLD.pldRoleBasis.OFFICIAL]), [[true, true], [false, false], [false, false]], 'one main role, and the reported ones are not official');
    const taps = read('RFO', 'ccsds').SIGNAL_STRUCTURE, stages = taps.SCRAMBLER_STAGES, powers = taps.SCRAMBLER_TAPS.split(',').map(Number).filter((p) => p < stages);
    const bits = Array(stages).fill(1); // x^8 + x^7 + x^5 + x^3 + 1, started with ones
    while (bits.length < 2 * taps.SCRAMBLER_PERIOD_BITS) bits.push(powers.reduce((v, p) => v ^ bits[bits.length - stages + p], 0));
    assert.deepEqual([0, 1, 2, 3, 4].map((i) => parseInt(bits.slice(8 * i, 8 * i + 8).join(''), 2)), [0xff, 0x48, 0x0e, 0xc0, 0x9a], 'the taps as written give the CCSDS sequence');
    const repeats = (p) => bits.slice(0, taps.SCRAMBLER_PERIOD_BITS).every((b, i) => b === bits[i + p]);
    assert.ok(repeats(255) && ![1, 3, 5, 15, 17, 51, 85].some(repeats), 'and its period');
  }
  { // $REC: every record comes back from its own bytes.
    const { RECORDS } = read('REC', 'all'), sent = Object.entries(CASES).filter(([code]) => code !== 'REC').flatMap(([code, records]) => Object.values(records).map((record) => [code, record]));
    assert.equal(RECORDS.length, sent.length);
    sent.forEach(([code, record], i) => {
      assert.equal(RECORDS[i].standard, code);
      assert.deepEqual(plain(decode(code, RECORDS[i].EXTENDED_VALUE)), plain(record), `$REC carries $${code}`);
    });
    const wide = Object.fromEntries(RECORDS.filter((r) => r.EXTENDED_TYPE !== 0).map((r) => [r.standard, r.EXTENDED_TYPE]));
    assert.deepEqual(wide, { FIR: 360, SVC: 361, DCK: 318, IHE: 321 }, 'the standards beyond the 255 of the union');
  }
};

// ---- FlatSQL: the new fields are columns.
const sql = async (ingest) => {
  const fires = await ingest('FIR'), services = await ingest('SVC'), events = await ingest('OOE'), intents = await ingest('IHE');
  const id = (code, ...names) => names.map((n) => [CASES[code][n].ID ?? CASES[code][n].EVALUATION_ID]);
  assert.deepEqual(await fires('SELECT ID FROM FIR WHERE FRP_MW > 5 ORDER BY FRP_MW DESC'), id('FIR', 'kilauea', 'arabia'));
  assert.deepEqual(await fires(`SELECT ID FROM FIR WHERE CONFIDENCE_CLASS = ${M.FIR.firConfidenceClass.LOW} AND SATELLITE = 'NOAA-20'`), id('FIR', 'kilauea'));
  assert.deepEqual(await fires('SELECT ID FROM FIR WHERE CONFIDENCE_PCT >= 50'), id('FIR', 'arabia'));
  assert.deepEqual(await services(`SELECT ID FROM SVC WHERE OPERATION_TYPE = ${M.SVC.svcOperationType.BERTHED_LOGISTICS} AND PRESSURIZED_VOLUME_M3 >= 60`), id('SVC', 'warehouse'));
  assert.deepEqual(await services(`SELECT ID FROM SVC WHERE OPERATION_TYPE = ${M.SVC.svcOperationType.REFUEL} AND TRANSFER_STATUS = ${M.SVC.svcTransferStatus.IN_PROGRESS}`), id('SVC', 'refuel'));
  assert.deepEqual(await events(`SELECT ID FROM OOE WHERE CATEGORY = ${Event.SEPARATION} AND CONFIRMATION_OUTCOME = ${Outcome.CONTRADICTED}`), id('OOE', 'mosif'), 'the separation in doubt');
  assert.deepEqual(await events(`SELECT ID FROM OOE WHERE CATEGORY = ${Event.RECAPTURE} ORDER BY EVENT_TIME`), id('OOE', 'recapture1', 'recapture2'));
  assert.deepEqual(await intents(`SELECT EVALUATION_ID FROM IHE WHERE CUSTODY_STATE = ${Custody.RECAPTURED}`), id('IHE', 'takesBack'), 'a column after vectors');
};

await checkWave(wave, { release: '1.390.0', prior: '1.389.0', cases: CASES, required: REQUIRED, control: { code: 'FIR', name: 'kilauea', field: 'FRP_MW' }, together, sql });
