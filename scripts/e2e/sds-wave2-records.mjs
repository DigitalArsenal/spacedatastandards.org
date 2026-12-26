#!/usr/bin/env node
// One E2E for the append-only extensions of 1.389.0 on 26 standards (stack #4216, #4219, #4210, #4169, #3520, #3492,
// #3478, #3476, #3473, #3426, #3379, #3337, #3310, #3169, #3064, #2961, #2955, #2910, #2790).
//
//   a. IDL against v1.388.0, all standards: no table field, enum member, union arm or struct is removed, moved or
//      retyped, and nothing is added that ADDED does not list;
//   b. records of real cases that together set every new field, and generated records that together carry every
//      member of every new or longer enum, go JS -> C++ -> Go -> JS through the generated bindings and encode to
//      the same bytes again; a copy that drops one field is caught, in C++ and in Go;
//   c. a record without the new fields, or with the new tables empty, reads their IDL defaults in every language;
//   d. JSON keys are the IDL names, and JSON -> binary gives the same record (flatc's own JSON prints 12 decimals);
//   e. the v1.388.0 bindings read the new bytes with every old field unchanged, and the new bindings read theirs;
//   f. the published JSON schemas carry every new field and member; FlatSQL selects candidates by ARCHIVE_STATUS.
//   The figures of a case must also agree with each other by the physics that joins them (section "together").
//
// TIC 429286485 is as the TESS Input Catalog v8.2 and QLP sector 9 state it; NGC 4993 is from Abbott et al. 2017
// (Nature 551, 85); the soundings are the US Standard Atmosphere 1976. The other figures are rounded public ones or
// made up for the test. None is a reference.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import * as flatbuffers from 'flatbuffers';
import { FlatcRunner } from 'flatc-wasm';
import { FlatSQL } from 'flatsql';
import { binarySchema, frame, query, result } from '../flatsql-binary.mjs';
import { loadSchemaInput } from '../schemaGraph.mjs';
import { allArms, closure, completeWithDefaults, cppCopySource, goCopySource, kindOf, parseIdl, populate } from './lib/idl-wire.mjs';

const started = Date.now();
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = 'v1.388.0';
const RUNTIME = 'v25.12.19+incompatible';

// ---- What 1.389.0 adds: table or enum -> the declarations after the last released one, in order.
const doubles = (...names) => names.map((n) => `${n}:double=nan`);
const floats = (...names) => names.map((n) => `${n}:float=nan`);
const strings = (...names) => names.map((n) => `${n}:string`);
const members = (first, ...names) => names.map((n, i) => `${n}=${first + i}`);
const ILLUMINATOR = ['WAVELENGTH_BAND:string', ...doubles('CENTER_WAVELENGTH_NM', 'RADIANT_INTENSITY_W_SR', 'LUMINOUS_FLUX_LM', 'BEAM_HALF_ANGLE_DEG', 'BORESIGHT_OFFSET_AZ_DEG', 'BORESIGHT_OFFSET_EL_DEG', 'PEAK_POWER_W', 'AVG_POWER_W'), 'DUTY_CYCLE:float=nan', 'HYPOTHESIZED:bool=false'];
const ADDED = {
  STR: { STR: doubles('RADIUS_RSUN', 'MASS_MSUN', 'CONTAMINATION_RATIO') },
  LCV: { LCVSeries: ['RELATIVE_FLUX:[double]', 'RELATIVE_FLUX_UNC:[double]'] },
  EXO: {
    EXO: doubles('TRANSIT_DEPTH_PPM', 'TRANSIT_DURATION_HR', 'INGRESS_DURATION_HR', 'IMPACT_PARAMETER', 'TRANSIT_SNR', 'EPOCH_BJD_TDB', 'STELLAR_RADIUS_RSUN', 'STELLAR_MASS_MSUN', 'STELLAR_TEFF_K', 'STELLAR_DENSITY_KG_M3', 'CONTAMINATION_RATIO', 'FALSE_POSITIVE_SCORE', 'ODD_EVEN_SIGMA', 'SECONDARY_ECLIPSE_SNR'),
    exoDisposition: members(5, 'FALSE_POSITIVE'),
  },
  SSY: {
    SSY: [...doubles('REDSHIFT_HELIO', 'REDSHIFT_CMB', 'REDSHIFT_SIGMA'), 'REDSHIFT_TYPE:ssyRedshiftType=UNKNOWN', ...doubles('COMOVING_DISTANCE_MPC', 'LUMINOSITY_DISTANCE_MPC', 'LIGHT_TRAVEL_TIME_GYR'), 'LOOKBACK_EPOCH:string', ...doubles('PECULIAR_VELOCITY_KM_S'), 'COSMOLOGY:ssyCosmology'],
    ssyDistanceTechnique: members(16, 'REDSHIFT_HUBBLE_FLOW', 'COSMICFLOWS_RECONSTRUCTION', 'FUNDAMENTAL_PLANE', 'SN_IA'),
    ssyRedshiftType: members(0, 'UNKNOWN', 'SPECTROSCOPIC', 'PHOTOMETRIC', 'ESTIMATED'),
    ssyCosmology: ['NAME:string', ...doubles('H0_KM_S_MPC', 'OMEGA_M', 'OMEGA_LAMBDA', 'OMEGA_K', 'OMEGA_R')],
  },
  LKS: {
    LKS: ['SERVICE_CLASS:linkServiceClass=UNSPECIFIED', 'OFFLOAD_SOURCE_NORAD_ID:uint32', 'RELAY_HOP_COUNT:uint8', ...doubles('ALLOCATED_CAPACITY_BPS', 'SPARE_CAPACITY_BPS'), 'PREEMPTION_PRIORITY:uint8',
      ...doubles('WPT_BEAM_POWER_W', 'WPT_RECOVERED_DC_W'), 'WPT_RETRODIRECTIVE_LOCKED:bool=false', ...strings('ENTITY_ID1', 'ENTITY_ID2'),
      ...floats('OPTICAL_WAVELENGTH_NM'), ...doubles('PHOTON_RATE_CPS'), ...floats('QBER'), ...doubles('SECRET_KEY_RATE_BPS'), ...floats('OPTICAL_APERTURE_M')],
    linkCategory: members(6, 'WPT_ENERGY_TRANSFER', 'AIR_TO_AIR_MESH', 'AIR_TO_GROUND_C2', 'AIR_TO_GROUND', 'AIR_TO_SPACE'),
    linkSignalContent: members(4, 'QUANTUM_SINGLE_PHOTON', 'QUANTUM_ENTANGLEMENT', 'QUANTUM_ENTANGLEMENT_SWAP'),
    linkServiceClass: members(0, 'UNSPECIFIED', 'BROADBAND', 'DIRECT_TO_CELL', 'MIXED_OFFLOAD', 'IOT_NTN', 'BACKHAUL_RELAY', 'TELEMETRY_CONTROL'),
  },
  COM: {
    COM: ['SERVICE_ROLES:[ComServiceRole]', 'OPTICAL_ISL_RELAY_ELIGIBLE:bool=false', ...doubles('GATEWAY_BACKHAUL_CAPACITY_BPS'), 'CELLULAR_CORE_GATEWAY_ID:string', 'WORKLOAD_MIGRATION_HOPS:[WorkloadMigrationHop]', 'AUTONOMOUS_TASKING_LINKS:[AutonomousTaskingProvenance]',
      'MESH_PEER_LINKS:[MeshPeerLink]', ...strings('MESH_PARTITION_ID', 'OPERATOR_C2_ID'), 'USER_TERMINAL_CLASS:ComUserTerminalClass=UNSPECIFIED'],
    BandType: members(13, 'OPTICAL_FSO', 'OPTICAL_QUANTUM'),
    DataLinkType: members(15, 'MANET_MESH'),
    ComServiceRole: members(0, 'UNSPECIFIED', 'BROADBAND_ACCESS', 'DIRECT_TO_CELL', 'OPTICAL_ISL_RELAY', 'GATEWAY_BACKHAUL', 'HYBRID_D2C_BROADBAND'),
    ComUserTerminalClass: members(0, 'UNSPECIFIED', 'DEDICATED_SATCOM', 'UNMODIFIED_CELLULAR', 'UNMODIFIED_WIFI', 'IOT_SENSOR', 'UAS_ROBOTICS', 'MARITIME_AERO'),
    WorkloadMigrationHop: [...strings('SOURCE_ENTITY_ID', 'TARGET_ENTITY_ID', 'EPOCH', 'WORKLOAD_ID'), 'BYTES_TRANSFERRED:uint64', 'GROUND_FREE_ISL:bool=true'],
    AutonomousTaskingProvenance: [...strings('TRIGGER_EVENT_ID', 'ORIGIN_ENTITY_ID', 'TASKED_ENTITY_ID', 'ALGORITHM_ID', 'EPOCH'), ...floats('CONFIDENCE')],
    MeshPeerLink: ['PEER_ENTITY_ID:string', 'HOP_COUNT:uint8', ...floats('LINK_QUALITY_DB'), ...doubles('DATA_RATE_BPS'), ...floats('ROUTE_METRIC'), ...doubles('FREQUENCY_HZ'), 'FAILOVER_ACTIVE:bool=false', 'PROTOCOL_NAME:string'],
  },
  GNO: {
    GNO: ['LEO_PNT_PROVIDER:string', 'AUGMENTED_CONSTELLATIONS:[gnssConstellation]', 'CORRECTION_TYPE:leoPntCorrectionType=NONE', 'ORBIT_REGIME:string', 'DOPPLER_RANGING_ENABLED:bool=false', ...doubles('CLOCK_EPHEMERIS_CADENCE_S')],
    gnssConstellation: members(8, 'LEO_PNT'),
    leoPntCorrectionType: members(0, 'NONE', 'PPP', 'RTK', 'SSR', 'INTEGRITY', 'DOPPLER_RANGING'),
  },
  NAV: { NAV: ['LEO_PNT_AUGMENTED:bool=false', 'PNT_SOURCE_TAGS:[string]'] },
  PLD: {
    PLD: ['COMPUTE_PAYLOAD:ComputePayload', 'PAYLOAD_ROLE:pldMissionRole=UNSPECIFIED'],
    pldMissionRole: members(0, 'UNSPECIFIED', 'COMMUNICATIONS', 'EARTH_OBSERVATION', 'NAVIGATION', 'SCIENCE', 'COMPUTE', 'WPT_MICROWAVE', 'WPT_OPTICAL', 'RELAY', 'OTHER'),
    ComputePayload: ['ACCELERATOR_MODEL:string', 'ACCELERATOR_COUNT:uint32', ...doubles('PEAK_COMPUTE_TOPS', 'SUSTAINED_COMPUTE_TOPS', 'MEMORY_GB'), 'RAD_HARDENING_TIER:string', ...doubles('PEAK_POWER_W', 'SUSTAINED_POWER_W', 'THERMAL_DISSIPATION_W', 'ACTIVE_DUTY_DURATION_S', 'COOLDOWN_DURATION_S'), 'ONBOARD_RUNTIME:string'],
  },
  BUS: { BUS: [...doubles('DEPLOYABLE_RADIATOR_AREA_M2', 'RADIATOR_DEBRIS_CROSS_SECTION_M2', 'DRAG_COEFFICIENT', 'FRONTAL_AREA_M2'), 'AO_RESISTANT_COATING:string'] },
  THM: { THM: doubles('DEPLOYABLE_RADIATOR_AREA_M2', 'PEAK_REJECTION_TEMP_K', 'ACTIVE_DUTY_CYCLE_S', 'COOLDOWN_CYCLE_S') },
  ATM: { ATM: ['TRACE_GASES:[string]', 'RETRIEVAL_PRODUCT_ID:string'] },
  ENV: {
    ENV: ['TRACE_GAS_RETRIEVALS:[TraceGasRetrieval]', 'POINT_SOURCE_EMISSIONS:[PointSourceEmission]'],
    TraceGasSpecies: members(0, 'UNKNOWN', 'NO2', 'O3', 'HCHO', 'SO2', 'CH4', 'CO', 'CO2', 'NH3'),
    TraceGasRetrieval: ['SPECIES:TraceGasSpecies=UNKNOWN', ...doubles('TROPOSPHERIC_VCD_MOLEC_CM2', 'VCD_UNCERTAINTY_MOLEC_CM2'), ...floats('CLOUD_FRACTION'), 'QUALITY_FLAG:uint8=255', ...floats('SOLAR_ZENITH_DEG', 'VIEWING_ZENITH_DEG'), ...doubles('PIXEL_LAT_DEG', 'PIXEL_LON_DEG'), ...floats('PIXEL_FOOTPRINT_KM2'), ...strings('INSTRUMENT_ID', 'RETRIEVAL_EPOCH', 'PRODUCT_LEVEL')],
    PointSourceEmission: ['SITE_ID:string', 'SPECIES:TraceGasSpecies=UNKNOWN', ...doubles('EMISSION_RATE_KG_HR', 'EMISSION_UNCERTAINTY_KG_HR', 'BASELINE_RATE_KG_HR'), ...strings('WINDOW_START_EPOCH', 'WINDOW_END_EPOCH'), ...floats('WIND_SPEED_MS', 'WIND_DIR_DEG'), ...strings('WIND_SOURCE', 'INSTRUMENT_ID', 'INVERSION_METHOD')],
  },
  RFB: {
    RFB: ['WPT_BEAM:MicrowaveWptBeam', 'TUNABLE_PASSBAND:TunablePassband', 'SPECTRUM_REGIME:rfSpectrumRegime=UNSPECIFIED', ...floats('MAX_CHANNEL_BANDWIDTH_MHZ', 'SPOT_BEAM_FOOTPRINT_AREA_KM2'), 'UNMODIFIED_DEVICE_PROTOCOL:string'],
    rfSpectrumRegime: members(0, 'UNSPECIFIED', 'LICENSED_MSS', 'LICENSED_FSS', 'SCS_CELLULAR', 'UNLICENSED_SHARED', 'GOVERNMENT_PUBLIC'),
    MicrowaveWptBeam: [...doubles('TX_POWER_W', 'CARRIER_FREQ_GHZ', 'ARRAY_APERTURE_DIAMETER_M', 'PILOT_SIGNAL_FREQ_GHZ'), 'RETRODIRECTIVE_LOCKED:bool=false', ...doubles('POINTING_ACCURACY_MRAD', 'PEAK_GROUND_FLUX_W_M2', 'AVG_GROUND_FLUX_W_M2'), ...floats('RF_TO_DC_EFFICIENCY'), ...doubles('SAFETY_ZONE_THRESHOLD_W_M2')],
    TunablePassband: [...doubles('TUNABLE_MIN_MHZ', 'TUNABLE_MAX_MHZ', 'INSTANTANEOUS_BW_MHZ'), 'LO_CENTER_FREQS_MHZ:[double]', 'POLARIZATION_CHANNELS:[string]'],
  },
  SIT: {
    SIT: ['RECTENNA_RECEIVER:RectennaReceiver', 'MOBILITY_TYPE:SiteMobilityType=FIXED', 'OFFSHORE_CONSTRAINTS:OffshoreConstraints', 'ARRAY_ELEMENT_COUNT:uint32', 'MAX_SUBARRAY_COUNT:uint16'],
    SiteMobilityType: members(0, 'FIXED', 'MOBILE_LAND', 'OFFSHORE_PLATFORM', 'AIR_LAUNCH'),
    RectennaReceiver: [...doubles('APERTURE_AREA_M2'), 'ELEMENT_COUNT:uint32', ...doubles('RECOVERED_DC_POWER_W'), ...floats('CONVERSION_EFFICIENCY'), ...doubles('OPERATING_FREQ_GHZ', 'PILOT_BEACON_FREQ_GHZ')],
    OffshoreConstraints: [...doubles('HOME_PORT_LAT_DEG', 'HOME_PORT_LON_DEG'), ...strings('VESSEL_MMSI', 'VESSEL_IMO', 'AIS_ENTITY_ID'), 'MAX_SEA_STATE:uint8', ...floats('MAX_SIG_WAVE_HEIGHT_M', 'MAX_WIND_SWELL_MS')],
  },
  LDM: {
    LDM: [...doubles('DEPLOYED_SITE_LAT_DEG', 'DEPLOYED_SITE_LON_DEG'), 'CORRIDOR_AVOIDANCE_IDS:[string]', 'VIDEO_FEEDS:[LaunchVideoFeed]'],
    LaunchVideoFeed: [...strings('PROVIDER', 'PLATFORM', 'STREAM_URL', 'EMBED_ID'), 'IS_LIVE:bool=false', 'IS_REPLAY:bool=false', ...strings('START_EPOCH', 'END_EPOCH'), 'HAS_COMMENTARY:bool=true', ...strings('CAMERA_NAME', 'VIEWPOINT', 'SITE_ID', 'CREDIT_LICENSE_TEXT')],
  },
  LNE: {
    LNE: ['COUNTDOWN_STATE:lneCountdownState=UNSPECIFIED', ...strings('SCRUB_TIME', 'SCRUB_CAUSE', 'NEW_NET_EPOCH'), 'VAM_PART_IDS:[string]'],
    lneCountdownState: members(0, 'UNSPECIFIED', 'SCHEDULED', 'COUNTDOWN', 'COUNTDOWN_HOLD', 'SCRUBBED', 'RESCHEDULED', 'LIFTOFF'),
  },
  LAM: { lamAscentEvent: ['VAM_PART_IDS:[string]'] },
  TRN: {
    TRN: ['PRODUCT_KIND:TerrainProductKind=DTM', 'MESH_ASSETS:[TRNMeshAsset]'],
    TerrainDataSource: members(8, 'SATELLITE_STEREO_OPTICAL', 'SATELLITE_MULTI_VIEW_3DSM'),
    TerrainProductKind: members(0, 'DTM', 'DEM', 'DSM', 'TRUE_ORTHO', 'MESH_3DSM', 'TILESET_3D_TILES_1_0', 'TILESET_3D_TILES_1_1', 'TILESET_3D_TILES_2_0'),
    TRNMeshAsset: ['PRODUCT_KIND:TerrainProductKind=MESH_3DSM', ...doubles('GSD_M', 'CE90_M', 'LE90_M', 'SE90_M'), 'GCP_CONSTRAINED:bool=false', ...strings('SOURCE_CONSTELLATION', 'SENSOR_ID', 'COLLECTION_START_EPOCH', 'COLLECTION_END_EPOCH', 'TILESET_URI', 'TEXTURE_FORMAT', 'LICENSE_CLASS', 'ATTRIBUTION')],
  },
  SEN: {
    SEN: ['ACTIVE_ILLUMINATOR:senActiveOpticalIlluminator', 'ALTITUDE_CONTROL_CAPABLE:bool=false', ...floats('OPERATING_ALT_MIN_KM', 'OPERATING_ALT_MAX_KM'), 'ARRAY_ELEMENTS:[ArrayElementState]', 'SUBARRAY_CONFIGS:[SubarrayConfig]', 'BEAMFORMER_STATE:BeamformerState'],
    senMountingClass: members(8, 'STRATOSPHERIC_BALLOON', 'AEROSTAT'),
    ArrayElementStatus: members(0, 'UNKNOWN', 'TRACKING', 'SLEWING', 'STOWED', 'CALIBRATING', 'FAULTED'),
    BeamformerMode: members(0, 'NONE', 'COHERENT_BEAMFORMING', 'INTERFEROMETRIC_CORRELATION', 'PULSAR_SPECTROMETER', 'WIDEBAND_SEARCH'),
    senActiveOpticalIlluminator: ILLUMINATOR,
    ArrayElementState: ['ELEMENT_ID:string', ...doubles('ENU_EAST_M', 'ENU_NORTH_M', 'ENU_UP_M'), 'SUBARRAY_ID:string', 'STATUS:ArrayElementStatus=UNKNOWN', ...doubles('AZ_DEG', 'EL_DEG')],
    SubarrayConfig: [...strings('SUBARRAY_ID', 'TARGET_ID'), 'ELEMENT_IDS:[string]', ...doubles('CENTER_FREQ_MHZ', 'BANDWIDTH_MHZ')],
    BeamformerState: ['MODE:BeamformerMode=NONE', 'ACTIVE_BEAM_COUNT:uint32', ...floats('COMPUTE_LOAD_PCT', 'POWER_LOAD_KW'), 'GPU_NODE_COUNT:uint32'],
  },
  SNR: { SNR: ['ACTIVE_ILLUMINATOR:snrActiveOpticalIlluminator'], snrActiveOpticalIlluminator: ILLUMINATOR },
  EOO: {
    EOO: ['ILLUMINATION_REGIME:eooIlluminationRegime=UNSPECIFIED', 'INSTRUMENT_FRAME:string', ...doubles('OCCULTER_MASK_RADIUS_PX'), 'OBSERVER_SPACECRAFT_ID:string'],
    eooIlluminationRegime: members(0, 'UNSPECIFIED', 'SOLAR_SUNLIT', 'EARTHSHINE', 'ACTIVE_ILLUMINATED_UMBRA', 'ACTIVE_ILLUMINATED_PENUMBRA', 'SELF_EMITTED_THERMAL'),
  },
  VAM: {
    VAM: ['MORPHOLOGY_PROVENANCE:vamMorphologyProvenance=UNSPECIFIED'],
    vamMorphologyProvenance: members(0, 'UNSPECIFIED', 'MANUFACTURER_CAD', 'VERIFIED_NEI', 'GROUND_TELESCOPE_MORPHOLOGY', 'SPECULATIVE_ESTIMATE'),
  },
  OBD: { OBD: [...strings('PARENT_OBJECT_ID', 'ESTIMATED_DETACHMENT_EPOCH'), 'SEPARATION_DV_MS:[double]', ...doubles('FITTED_CR_AM_M2_KG', 'FITTED_CR_AM_SIGMA', 'BASELINE_NO_SRP_RMS', 'FITTED_SRP_RMS')] },
  WTH: {
    WTH: ['PLATFORM_CLASS:string', 'ALTITUDE_CONTROL_MODE:SoundingControlMode=UNSPECIFIED', 'SOUNDING_PROFILE:[SoundingProfileSample]'],
    SoundingControlMode: members(0, 'UNSPECIFIED', 'ASCENDING', 'DESCENDING', 'FLOAT', 'CONTROLLED_ALTITUDE'),
    SoundingProfileSample: ['EPOCH:string', ...doubles('LAT_DEG', 'LON_DEG', 'ALT_KM', 'PRESSURE_HPA', 'TEMPERATURE_K'), ...floats('RELATIVE_HUMIDITY_PCT', 'WIND_U_MS', 'WIND_V_MS')],
  },
  OOT: {
    OOT: [...doubles('INLET_AREA_M2', 'COLLECTION_EFFICIENCY', 'OPERATING_ALTITUDE_MIN_KM', 'OPERATING_ALTITUDE_MAX_KM'), 'AMBIENT_PROPELLANT_SPECIES:string', 'PROPELLANT_HARVESTED:bool=false'],
    thrusterType: members(13, 'ELECTRIC_ABEP'),
  },
};
// The one enum that no field has as its type, before and after 1.389.0: no record can carry it.
const UNREFERENCED = new Set(['BandType']);
const CODES = Object.keys(ADDED);
const M = Object.fromEntries(await Promise.all(CODES.map(async (c) => [c, await import(`../../lib/js/${c}/main.js`)])));
const models = Object.fromEntries(CODES.map((c) => [c, parseIdl(schemaRoot, c)]));

// ---- The records. make() refuses a name the binding does not have, and rounds a float field to 32 bits.
const make = (code, table, fields = {}) => {
  const t = new M[code][`${table}T`]();
  const declared = new Map(models[code].tables.get(table).fields.map((f) => [f.name, f]));
  for (const [k, v] of Object.entries(fields)) {
    assert.ok(declared.has(k) && k in t, `${table}.${k} is a field`);
    t[k] = declared.get(k).elem === 'float' ? (Array.isArray(v) ? v.map(Math.fround) : Math.fround(v)) : v;
  }
  return t;
};
const each = (code, table, keys, rows) => rows.map((row) => make(code, table, Object.fromEntries(keys.map((k, i) => [k, row[i]]))));
const param = (VALUE, UNIT, more) => (code) => make(code, 'EXOParameter', { VALUE, UNIT, RETRIEVED_AT: '2026-12-26T22:12:04Z', ...more });

// #4216, #4219: TIC 429286485. TIME_JD, flux and uncertainty are the QLP rows of sector 9 around its transit.
const SECTOR9 = [
  [1561.0994271855923, 1.0003865957260132], [1561.1202606225943, 1.0010572671890259], [1561.1410940588241, 1.0007776021957397], [1561.161927494351, 0.9987894892692566], [1561.1827609291042, 0.9989131689071655],
  [1561.2035943631536, 0.9978109002113342], [1561.2244277964244, 0.9995653033256531], [1561.2452612289883, 0.9985947012901306], [1561.2660946607723, 0.9985631704330444], [1561.2869280918505, 0.9992431402206421],
  [1561.3077615221437, 1.0001853704452515], [1561.32859495173, 1.0007416009902954], [1561.3494283805305, 1.0004700422286987],
];
const HOST = { radius: 0.942731, mass: 1.037, teff: 5784, contamination: 0.0021631273 };

// #4210: the parameters of Planck 2018 (A&A 641, A6) as a flat model.
const planck18 = () => make('SSY', 'ssyCosmology', { NAME: 'Planck18', H0_KM_S_MPC: 67.66, OMEGA_M: 0.30966, OMEGA_LAMBDA: 0.690248, OMEGA_K: 0, OMEGA_R: 9.2e-5 });

// #3064: 43 antennas, 20 on one target, 20 on another, and 3 out of use.
const ATA_LIMIT = { min: 1000, max: 10000 };
const dish = (i) => `ant-${String(i + 1).padStart(2, '0')}`;
const dishes = Array.from({ length: 43 }, (_, i) => {
  const sub = i < 20 ? 'sub-a' : i < 40 ? 'sub-b' : null;
  const angle = i * 2.399963; // spread by the golden angle
  return make('SEN', 'ArrayElementState', { ELEMENT_ID: dish(i), ENU_EAST_M: 22 * Math.sqrt(i) * Math.cos(angle), ENU_NORTH_M: 22 * Math.sqrt(i) * Math.sin(angle), ENU_UP_M: i / 20, SUBARRAY_ID: sub,
    STATUS: M.SEN.ArrayElementStatus[sub ? 'TRACKING' : ['STOWED', 'CALIBRATING', 'FAULTED'][i - 40]], AZ_DEG: i < 20 ? 143.25 : i < 40 ? 278.5 : 0, EL_DEG: i < 20 ? 47.5 : i < 40 ? 31.25 : 90 });
});

// #3337: one node of a mesh of 71 aircraft that fly three missions under one operator.
const mission = (i) => `mission-${1 + Math.floor(i / 24)}`;
const peers = Array.from({ length: 70 }, (_, i) => make('COM', 'MeshPeerLink', { PEER_ENTITY_ID: `uas/${mission(i + 1)}/${i + 1}`, HOP_COUNT: 1 + (i % 4), LINK_QUALITY_DB: 32 - (i % 4) * 5.5, DATA_RATE_BPS: 54e6 / (1 + (i % 4)), ROUTE_METRIC: 1.25 * (1 + (i % 4)),
  FREQUENCY_HZ: i % 2 ? 5.18e9 : 2.437e9, FAILOVER_ACTIVE: i === 17, PROTOCOL_NAME: 'InstaMesh' }));

const illuminator = (code) => make(code, `${code.toLowerCase()}ActiveOpticalIlluminator`, { WAVELENGTH_BAND: 'NIR', CENTER_WAVELENGTH_NM: 850, RADIANT_INTENSITY_W_SR: 835969.8, LUMINOUS_FLUX_LM: 0, BEAM_HALF_ANGLE_DEG: 0.5, BORESIGHT_OFFSET_AZ_DEG: 0, BORESIGHT_OFFSET_EL_DEG: -0.25, PEAK_POWER_W: 200, AVG_POWER_W: 50, DUTY_CYCLE: 0.25, HYPOTHESIZED: true });
const duty = { active: 480, cooldown: 720 };
const POWER_BEAM = { txW: 720, apertureM: 0.7, ghz: 5.8, rangeKm: 450, receiverM2: 600, efficiency: 0.5 };
const lambdaM = 0.299792458 / POWER_BEAM.ghz;
// Power flux density on the axis of a uniformly lit aperture in its far field: P A / (lambda d)^2.
const onAxisFlux = (POWER_BEAM.txW * Math.PI * POWER_BEAM.apertureM ** 2 / 4) / (lambdaM * POWER_BEAM.rangeKm * 1e3) ** 2;
const recoveredW = onAxisFlux * POWER_BEAM.receiverM2 * POWER_BEAM.efficiency;

// #2790: Ariane 6 flight VA272, scrubbed on 2026-12-18 UTC. No new date was known; RESCHEDULED is an example.
const VA272 = { net: '2026-12-18T00:36:00Z', scrubbed: '2026-12-18T00:50:00Z', cause: 'Ground systems issue', newNet: '2027-01-15T00:36:00Z', site: 'site/csg-ela-4' };
const ariane = { boosters: ['p120c-1', 'p120c-2'], core: 'llpm' };
const va272 = (code) => make(code, 'LDM', { ID: 'launch/va272', MISSION_NAME: 'Metop-SG B1', AGENCY_NAME: 'Arianespace', NET: VA272.net, LAUNCH_STATUS: 'Scrubbed', STATUS_REASON: VA272.cause,
  VIDEO_FEEDS: each(code, 'LaunchVideoFeed', ['PROVIDER', 'PLATFORM', 'STREAM_URL', 'EMBED_ID', 'IS_LIVE', 'IS_REPLAY', 'START_EPOCH', 'END_EPOCH', 'HAS_COMMENTARY', 'CAMERA_NAME', 'VIEWPOINT', 'SITE_ID', 'CREDIT_LICENSE_TEXT'], [
    ['International Rocket Launches', 'YouTube', 'https://www.youtube.com/live/wjJsmijMl5c', 'wjJsmijMl5c', false, true, '2026-12-17T23:24:30Z', '2026-12-18T01:02:18Z', false, 'Pad', 'pad, wide', VA272.site, 'Footage courtesy of Arianespace; reuse with credit to the original source and the provider'],
    ['Example agency', 'Own site', 'https://example.org/live', null, true, false, '2026-12-17T23:40:00Z', null, true, null, 'control room', null, null],
  ]) });
const lne = (code, id, state, more) => make(code, 'LNE', { ID: `event/va272/${id}`, DERIVED_FROM: 'launch/va272', OUTCOME: M[code].launchOutcome.UNKNOWN, LAUNCH_VEHICLE: 'Ariane 62', COUNTDOWN_STATE: M[code].lneCountdownState[state], ...more });
const scrubbed = (code) => lne(code, 'scrub', 'SCRUBBED', { SCRUB_TIME: VA272.scrubbed, SCRUB_CAUSE: VA272.cause });

const CASES = {
  STR: { tic429286485: make('STR', 'STR', { ID: 'tic/429286485', CAT_VERSION: 'TIC v8.2', RA: 167.641144142101, DEC: -23.2025032172497, PARALLAX: 5.77816, TEFF: HOST.teff, LOGG: 4.50507, RADIUS_RSUN: HOST.radius, MASS_MSUN: HOST.mass, CONTAMINATION_RATIO: HOST.contamination }) },
  LCV: {
    sector9: make('LCV', 'LCV', { ID: 'tess/429286485/s0009', TARGET_KIND: M.LCV.lcvTargetKind.STAR, TARGET_ID: '429286485', TARGET_CATALOG: 'TIC', TIME_SYSTEM: M.LCV.timingStandard.TDB, TIME_REFERENCE: M.LCV.lcvTimeReference.SOLAR_SYSTEM_BARYCENTER,
      SERIES: [make('LCV', 'LCVSeries', { PRODUCT: 'KSPSAP', FIELD: '9', TIME_JD: SECTOR9.map(([t]) => t + 2457000), RELATIVE_FLUX: SECTOR9.map(([, f]) => f), RELATIVE_FLUX_UNC: SECTOR9.map(() => 0.0004999965894967318) })] }),
  },
  EXO: {
    candidate: make('EXO', 'EXO', { PL_NAME: 'TIC 429286485.01', HOSTNAME: 'TIC 429286485', RETRIEVED_AT: '2026-12-26T22:12:04Z', PL_ORBPER: param(16.3578, 'd')('EXO'), PL_RADE: param(4.7, 'R_earth', { ERR1: 0.3, ERR2: -0.3 })('EXO'), ARCHIVE_STATUS: M.EXO.exoDisposition.CANDIDATE,
      TRANSIT_DEPTH_PPM: 2070, TRANSIT_DURATION_HR: 3.9, INGRESS_DURATION_HR: 0.4, IMPACT_PARAMETER: 0, TRANSIT_SNR: 10.9, EPOCH_BJD_TDB: 2458561.222, STELLAR_RADIUS_RSUN: HOST.radius, STELLAR_MASS_MSUN: HOST.mass, STELLAR_TEFF_K: HOST.teff, STELLAR_DENSITY_KG_M3: 1744.9, CONTAMINATION_RATIO: HOST.contamination, FALSE_POSITIVE_SCORE: 0.08, ODD_EVEN_SIGMA: 0.6, SECONDARY_ECLIPSE_SNR: 1.1 }),
    binary: make('EXO', 'EXO', { PL_NAME: 'Example blend .01', RETRIEVED_AT: '2026-12-26T22:12:04Z', ARCHIVE_STATUS: M.EXO.exoDisposition.FALSE_POSITIVE, STATUS_REFERENCE: 'FALSE_POSITIVE: odd and even depths differ', FALSE_POSITIVE_SCORE: 0.97, ODD_EVEN_SIGMA: 14.2, SECONDARY_ECLIPSE_SNR: 22 }),
  },
  SSY: { // 3C 273 is placed by redshift alone; NGC 4993 with the peculiar velocity of its group
    quasarHost: make('SSY', 'SSY', { ID: 'ned:3c_273', NAME: '3C 273', SYSTEM_CLASS: M.SSY.ssySystemKind.GALAXY, DISTANCE_METHOD: M.SSY.ssyDistanceTechnique.REDSHIFT_HUBBLE_FLOW, PLACEMENT: make('SSY', 'SSYPlacement', { GALACTIC_L_DEG: param(289.9509, 'deg')('SSY'), GALACTIC_B_DEG: param(64.36, 'deg')('SSY') }),
      REDSHIFT_HELIO: 0.158339, REDSHIFT_CMB: 0.1596704, REDSHIFT_SIGMA: 0.000067, REDSHIFT_TYPE: M.SSY.ssyRedshiftType.SPECTROSCOPIC, COMOVING_DISTANCE_MPC: 680.557, LUMINOSITY_DISTANCE_MPC: 789.222, LIGHT_TRAVEL_TIME_GYR: 2.06136, LOOKBACK_EPOCH: '2.06 Gyr before present', COSMOLOGY: planck18() }),
    ngc4993: make('SSY', 'SSY', { ID: 'ned:ngc_4993', NAME: 'NGC 4993', SYSTEM_CLASS: M.SSY.ssySystemKind.GALAXY, DISTANCE_METHOD: M.SSY.ssyDistanceTechnique.REDSHIFT_HUBBLE_FLOW, REDSHIFT_HELIO: 0.009783, REDSHIFT_CMB: 0.0110977, REDSHIFT_SIGMA: 0.000023, REDSHIFT_TYPE: M.SSY.ssyRedshiftType.SPECTROSCOPIC,
      COMOVING_DISTANCE_MPC: 44.44, LUMINOSITY_DISTANCE_MPC: 44.887, LIGHT_TRAVEL_TIME_GYR: 0.14423, PECULIAR_VELOCITY_KM_S: 310, COSMOLOGY: planck18() }),
    zero: make('SSY', 'SSY', { ID: 'example:at_rest', REDSHIFT_HELIO: 0, PECULIAR_VELOCITY_KM_S: 0 }),
  },
  LKS: {
    offload: make('LKS', 'LKS', { ID: 'link/d2c-offload', CONSTELLATION: 'Starlink', LINK_TYPE: M.LKS.linkCategory.INTER_SATELLITE, SAT_NO1: 58705, SAT_NO2: 58130, DATA_RATE1_TO2: 100000, SERVICE_CLASS: M.LKS.linkServiceClass.MIXED_OFFLOAD, OFFLOAD_SOURCE_NORAD_ID: 58705, RELAY_HOP_COUNT: 1, ALLOCATED_CAPACITY_BPS: 2e10, SPARE_CAPACITY_BPS: 5.5e10, PREEMPTION_PRIORITY: 3 }), // #4169
    powerBeam: make('LKS', 'LKS', { ID: 'link/ohisama', LINK_TYPE: M.LKS.linkCategory.WPT_ENERGY_TRANSFER, END_POINT2_NAME: 'site/rectenna', WPT_BEAM_POWER_W: POWER_BEAM.txW, WPT_RECOVERED_DC_W: recoveredW, WPT_RETRODIRECTIVE_LOCKED: true }), // #3476
    meshHop: make('LKS', 'LKS', { ID: 'link/mesh/0-1', LINK_TYPE: M.LKS.linkCategory.AIR_TO_AIR_MESH, ENTITY_ID1: 'uas/mission-1/0', ENTITY_ID2: 'uas/mission-1/1' }), // #3337
    singlePhotons: make('LKS', 'LKS', { ID: 'link/pc-12', LINK_TYPE: M.LKS.linkCategory.AIR_TO_GROUND, SIGNAL_TYPE1_TO2: M.LKS.linkSignalContent.QUANTUM_SINGLE_PHOTON, ENTITY_ID1: 'aircraft/pc-12', ENTITY_ID2: 'site/glenn-rooftop', OPTICAL_WAVELENGTH_NM: 1550, PHOTON_RATE_CPS: 120000, QBER: 0.03, SECRET_KEY_RATE_BPS: 24000, OPTICAL_APERTURE_M: 0.6 }), // #2961
  },
  COM: {
    phoneSatellite: make('COM', 'COM', { SYSTEM_ID: 1, SERVICE_ROLES: [M.COM.ComServiceRole.DIRECT_TO_CELL, M.COM.ComServiceRole.OPTICAL_ISL_RELAY], GATEWAY_BACKHAUL_CAPACITY_BPS: 1e10, CELLULAR_CORE_GATEWAY_ID: 'gateway/core-1', USER_TERMINAL_CLASS: M.COM.ComUserTerminalClass.UNMODIFIED_CELLULAR }),
    relaySatellite: make('COM', 'COM', { SYSTEM_ID: 2, SERVICE_ROLES: [M.COM.ComServiceRole.BROADBAND_ACCESS, M.COM.ComServiceRole.GATEWAY_BACKHAUL], OPTICAL_ISL_RELAY_ELIGIBLE: true, GATEWAY_BACKHAUL_CAPACITY_BPS: 9e10, USER_TERMINAL_CLASS: M.COM.ComUserTerminalClass.DEDICATED_SATCOM }),
    computeNode: make('COM', 'COM', { SYSTEM_ID: 3, // #3492
      WORKLOAD_MIGRATION_HOPS: each('COM', 'WorkloadMigrationHop', ['SOURCE_ENTITY_ID', 'TARGET_ENTITY_ID', 'EPOCH', 'WORKLOAD_ID', 'BYTES_TRANSFERRED', 'GROUND_FREE_ISL'], [
        ['relay-3', 'relay-7', '2026-11-02T10:00:00Z', 'job/ship-detector', 6000000000n, true], ['relay-7', 'relay-9', '2026-11-02T10:21:00Z', 'job/ship-detector', 6000000000n, false]]),
      AUTONOMOUS_TASKING_LINKS: [make('COM', 'AutonomousTaskingProvenance', { TRIGGER_EVENT_ID: 'detection/ship/118', ORIGIN_ENTITY_ID: 'cognisat-6', TASKED_ENTITY_ID: 'cognisat-6', ALGORITHM_ID: 'ship-detector 2.1', EPOCH: '2026-10-08T14:02:11Z', CONFIDENCE: 0.91 })] }),
    meshNode: make('COM', 'COM', { SYSTEM_ID: 4, ACTIVE_LINKS: [M.COM.DataLinkType.MANET_MESH], MESH_PEER_LINKS: peers, MESH_PARTITION_ID: 'mission-1', OPERATOR_C2_ID: 'operator/1', USER_TERMINAL_CLASS: M.COM.ComUserTerminalClass.UAS_ROBOTICS }),
    wifiSatellite: make('COM', 'COM', { SYSTEM_ID: 5, SERVICE_ROLES: [M.COM.ComServiceRole.HYBRID_D2C_BROADBAND], USER_TERMINAL_CLASS: M.COM.ComUserTerminalClass.UNMODIFIED_WIFI }), // #2955
  },
  GNO: { // #3520
    centiSpace: make('GNO', 'GNO', { ID: 'gno/centispace', EPOCH: '2026-12-22T00:00:00Z', SAT_OBS: [make('GNO', 'gnssSatObs', { GNSS_SAT_ID: 'X07', CONSTELLATION: M.GNO.gnssConstellation.LEO_PNT, ELEVATION: 41 })], LEO_PNT_PROVIDER: 'CENTISPACE', AUGMENTED_CONSTELLATIONS: [M.GNO.gnssConstellation.GPS, M.GNO.gnssConstellation.BEIDOU],
      CORRECTION_TYPE: M.GNO.leoPntCorrectionType.PPP, ORBIT_REGIME: 'LEO', DOPPLER_RANGING_ENABLED: true, CLOCK_EPHEMERIS_CADENCE_S: 30 }),
  },
  NAV: { ship: make('NAV', 'NAV', { HULL: 'example', LEO_PNT_AUGMENTED: true, PNT_SOURCE_TAGS: ['GPS', 'LEO_PNT', 'INS'] }) },
  PLD: { // #3492 and #3476
    suncatcher: make('PLD', 'PLD', { PAYLOAD_ROLE: M.PLD.pldMissionRole.COMPUTE, COMPUTE_PAYLOAD: make('PLD', 'ComputePayload', { ACCELERATOR_MODEL: 'TPU', ACCELERATOR_COUNT: 4, PEAK_COMPUTE_TOPS: 3600, SUSTAINED_COMPUTE_TOPS: 1440, MEMORY_GB: 128, RAD_HARDENING_TIER: 'COTS, beam tested',
      PEAK_POWER_W: 1400, SUSTAINED_POWER_W: 560, THERMAL_DISSIPATION_W: 1400, ACTIVE_DUTY_DURATION_S: duty.active, COOLDOWN_DURATION_S: duty.cooldown, ONBOARD_RUNTIME: 'Linux' }) }),
    ohisama: make('PLD', 'PLD', { PAYLOAD_ROLE: M.PLD.pldMissionRole.WPT_MICROWAVE }),
  },
  BUS: {
    computeBus: make('BUS', 'BUS', { ID: 'bus/compute', DEPLOYABLE_RADIATOR_AREA_M2: 2, RADIATOR_DEBRIS_CROSS_SECTION_M2: 1 }),
    neuron1: make('BUS', 'BUS', { ID: 'bus/neuron-1', MANUFACTURER: 'Vaxon Space', DRAG_COEFFICIENT: 2.2, FRONTAL_AREA_M2: 0.6, AO_RESISTANT_COATING: 'Alumina' }), // #2910
  },
  THM: { computeCycle: make('THM', 'THM', { NETWORK_ID: 'thm/compute', DEPLOYABLE_RADIATOR_AREA_M2: 2, PEAK_REJECTION_TEMP_K: 330, ACTIVE_DUTY_CYCLE_S: duty.active, COOLDOWN_CYCLE_S: duty.cooldown }) },
  ATM: { ozonePrior: make('ATM', 'ATM', { MODEL: M.ATM.AtmosphericModelFamily.USSA_XX, YEAR: 1976, TRACE_GASES: ['O3', 'CO2', 'CH4'], RETRIEVAL_PRODUCT_ID: 'TEMPO_O3TOT_L2_V03' }) },
  ENV: { // #3478: hourly NO2 columns over one data center and the emission worked out from them
    tempo: make('ENV', 'ENV', { TIME_UTC: 1750000000,
      TRACE_GAS_RETRIEVALS: each('ENV', 'TraceGasRetrieval', ['SPECIES', 'TROPOSPHERIC_VCD_MOLEC_CM2', 'VCD_UNCERTAINTY_MOLEC_CM2', 'CLOUD_FRACTION', 'QUALITY_FLAG', 'SOLAR_ZENITH_DEG', 'VIEWING_ZENITH_DEG', 'PIXEL_LAT_DEG', 'PIXEL_LON_DEG', 'PIXEL_FOOTPRINT_KM2', 'INSTRUMENT_ID', 'RETRIEVAL_EPOCH', 'PRODUCT_LEVEL'], [
        [M.ENV.TraceGasSpecies.NO2, 1.21e16, 1.8e15, 0.05, 0, 31.5, 44.25, 35.06, -90.155, 10, 'TEMPO', '2025-06-15T17:00:00Z', 'L2'], [M.ENV.TraceGasSpecies.NO2, -4.5e14, 9e14, 0.1, 0, 31.5, 44.5, 35.4, -90.1, 10, 'TEMPO', '2025-06-15T17:00:00Z', 'L2']]),
      POINT_SOURCE_EMISSIONS: [make('ENV', 'PointSourceEmission', { SITE_ID: 'site/data-center', SPECIES: M.ENV.TraceGasSpecies.NO2, EMISSION_RATE_KG_HR: 870, EMISSION_UNCERTAINTY_KG_HR: 190, BASELINE_RATE_KG_HR: 0, WINDOW_START_EPOCH: '2025-06-01T00:00:00Z', WINDOW_END_EPOCH: '2025-09-01T00:00:00Z',
        WIND_SPEED_MS: 3.5, WIND_DIR_DEG: 202.5, WIND_SOURCE: 'ERA5', INSTRUMENT_ID: 'TEMPO', INVERSION_METHOD: 'wind-rotated plume' })] }),
  },
  RFB: {
    ohisama: make('RFB', 'RFB', { ID: 'rfb/ohisama', NAME: 'Power beam', BAND: M.RFB.rfBandDesignation.C, CENTER_FREQ: 5800, LINK_DIRECTION: M.RFB.linkCategory.WPT_ENERGY_TRANSFER,
      WPT_BEAM: make('RFB', 'MicrowaveWptBeam', { TX_POWER_W: POWER_BEAM.txW, CARRIER_FREQ_GHZ: POWER_BEAM.ghz, ARRAY_APERTURE_DIAMETER_M: POWER_BEAM.apertureM, PILOT_SIGNAL_FREQ_GHZ: 5.7, RETRODIRECTIVE_LOCKED: true, POINTING_ACCURACY_MRAD: 5, PEAK_GROUND_FLUX_W_M2: onAxisFlux, AVG_GROUND_FLUX_W_M2: onAxisFlux * 0.99, RF_TO_DC_EFFICIENCY: POWER_BEAM.efficiency, SAFETY_ZONE_THRESHOLD_W_M2: 10 }) }),
    allenArray: make('RFB', 'RFB', { ID: 'rfb/ata', PURPOSE: 'RADIO ASTRONOMY', TUNABLE_PASSBAND: make('RFB', 'TunablePassband', { TUNABLE_MIN_MHZ: ATA_LIMIT.min, TUNABLE_MAX_MHZ: ATA_LIMIT.max, INSTANTANEOUS_BW_MHZ: 5700, LO_CENTER_FREQS_MHZ: [1712.5, 3137.5, 4562.5, 8431], POLARIZATION_CHANNELS: ['X', 'Y'] }) }), // #3064
    lower6GHz: make('RFB', 'RFB', { ID: 'rfb/lower-6-ghz', FREQ_MIN: 5925, FREQ_MAX: 6525, CENTER_FREQ: 6225, BANDWIDTH: 600, SPECTRUM_REGIME: M.RFB.rfSpectrumRegime.UNLICENSED_SHARED, MAX_CHANNEL_BANDWIDTH_MHZ: 160, SPOT_BEAM_FOOTPRINT_AREA_KM2: 25, UNMODIFIED_DEVICE_PROTOCOL: 'IEEE 802.11ax' }), // #2955
  },
  SIT: {
    rectenna: make('SIT', 'SIT', { ID: 'site/rectenna', SITE_TYPE: M.SIT.SiteType.RESEARCH_FACILITY, RECTENNA_RECEIVER: make('SIT', 'RectennaReceiver', { APERTURE_AREA_M2: POWER_BEAM.receiverM2, ELEMENT_COUNT: 200000, RECOVERED_DC_POWER_W: recoveredW, CONVERSION_EFFICIENCY: POWER_BEAM.efficiency, OPERATING_FREQ_GHZ: POWER_BEAM.ghz, PILOT_BEACON_FREQ_GHZ: 5.7 }) }),
    seaLaunch: make('SIT', 'SIT', { ID: 'site/sea-launch-odyssey', NAME: 'Odyssey', SITE_TYPE: M.SIT.SiteType.LAUNCH_SITE, MOBILITY_TYPE: M.SIT.SiteMobilityType.OFFSHORE_PLATFORM, // #3473
      OFFSHORE_CONSTRAINTS: make('SIT', 'OffshoreConstraints', { HOME_PORT_LAT_DEG: 33.75, HOME_PORT_LON_DEG: -118.21, VESSEL_MMSI: '636000000', VESSEL_IMO: '8753196', AIS_ENTITY_ID: 'vessel/odyssey', MAX_SEA_STATE: 5, MAX_SIG_WAVE_HEIGHT_M: 2.5, MAX_WIND_SWELL_MS: 14 }) }),
    allenArray: make('SIT', 'SIT', { ID: 'site/hat-creek', NAME: 'Allen Telescope Array', SITE_TYPE: M.SIT.SiteType.ASTRONOMICAL_OBSERVATORY, LATITUDE: 40.8178, LONGITUDE: -121.4695, ALTITUDE: 986, ARRAY_ELEMENT_COUNT: 43, MAX_SUBARRAY_COUNT: 4 }),
  },
  LDM: {
    seaLaunch: make('LDM', 'LDM', { ID: 'launch/sea-launch', DEPLOYED_SITE_LAT_DEG: 0, DEPLOYED_SITE_LON_DEG: -154, CORRIDOR_AVOIDANCE_IDS: ['avl/navarea-xii/1', 'avl/khzk/2'], SITE: make('LDM', 'SIT', { ID: 'site/sea-launch-odyssey', MOBILITY_TYPE: M.LDM.SiteMobilityType.OFFSHORE_PLATFORM }) }), // on the equator
    va272: va272('LDM'),
  },
  LNE: {
    held: lne('LNE', 'hold', 'COUNTDOWN_HOLD', { SCRUB_CAUSE: VA272.cause }),
    scrubbed: scrubbed('LNE'),
    rescheduled: lne('LNE', 'reschedule', 'RESCHEDULED', { NEW_NET_EPOCH: VA272.newNet }),
    boosters: make('LNE', 'LNE', { ID: 'event/example/boosters', OUTCOME: M.LNE.launchOutcome.IN_PROGRESS, COUNTDOWN_STATE: M.LNE.lneCountdownState.LIFTOFF, VAM_PART_IDS: ariane.boosters }),
  },
  LAM: {
    va272: make('LAM', 'LAM', { MESSAGE_ID: 'lam/va272', VEHICLE_NAME: 'Ariane 62', LAUNCH_DATA: va272('LAM'), EVENT_RECORDS: [scrubbed('LAM')],
      ASCENT_EVENTS: [make('LAM', 'lamAscentEvent', { EVENT_ID: 'boosters-off', EVENT_TYPE: 'BOOSTER_SEPARATION', TIME_FROM_LAUNCH_S: 137, PHASE: M.LAM.lamMissionPhase.STAGE_SEPARATION, VAM_PART_IDS: ariane.boosters }), make('LAM', 'lamAscentEvent', { EVENT_ID: 'core-off', TIME_FROM_LAUNCH_S: 470, VAM_PART_IDS: [ariane.core] })] }),
  },
  TRN: { // #3426: the two tiers of one product line
    worldView3d: make('TRN', 'TRN', { SOURCES: [M.TRN.TerrainDataSource.SATELLITE_MULTI_VIEW_3DSM, M.TRN.TerrainDataSource.SATELLITE_STEREO_OPTICAL], PRODUCT_KIND: M.TRN.TerrainProductKind.MESH_3DSM, MESH_ASSETS: [
      make('TRN', 'TRNMeshAsset', { PRODUCT_KIND: M.TRN.TerrainProductKind.TILESET_3D_TILES_1_1, GSD_M: 0.15, SE90_M: 3, SOURCE_CONSTELLATION: 'WorldView', SENSOR_ID: 'sensor/wv-3', COLLECTION_START_EPOCH: '2025-04-02T10:21:00Z', COLLECTION_END_EPOCH: '2026-08-19T10:34:00Z', TILESET_URI: 'https://example.org/stockholm/tileset.json', TEXTURE_FORMAT: 'KTX2', LICENSE_CLASS: 'Commercial', ATTRIBUTION: 'Vantor' }),
      make('TRN', 'TRNMeshAsset', { GSD_M: 0.5, CE90_M: 4, LE90_M: 4, COLLECTION_START_EPOCH: '2026-12-01T10:20:00Z', COLLECTION_END_EPOCH: '2026-12-01T10:20:00Z' }),
      make('TRN', 'TRNMeshAsset', { PRODUCT_KIND: M.TRN.TerrainProductKind.DSM, GCP_CONSTRAINED: true, LE90_M: 1 }),
    ] }),
  },
  SEN: {
    lamp: make('SEN', 'SEN', { ID: 'sensor/imager', MOUNTING_CLASS: M.SEN.senMountingClass.SPACECRAFT, ACTIVE_ILLUMINATOR: illuminator('SEN') }), // #3379
    balloon: make('SEN', 'SEN', { ID: 'sensor/windborne-gsb', MOUNTING_CLASS: M.SEN.senMountingClass.STRATOSPHERIC_BALLOON, ALTITUDE_CONTROL_CAPABLE: true, OPERATING_ALT_MIN_KM: 2, OPERATING_ALT_MAX_KM: 22 }), // #3169
    allenArray: make('SEN', 'SEN', { ID: 'sensor/ata', SITE_ID: 'site/hat-creek', STATUS_TIME: '2026-12-19T22:00:00Z', ARRAY_ELEMENTS: dishes, // #3064
      SUBARRAY_CONFIGS: [['sub-a', '3C 273', 0, 3137.5], ['sub-b', 'PSR B0329+54', 20, 1712.5]].map(([SUBARRAY_ID, TARGET_ID, from, CENTER_FREQ_MHZ]) => make('SEN', 'SubarrayConfig', { SUBARRAY_ID, TARGET_ID, ELEMENT_IDS: Array.from({ length: 20 }, (_, i) => dish(from + i)), CENTER_FREQ_MHZ, BANDWIDTH_MHZ: 1425 })),
      BEAMFORMER_STATE: make('SEN', 'BeamformerState', { MODE: M.SEN.BeamformerMode.COHERENT_BEAMFORMING, ACTIVE_BEAM_COUNT: 2, COMPUTE_LOAD_PCT: 62.5, POWER_LOAD_KW: 10, GPU_NODE_COUNT: 8 }) }),
  },
  SNR: { lamp: make('SNR', 'SNR', { SENSOR_ID: 'sensor/imager', NORAD_CAT_ID: 43941, OBJECT_ID: '2019-004A', TYPE: M.SNR.SensorType.OPTICAL_TELESCOPE, EMISSION: M.SNR.snrEmissionMode.ACTIVE, ACTIVE_ILLUMINATOR: illuminator('SNR') }) },
  EOO: {
    soho: make('EOO', 'EOO', { ID: 'eoo/lasco/1', OB_TIME: '2026-12-15T20:18:05Z', PIXEL_X: 512.25, PIXEL_Y: 431.75, PIXEL_UNC: 0.1, ILLUMINATION_REGIME: M.EOO.eooIlluminationRegime.SOLAR_SUNLIT, INSTRUMENT_FRAME: 'LASCO-C3', OCCULTER_MASK_RADIUS_PX: 65, OBSERVER_SPACECRAFT_ID: '23726' }), // #3310
    lit: make('EOO', 'EOO', { ID: 'eoo/nei/1', SENSOR_ID: 'sensor/imager', ILLUMINATION_REGIME: M.EOO.eooIlluminationRegime.ACTIVE_ILLUMINATED_UMBRA }),
  },
  VAM: {
    guessed: make('VAM', 'VAM', { ID: 'vam/usa-290', ENTITY_ID: 'norad/43941', MORPHOLOGY_PROVENANCE: M.VAM.vamMorphologyProvenance.GROUND_TELESCOPE_MORPHOLOGY }),
    ariane62: make('VAM', 'VAM', { ID: 'vam/ariane-62', ENTITY_ID: 'vehicle/ariane-62', MORPHOLOGY_PROVENANCE: M.VAM.vamMorphologyProvenance.MANUFACTURER_CAD, PARTS: [...ariane.boosters.map((ID) => make('VAM', 'VAMPart', { ID, KIND: M.VAM.visualAssetPartKind.BOOSTER, PARENT_PART_ID: ariane.core })), make('VAM', 'VAMPart', { ID: ariane.core, KIND: M.VAM.visualAssetPartKind.STAGE, STAGE_NUMBER: 1 })] }),
  },
  OBD: { fragment: make('OBD', 'OBD', { ID: 'obd/soho-fragment', METHOD: M.OBD.odMethod.BATCH_LEAST_SQUARES, PARENT_OBJECT_ID: '23726', ESTIMATED_DETACHMENT_EPOCH: '2026-12-15T20:05:00Z', SEPARATION_DV_MS: [-0.031, 0.006, 0], FITTED_CR_AM_M2_KG: 0.92, FITTED_CR_AM_SIGMA: 0.03, BASELINE_NO_SRP_RMS: 17.79, FITTED_SRP_RMS: 0.07 }) },
  WTH: { // #3169
    sounding: make('WTH', 'WTH', { ID: 'wth/gsb/1', ID_SENSOR: 'sensor/windborne-gsb', OB_TIME: '2026-12-19T12:00:00Z', PLATFORM_CLASS: 'STRATOSPHERIC_BALLOON', ALTITUDE_CONTROL_MODE: M.WTH.SoundingControlMode.CONTROLLED_ALTITUDE,
      SOUNDING_PROFILE: each('WTH', 'SoundingProfileSample', ['EPOCH', 'LAT_DEG', 'LON_DEG', 'ALT_KM', 'PRESSURE_HPA', 'TEMPERATURE_K', 'RELATIVE_HUMIDITY_PCT', 'WIND_U_MS', 'WIND_V_MS'], [
        ['2026-12-19T12:00:00Z', 37.4, -122.1, 5, 540.2, 255.65, 41, 12, -3], ['2026-12-19T12:40:00Z', 37.5, -121.6, 11, 226.32, 216.65, 18, 38, -6], ['2026-12-19T13:10:00Z', 37.4, -120.7, 15, 120.45, 216.65, 6, 24, 2.5], ['2026-12-19T13:45:00Z', 37.4, -120.4, 20, 54.75, 216.65, 3, -7.5, 1]]) }),
  },
  OOT: { neuron1: make('OOT', 'OOT', { ID: 'oot/neuron-1', TYPE: M.OOT.thrusterType.ELECTRIC_ABEP, QUANTITY: 1, THRUST: 0.0114, ISP: 3000, INLET_AREA_M2: 0.5, COLLECTION_EFFICIENCY: 0.4, OPERATING_ALTITUDE_MIN_KM: 180, OPERATING_ALTITUDE_MAX_KM: 250, AMBIENT_PROPELLANT_SPECIES: 'N2,O', PROPELLANT_HARVESTED: true }) },
};
// The smallest record of each standard, with none of the new fields.
const REQUIRED = { LCV: { ID: 'bare' }, EXO: { PL_NAME: 'bare', RETRIEVED_AT: '2026-01-01T00:00:00Z' }, SSY: { ID: 'bare' }, SNR: { SENSOR_ID: 'bare' }, VAM: { ID: 'bare', ENTITY_ID: 'bare' } };
const bare = (code) => make(code, code, REQUIRED[code]);
/** The bare record with every table that 1.389.0 adds or extends present and empty. */
const hollow = (code, model, table = code) => {
  const record = table === code ? bare(code) : make(code, table);
  for (const f of model.tables.get(table).fields) {
    if (kindOf(model, f.elem) !== 'table' || !Object.values(ADDED).some((add) => f.elem in add)) continue;
    const inner = hollow(code, model, f.elem);
    record[f.name] = f.vector ? [inner] : inner;
  }
  return record;
};

// ---- Helpers.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-wave2-'));
const run = (cmd, args, cwd = tmp) => promisify(execFile)(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 })
  .then((r) => r.stdout, (e) => { throw new Error(`${cmd} ${args.slice(0, 6).join(' ')}: ${String(e.stderr || e.message).slice(-3000)}`); });
/** Waits for every promise, then throws the first failure: nothing still writes into tmp when it is removed. */
const settle = async (promises) => {
  const failed = (await Promise.allSettled(promises)).find((r) => r.status === 'rejected');
  if (failed) throw failed.reason;
};
const pool = (items, width, work) => {
  const queue = [...items];
  return settle(Array.from({ length: width }, async () => { while (queue.length) await work(queue.shift()); }));
};
const encode = (code, record, L = M[code]) => {
  const b = new flatbuffers.Builder(1024);
  L[code][`finish${code}Buffer`](b, record.pack(b));
  return b.asUint8Array().slice();
};
const decode = (code, bytes, L = M[code]) => L[code][`getRootAs${code}`](new flatbuffers.ByteBuffer(new Uint8Array(bytes))).unpack();
const plain = (v) => (Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, plain(x)])) : v);
const same = (a, b, message) => assert.equal(Buffer.compare(Buffer.from(a), Buffer.from(b)), 0, message);
const near = (a, b, relative, message) => assert.ok(Math.abs(a - b) <= relative * Math.abs(b), `${message}: ${a} against ${b}`);
const signature = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}${f.def === null ? '' : `=${f.def}`}`;
const slots = (model) => new Map([
  ...[...model.tables].map(([n, t]) => [n, t.fields.map((f) => signature(f) + (f.required ? ' required' : ''))]),
  ...[...model.enums].map(([n, e]) => [n, e.members.map((m) => `${m.name}=${m.value}`)]),
  ...[...model.unions].map(([n, u]) => [n, u.arms.map((a) => `${a.name}:${a.type}`)]),
]);
/** The value the IDL gives a field nobody set. */
const idlDefault = (model, f) => {
  const kind = kindOf(model, f.elem);
  if (f.vector) return [];
  if (kind === 'string' || kind === 'table') return null;
  if (kind === 'enum') return f.def === null ? 0 : model.enums.get(f.elem).members.find((m) => m.name === f.def).value;
  if (f.elem === 'bool') return f.def === 'true';
  if (['ulong', 'long', 'uint64', 'int64'].includes(f.elem)) return BigInt(f.def ?? 0); // what JavaScript reads
  return f.def === null ? 0 : Number(f.def);
};
const isDefault = (model, f, v) => (f.vector ? v.length === 0 : Object.is(v, idlDefault(model, f)));
/** Calls visit(table, field, value) for every field of a record and of the tables in it. */
const walk = (model, table, record, visit) => {
  for (const f of model.tables.get(table).fields) {
    const v = record[f.name];
    visit(table, f, v);
    if (v !== null && kindOf(model, f.elem) === 'table') for (const x of f.vector ? v : [v]) walk(model, f.elem, x, visit);
  }
};

try {
  // ---- a. The IDL, every standard at once: $REC includes them all.
  const priorRoot = path.join(tmp, 'prior');
  fs.mkdirSync(priorRoot);
  execFileSync('git', ['-C', root, 'archive', '-o', path.join(tmp, 'prior.tar'), PRIOR, 'schema', ...CODES.map((c) => `lib/js/${c}`)]);
  execFileSync('tar', ['-xf', path.join(tmp, 'prior.tar'), '-C', priorRoot]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  fs.writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}');

  const nowAll = parseIdl(schemaRoot, 'REC'), wasAll = parseIdl(path.join(priorRoot, 'schema'), 'REC');
  const now = slots(nowAll), was = slots(wasAll);
  for (const [name, old] of was) assert.deepEqual(now.get(name)?.slice(0, old.length), old, `${name}: every released slot is where it was, as it was`);
  for (const [name, e] of wasAll.enums) assert.equal(nowAll.enums.get(name).base, e.base, `${name}: same width on the wire`);
  const structs = (dir) => fs.readdirSync(dir).flatMap((c) => [...fs.readFileSync(path.join(dir, c, 'main.fbs'), 'utf8').replace(/\/\/[^\n]*/g, '').matchAll(/\bstruct\s+(\w+)[^{]*\{([^}]*)\}/g)].map((m) => [m[1], m[2].replace(/\s+/g, '')]));
  const structsNow = new Map(structs(schemaRoot));
  for (const [name, body] of structs(path.join(priorRoot, 'schema'))) assert.equal(structsNow.get(name), body, `struct ${name} is unchanged`);

  const isNewField = (table, field) => !(wasAll.tables.get(table)?.fields.some((f) => f.name === field));
  const fieldNames = new Set([...nowAll.tables.values()].flatMap((t) => t.fields.map((f) => `${f.elem}/${f.name.replaceAll('_', '').toLowerCase()}`)));
  let fields = 0, tables = 0, enums = 0, memberCount = 0;
  for (const code of CODES) {
    for (const [name, add] of Object.entries(ADDED[code])) {
      const from = was.get(name)?.length ?? 0;
      assert.deepEqual(now.get(name)?.slice(from, from + add.length), add, `$${code} ${name}: the additions of 1.389.0, in order`);
      if (nowAll.enums.has(name)) { memberCount += add.length; enums += from ? 0 : 1; } else { fields += add.length; tables += from ? 0 : 1; }
      for (const f of nowAll.tables.get(name)?.fields.slice(from) ?? []) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${name}.${f.name}: UPPER_SNAKE_CASE`);
      if (!from && nowAll.enums.has(name)) assert.ok(!fieldNames.has(`${name}/${name.toLowerCase()}`), `${name}: no field of this type carries the enum's name`);
      if (nowAll.enums.has(name)) for (const m of nowAll.enums.get(name).members) assert.ok(!['MIN', 'MAX'].includes(m.name.toUpperCase()), `${name}.${m.name}: not reserved`);
    }
    const versionOf = (dir) => fs.readFileSync(path.join(dir, code, 'main.fbs'), 'utf8').match(/^\/\/ Version: (\d+)\.(\d+)\.(\d+)$/m).slice(1).map(Number);
    const [v, w] = [versionOf(schemaRoot), versionOf(path.join(priorRoot, 'schema'))];
    assert.ok(v[0] === w[0] && (v[1] > w[1] || (v[1] === w[1] && v[2] > w[2])), `$${code}: version ${w.join('.')} -> ${v.join('.')}`);
  }

  // ---- The messages: the cases, a bare record, and generated records that step through every enum member.
  const messages = {};
  let generated = 0;
  for (const code of CODES) {
    const model = models[code];
    messages[code] = [...Object.entries(CASES[code]), ['bare', bare(code)], ['hollow', hollow(code, model)]];
    const seen = new Set(), used = new Set();
    for (const record of Object.values(CASES[code])) walk(model, code, record, (table, f, v) => { if (!isDefault(model, f, v)) seen.add(`${table}.${f.name}`); });
    for (const [name] of Object.entries(ADDED[code])) for (const f of model.tables.get(name)?.fields ?? []) {
      if (isNewField(name, f.name)) assert.ok(seen.has(`${name}.${f.name}`), `$${code}: a case sets ${name}.${f.name}`);
    }
    const own = Object.keys(ADDED[code]).filter((n) => model.enums.has(n));
    const steps = Math.max(2, ...own.map((n) => model.enums.get(n).members.length));
    for (let step = 1; step <= steps; step += 1) { messages[code].push([`all${step}`, populate(model, M[code], code, new Set(), { n: step })]); generated += 1; }
    for (const [, record] of messages[code]) walk(model, code, record, (_t, f, v) => { if (own.includes(f.elem)) for (const x of f.vector ? v : [v]) used.add(`${f.elem}=${x}`); });
    for (const name of own) for (const m of model.enums.get(name).members) {
      assert.equal(M[code][name][m.name], m.value, `${name}.${m.name} in the binding`);
      if (!UNREFERENCED.has(name)) assert.ok(used.has(`${name}=${m.value}`), `$${code}: a record carries ${name}.${m.name}`);
    }
  }

  // ---- b. JS -> C++ -> Go -> JS. One C++ program per standard, one Go program for all.
  const go = JSON.parse(await run('go', ['mod', 'download', '-json', `github.com/google/flatbuffers@${RUNTIME}`]));
  const include = process.env.FLATBUFFERS_INCLUDE || path.join(go.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers');
  const control = { code: 'EXO', cpp: 'x.add_ODD_EVEN_SIGMA(s->ODD_EVEN_SIGMA());', go: 'EXOAddODD_EVEN_SIGMA(b, s.ODD_EVEN_SIGMA())' };
  const drop = (source, line) => { assert.ok(source.includes(line), `the control finds ${line}`); return source.replace(line, ''); };
  const jobs = [...CODES.map((code) => ({ code, tag: code })), { code: control.code, tag: 'control', control: true }];
  const file = (tag, name, leg) => path.join(tmp, `${tag}.${name}.${leg}`);
  fs.writeFileSync(path.join(tmp, 'go.mod'), `module wave2\n\ngo 1.21\n\nrequire github.com/google/flatbuffers ${RUNTIME}\n`);
  for (const job of jobs) {
    const model = models[job.code];
    const populated = closure(model, job.code, { arms: allArms });
    let cpp = cppCopySource({ model, root: job.code, include: `${job.code}/main_generated.h`, populated });
    let goSource = goCopySource({ model, root: job.code, pkg: job.code, populated });
    if (job.control) { cpp = drop(cpp, control.cpp); goSource = drop(goSource, control.go); }
    for (const [name, record] of messages[job.code]) fs.writeFileSync(file(job.tag, name, 'js'), encode(job.code, record));
    // <ctime> defines TIME_UTC and friends as macros, which hide fields that $ENV has had since before this release.
    fs.writeFileSync(path.join(tmp, `${job.tag}.cpp`), `#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n${cpp}`);
    fs.cpSync(path.join(root, 'lib/go', job.code), path.join(tmp, job.tag), { recursive: true });
    fs.writeFileSync(path.join(tmp, job.tag, 'wire_e2e.go'), goSource);
    // The control's Go copy reads the JS bytes, so that each language is caught by itself.
    fs.writeFileSync(path.join(tmp, `${job.tag}.pairs`), messages[job.code].flatMap(([n]) => [file(job.tag, n, job.control ? 'js' : 'cpp.fb'), file(job.tag, n, 'go.fb')]).join('\n'));
  }
  fs.mkdirSync(path.join(tmp, 'all'));
  fs.writeFileSync(path.join(tmp, 'all/main.go'), ['package main', 'import (', ' "os"', ' "strings"', ...jobs.map((j) => ` p${j.tag} "wave2/${j.tag}"`), ')',
    'func pairs(tag string) []string { b, err := os.ReadFile(tag + ".pairs"); if err != nil { panic(err) }; return strings.Split(string(b), "\\n") }',
    'func main() {', ...jobs.map((j) => ` p${j.tag}.WireE2E(pairs("${j.tag}"))`), '}', ''].join('\n'));
  // The largest programs first, on at most half of the processors: the last one to finish sets the time.
  const bySize = jobs.map((j) => [fs.statSync(path.join(tmp, `${j.tag}.cpp`)).size, j]).sort((x, y) => y[0] - x[0]).map(([, j]) => j);
  await settle([
    run('go', ['build', '-mod=mod', '-o', 'copy-go', './all']),
    pool(bySize, Math.max(2, Math.floor(os.availableParallelism() / 2)), async ({ code, tag }) => {
      await run(process.env.CXX || 'c++', ['-std=c++17', '-O0', '-I', include, '-I', path.join(root, 'lib/cpp'), `${tag}.cpp`, '-o', `${tag}.copy`]);
      await run(path.join(tmp, `${tag}.copy`), messages[code].flatMap(([n]) => [file(tag, n, 'js'), file(tag, n, 'cpp.fb')]));
    }),
  ]);
  await run(path.join(tmp, 'copy-go'), []);

  let copies = 0;
  const wire = {};
  for (const code of CODES) for (const [name, record] of messages[code]) {
    const js = fs.readFileSync(file(code, name, 'js'));
    assert.ok(M[code][code].bufferHasIdentifier(new flatbuffers.ByteBuffer(new Uint8Array(js))), `$${code} ${name}: file identifier`);
    assert.deepStrictEqual(decode(code, js), record, `$${code} ${name}: JavaScript reads back what it wrote`);
    for (const leg of ['cpp.fb', 'go.fb']) {
      const back = decode(code, fs.readFileSync(file(code, name, leg)));
      assert.deepStrictEqual(back, record, `$${code} ${name}: ${leg} has every field`);
      same(encode(code, back), js, `$${code} ${name}: ${leg} encodes to the same bytes`);
      copies += 1;
    }
    (wire[code] ??= {})[name] = js;
  }
  for (const leg of ['cpp.fb', 'go.fb']) {
    const back = decode('EXO', fs.readFileSync(file('control', 'binary', leg)));
    assert.ok(Number.isNaN(back.ODD_EVEN_SIGMA));
    assert.throws(() => assert.deepStrictEqual(back, CASES.EXO.binary), `a field dropped on the way through ${leg} is caught`);
  }

  // ---- c. What nobody stated reads as the IDL's default, in every language.
  let defaults = 0;
  for (const code of CODES) for (const leg of ['js', 'cpp.fb', 'go.fb']) for (const name of ['bare', 'hollow']) {
    const model = models[code];
    walk(model, code, decode(code, fs.readFileSync(file(code, name, leg))), (table, f, v) => {
      if (!isNewField(table, f.name) || (name === 'hollow' && kindOf(model, f.elem) === 'table')) return;
      assert.ok(isDefault(model, f, v), `$${code} ${table}.${f.name}: ${v} through ${leg} when not stated`);
      defaults += 1;
    });
  }
  assert.ok(defaults > 3 * fields, 'the defaults inside the new tables are read too');

  // ---- What the records mean together.
  const read = (code, name) => decode(code, wire[code][name]);
  const G0 = 9.80665, C_KM_S = 299792.458, rad = Math.PI / 180;
  { // One star, its light curve and its planet candidate.
    const star = read('STR', 'tic429286485'), curve = read('LCV', 'sector9'), planet = read('EXO', 'candidate');
    assert.equal(planet.STELLAR_RADIUS_RSUN, star.RADIUS_RSUN);
    near(planet.STELLAR_DENSITY_KG_M3, (star.MASS_MSUN * 1.98841e30) / ((4 / 3) * Math.PI * (star.RADIUS_RSUN * 6.957e8) ** 3), 1e-3, 'mean density from mass and radius');
    near(Math.sqrt(planet.TRANSIT_DEPTH_PPM * 1e-6) * star.RADIUS_RSUN * 109.076, planet.PL_RADE.VALUE, 0.02, 'planet radius from the depth');
    const [series] = curve.SERIES;
    assert.ok([series.RELATIVE_FLUX, series.RELATIVE_FLUX_UNC].every((c) => c.length === series.TIME_JD.length), 'the relative flux has one row for each time');
    const mean = (rows) => rows.reduce((s, v) => s + v, 0) / rows.length;
    const inside = (t) => Math.abs(t - planet.EPOCH_BJD_TDB) < 1.6 / 24;
    const depth = 1e6 * (mean(series.RELATIVE_FLUX.filter((_, i) => !inside(series.TIME_JD[i]))) - mean(series.RELATIVE_FLUX.filter((_, i) => inside(series.TIME_JD[i]))));
    near(depth, planet.TRANSIT_DEPTH_PPM, 0.2, 'the sector 9 fluxes show the transit at its epoch with its depth, ppm');
    assert.equal(planet.IMPACT_PARAMETER, 0, 'an impact parameter of 0 is a value');
    assert.ok(Number.isNaN(read('EXO', 'binary').IMPACT_PARAMETER), 'and is not the same as none');
  }
  for (const name of ['quasarHost', 'ngc4993']) { // Distances from redshift, by the stated cosmology.
    const s = read('SSY', name), m = s.COSMOLOGY;
    near(m.OMEGA_M + m.OMEGA_LAMBDA + m.OMEGA_K + m.OMEGA_R, 1, 1e-12, `${name}: the density parameters sum to 1`);
    const zExpansion = (1 + s.REDSHIFT_CMB) / (1 + (Number.isNaN(s.PECULIAR_VELOCITY_KM_S) ? 0 : s.PECULIAR_VELOCITY_KM_S) / C_KM_S) - 1;
    const E = (z) => Math.sqrt(m.OMEGA_R * (1 + z) ** 4 + m.OMEGA_M * (1 + z) ** 3 + m.OMEGA_K * (1 + z) ** 2 + m.OMEGA_LAMBDA);
    const integral = (f) => { const n = 400, h = zExpansion / n; let sum = f(0) + f(zExpansion); for (let i = 1; i < n; i += 1) sum += (i % 2 ? 4 : 2) * f(i * h); return (h / 3) * sum; };
    const comoving = (C_KM_S / m.H0_KM_S_MPC) * integral((z) => 1 / E(z));
    near(s.COMOVING_DISTANCE_MPC, comoving, 1e-3, `${name}: comoving distance`);
    near(s.LUMINOSITY_DISTANCE_MPC, (1 + zExpansion) * comoving, 1e-3, `${name}: luminosity distance`);
    near(s.LIGHT_TRAVEL_TIME_GYR, (977.7922 / m.H0_KM_S_MPC) * integral((z) => 1 / ((1 + z) * E(z))), 1e-3, `${name}: light travel time`);
  }
  { // The Sun's motion through the microwave background (Planck 2018: 369.82 km/s toward l = 264.021, b = 48.253).
    const s = read('SSY', 'quasarHost'), l = s.PLACEMENT.GALACTIC_L_DEG.VALUE * rad, b = s.PLACEMENT.GALACTIC_B_DEG.VALUE * rad;
    const cosine = Math.sin(b) * Math.sin(48.253 * rad) + Math.cos(b) * Math.cos(48.253 * rad) * Math.cos(l - 264.021 * rad);
    near(s.REDSHIFT_CMB, (1 + s.REDSHIFT_HELIO) * (1 + (369.82 * cosine) / C_KM_S) - 1, 1e-5, 'redshift in the frame of the microwave background');
    const still = read('SSY', 'zero');
    assert.ok(still.REDSHIFT_HELIO === 0 && Number.isNaN(still.REDSHIFT_CMB), 'a redshift of 0 is a value, and none is NaN');
  }
  { // Phone traffic over a broadband satellite; keys from single photons; a mesh.
    const link = read('LKS', 'offload'), from = read('COM', 'phoneSatellite'), via = read('COM', 'relaySatellite');
    assert.ok(link.ALLOCATED_CAPACITY_BPS + link.SPARE_CAPACITY_BPS <= link.DATA_RATE1_TO2 * 1e6, 'the shares fit in the link');
    assert.ok(link.OFFLOAD_SOURCE_NORAD_ID === link.SAT_NO1 && link.ALLOCATED_CAPACITY_BPS > from.GATEWAY_BACKHAUL_CAPACITY_BPS && via.OPTICAL_ISL_RELAY_ELIGIBLE && !from.OPTICAL_ISL_RELAY_ELIGIBLE, 'the traffic goes from the satellite that lacks backhaul through one that may relay');
    const q = read('LKS', 'singlePhotons'), entropy = -q.QBER * Math.log2(q.QBER) - (1 - q.QBER) * Math.log2(1 - q.QBER);
    assert.ok(q.SECRET_KEY_RATE_BPS < 0.5 * q.PHOTON_RATE_CPS * (1 - 2 * entropy), 'the key rate is below the BB84 bound');
    const node = read('COM', 'meshNode');
    assert.equal(node.MESH_PEER_LINKS.length + 1, 71);
    assert.equal(new Set([...node.MESH_PEER_LINKS.map((p) => p.PEER_ENTITY_ID.split('/')[1]), node.MESH_PARTITION_ID]).size, 3, 'three missions in one mesh');
  }
  { // A computer in orbit and its radiator.
    const load = read('PLD', 'suncatcher').COMPUTE_PAYLOAD, heat = read('THM', 'computeCycle'), bus = read('BUS', 'computeBus');
    assert.equal(heat.ACTIVE_DUTY_CYCLE_S + heat.COOLDOWN_CYCLE_S, 1200);
    assert.deepEqual([load.ACTIVE_DUTY_DURATION_S, load.COOLDOWN_DURATION_S, bus.DEPLOYABLE_RADIATOR_AREA_M2], [heat.ACTIVE_DUTY_CYCLE_S, heat.COOLDOWN_CYCLE_S, heat.DEPLOYABLE_RADIATOR_AREA_M2]);
    const share = load.ACTIVE_DUTY_DURATION_S / 1200;
    near(load.SUSTAINED_COMPUTE_TOPS, load.PEAK_COMPUTE_TOPS * share, 1e-12, 'computing rate over a cycle');
    const rejects = 5.670374419e-8 * 0.9 * heat.DEPLOYABLE_RADIATOR_AREA_M2 * heat.PEAK_REJECTION_TEMP_K ** 4;
    assert.ok(rejects > load.THERMAL_DISSIPATION_W * share && rejects < load.THERMAL_DISSIPATION_W, 'the radiator holds the cycle but not the load without pauses');
  }
  { // A power beam from orbit: transmitter, link and receiver state one power balance.
    const { WPT_BEAM: beam } = read('RFB', 'ohisama'), { RECTENNA_RECEIVER: receiver } = read('SIT', 'rectenna'), link = read('LKS', 'powerBeam');
    near(beam.PEAK_GROUND_FLUX_W_M2 * receiver.APERTURE_AREA_M2 * receiver.CONVERSION_EFFICIENCY, receiver.RECOVERED_DC_POWER_W, 1e-12, 'flux times area times efficiency');
    assert.equal(link.WPT_RECOVERED_DC_W, receiver.RECOVERED_DC_POWER_W);
    assert.equal(beam.CARRIER_FREQ_GHZ * 1000, read('RFB', 'ohisama').CENTER_FREQ, 'GHz in the beam, MHz in the band');
    assert.ok(beam.PEAK_GROUND_FLUX_W_M2 < beam.SAFETY_ZONE_THRESHOLD_W_M2);
  }
  { // A launch from the equator, and a scrubbed one.
    const site = read('SIT', 'seaLaunch'), launch = read('LDM', 'seaLaunch'), imo = [...site.OFFSHORE_CONSTRAINTS.VESSEL_IMO].map(Number);
    assert.equal(imo.slice(0, 6).reduce((s, d, i) => s + d * (7 - i), 0) % 10, imo[6], 'the check digit of the IMO number');
    assert.equal(launch.SITE.ID, site.ID);
    assert.ok(launch.DEPLOYED_SITE_LAT_DEG === 0 && Number.isNaN(read('LDM', 'va272').DEPLOYED_SITE_LAT_DEG), 'the equator is a place, and no place is NaN');
    const ascent = read('LAM', 'va272'), scrub = read('LNE', 'scrubbed'), parts = new Set(read('VAM', 'ariane62').PARTS.map((p) => p.ID));
    assert.deepEqual(plain(ascent.LAUNCH_DATA), plain(read('LDM', 'va272')));
    assert.deepEqual(plain(ascent.EVENT_RECORDS), [plain(scrub)]);
    assert.ok(scrub.DERIVED_FROM === ascent.LAUNCH_DATA.ID && scrub.SCRUB_TIME > ascent.LAUNCH_DATA.NET && scrub.OUTCOME === M.LNE.launchOutcome.UNKNOWN && scrub.NEW_NET_EPOCH === null);
    for (const e of [...ascent.ASCENT_EVENTS, read('LNE', 'boosters')]) assert.ok(e.VAM_PART_IDS.length > 0 && e.VAM_PART_IDS.every((p) => parts.has(p)), 'an event names parts of the $VAM');
    const [replay] = ascent.LAUNCH_DATA.VIDEO_FEEDS;
    assert.ok(replay.STREAM_URL.endsWith(replay.EMBED_ID) && replay.START_EPOCH < scrub.SCRUB_TIME && scrub.SCRUB_TIME < replay.END_EPOCH && !replay.HAS_COMMENTARY, 'the video shows the scrub');
  }
  { // A lamp in space, and a fragment of SOHO.
    const lamp = read('SEN', 'lamp').ACTIVE_ILLUMINATOR, definition = read('SNR', 'lamp');
    assert.deepEqual(plain(lamp), plain(definition.ACTIVE_ILLUMINATOR), '$SEN and $SNR carry the same illuminator');
    near(lamp.AVG_POWER_W, lamp.PEAK_POWER_W * lamp.DUTY_CYCLE, 1e-12, 'mean power');
    near(lamp.RADIANT_INTENSITY_W_SR, lamp.PEAK_POWER_W / (2 * Math.PI * (1 - Math.cos(lamp.BEAM_HALF_ANGLE_DEG * rad))), 1e-3, 'radiant intensity of an even cone');
    assert.ok(read('EOO', 'lit').SENSOR_ID === definition.SENSOR_ID && `norad/${definition.NORAD_CAT_ID}` === read('VAM', 'guessed').ENTITY_ID);
    const seen = read('EOO', 'soho'), fit = read('OBD', 'fragment');
    assert.equal(seen.OBSERVER_SPACECRAFT_ID, fit.PARENT_OBJECT_ID);
    near(seen.OCCULTER_MASK_RADIUS_PX, (3.7 * 985) / 56, 0.05, 'the occulter of LASCO C3: 3.7 solar radii at 56 arcsec per pixel');
    assert.ok(fit.FITTED_SRP_RMS < fit.BASELINE_NO_SRP_RMS / 100 && fit.SEPARATION_DV_MS.length === 3 && Math.hypot(...fit.SEPARATION_DV_MS) < 0.1);
  }
  { // A sounding, an array of 43 antennas, and a satellite that breathes air.
    const balloon = read('SEN', 'balloon'), sounding = read('WTH', 'sounding');
    assert.ok(sounding.ID_SENSOR === balloon.ID && M.SEN.senMountingClass[sounding.PLATFORM_CLASS] === balloon.MOUNTING_CLASS);
    assert.ok(sounding.SOUNDING_PROFILE.every((p) => p.ALT_KM >= balloon.OPERATING_ALT_MIN_KM && p.ALT_KM <= balloon.OPERATING_ALT_MAX_KM));
    for (const [a, b] of [[1, 2], [2, 3]].map((ij) => ij.map((i) => sounding.SOUNDING_PROFILE[i]))) near(b.PRESSURE_HPA, a.PRESSURE_HPA * Math.exp((-G0 * (b.ALT_KM - a.ALT_KM) * 1e3) / (287.053 * a.TEMPERATURE_K)), 1e-3, 'pressure in an isothermal layer');
    const array = read('SEN', 'allenArray'), site = read('SIT', 'allenArray'), { TUNABLE_PASSBAND: band } = read('RFB', 'allenArray');
    assert.ok(array.SITE_ID === site.ID && array.ARRAY_ELEMENTS.length === site.ARRAY_ELEMENT_COUNT && array.SUBARRAY_CONFIGS.length <= site.MAX_SUBARRAY_COUNT);
    for (const s of array.SUBARRAY_CONFIGS) {
      assert.deepEqual(array.ARRAY_ELEMENTS.filter((e) => e.SUBARRAY_ID === s.SUBARRAY_ID).map((e) => e.ELEMENT_ID), s.ELEMENT_IDS, `${s.SUBARRAY_ID}: antennas and subarray name each other`);
      assert.ok(band.LO_CENTER_FREQS_MHZ.includes(s.CENTER_FREQ_MHZ), `${s.SUBARRAY_ID}: works at a tuning of the $RFB`);
    }
    const half = band.INSTANTANEOUS_BW_MHZ / band.LO_CENTER_FREQS_MHZ.length / 2;
    assert.ok(band.LO_CENTER_FREQS_MHZ.every((f) => f - half >= band.TUNABLE_MIN_MHZ && f + half <= band.TUNABLE_MAX_MHZ), 'every tuning lies in the tunable range');
    const thruster = read('OOT', 'neuron1'), body = read('BUS', 'neuron1'), density = 2.5e-10, speed = 7784; // near 200 km
    near(thruster.THRUST, density * speed * thruster.INLET_AREA_M2 * thruster.COLLECTION_EFFICIENCY * thruster.ISP * G0, 0.01, 'thrust from the air collected');
    assert.ok(thruster.THRUST > 0.5 * density * speed ** 2 * body.DRAG_COEFFICIENT * body.FRONTAL_AREA_M2, 'and it overcomes the drag');
    const wifi = read('RFB', 'lower6GHz');
    assert.ok(wifi.MAX_CHANNEL_BANDWIDTH_MHZ <= wifi.FREQ_MAX - wifi.FREQ_MIN && wifi.UNMODIFIED_DEVICE_PROTOCOL);
    assert.ok(read('ENV', 'tempo').TRACE_GAS_RETRIEVALS[1].TROPOSPHERIC_VCD_MOLEC_CM2 < 0 && read('ENV', 'tempo').TRACE_GAS_RETRIEVALS[0].QUALITY_FLAG === 0 && decode('ENV', wire.ENV.hollow).TRACE_GAS_RETRIEVALS[0].QUALITY_FLAG === 255, 'an unstated quality is not the best one');
  }

  // ---- d. JSON, and f. the published JSON schemas.
  const flatc = await FlatcRunner.init();
  let keys = 0;
  for (const code of CODES) {
    const input = await loadSchemaInput(code);
    const names = new Set([...models[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    for (const name of Object.keys(CASES[code])) {
      const json = flatc.generateJSON(input, { path: `/${code}-${name}.bin`, data: new Uint8Array(wire[code][name]) }, { strictJson: true, sizePrefix: false });
      const check = (v) => {
        if (Array.isArray(v)) v.forEach(check);
        else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(names.has(k) && k === k.toUpperCase(), `$${code} ${name}: JSON key ${k} is the IDL name`); keys += 1; check(x); }
      };
      check(JSON.parse(json.replace(/([:[,]\s*)-?nan\b/g, '$1null')));
      const fromJson = (text) => plain(decode(code, flatc.generateBinary(input, text, { sizePrefix: false })));
      const record = plain(CASES[code][name]);
      // JSON written by a program keeps every digit. flatc's own JSON prints 12 decimals.
      const stated = JSON.stringify(record, (_k, v) => (v === null || Number.isNaN(v) ? undefined : typeof v === 'bigint' ? Number(v) : v));
      assert.deepStrictEqual(fromJson(stated), record, `$${code} ${name}: JSON -> binary`);
      const decimals = (v, type) => { const p = Number(v.toFixed(12)); return type.startsWith('float') ? Math.fround(p) : p; };
      const printed = (v, type) => {
        if (Array.isArray(v)) return v.map((x) => printed(x, type));
        if (typeof v === 'number') return ['float', 'float32', 'double', 'float64'].includes(type) ? decimals(v, type) : v;
        if (!v || typeof v !== 'object') return v;
        const table = models[code].tables.get(v.constructor.name.slice(0, -1)); // the object of table X is an XT
        return Object.fromEntries(table.fields.filter((f) => f.name in v).map((f) => [f.name, printed(v[f.name], f.elem)]));
      };
      assert.deepEqual(fromJson(json), printed(CASES[code][name], code), `$${code} ${name}: binary -> JSON of flatc -> binary, to 12 decimals`);
    }
    for (const at of [`lib/fbjson/${code}/main.fb.schema.json`, `lib/json/${code}/main.schema.json`]) {
      const { definitions } = JSON.parse(fs.readFileSync(path.join(root, at), 'utf8'));
      for (const [name, add] of Object.entries(ADDED[code])) for (const a of add) {
        const [id] = a.split(/[:=]/);
        assert.ok(models[code].enums.has(name) ? definitions[name]?.enum?.includes(id) : definitions[name]?.properties?.[id], `${at}: ${name}.${id}`);
      }
    }
  }

  // ---- e. Across releases, both ways.
  const subset = (old, neu, at) => {
    if (Array.isArray(old)) { assert.equal(old.length, neu.length, at); old.forEach((x, i) => subset(x, neu[i], `${at}[${i}]`)); }
    else if (old && typeof old === 'object') for (const k of Object.keys(old)) subset(old[k], neu[k], `${at}.${k}`);
    else assert.ok(Object.is(old, neu), `${PRIOR} reads ${at} as ${old}, not ${neu}`);
  };
  let crossed = 0;
  for (const code of CODES) {
    const Old = await import(pathToFileURL(path.join(priorRoot, `lib/js/${code}/main.js`)));
    for (const [name] of messages[code]) {
      const old = decode(code, wire[code][name], Old);
      subset(plain(old), plain(decode(code, wire[code][name])), `$${code} ${name}`);
      crossed += 1;
      if (name.startsWith('all')) continue; // these carry unions, which completeWithDefaults leaves out
      assert.deepStrictEqual(plain(decode(code, encode(code, old, Old))), completeWithDefaults(models[code], M[code], code, plain(old)), `$${code} ${name}: a ${PRIOR} record reads with every new field at its default`);
    }
  }

  // ---- f. FlatSQL: the appended fields are columns, though they follow nested ones.
  const db = await FlatSQL.open({ root: path.join(tmp, 'flatsql') });
  await db.registerSchema({ name: 'EXO', fileIdentifier: '$EXO', bfbs: binarySchema(flatc, await loadSchemaInput('EXO')) });
  for (const name of Object.keys(CASES.EXO)) result(await db.ingest('EXO', frame(new Uint8Array(wire.EXO[name]))));
  assert.deepEqual((await query(db, `SELECT PL_NAME, ODD_EVEN_SIGMA FROM EXO WHERE ARCHIVE_STATUS = ${M.EXO.exoDisposition.FALSE_POSITIVE}`)).rows, [[CASES.EXO.binary.PL_NAME, 14.2]], 'a query for false positives leaves the candidate out');
  assert.deepEqual((await query(db, 'SELECT PL_NAME FROM EXO WHERE TRANSIT_DEPTH_PPM > 1000 AND FALSE_POSITIVE_SCORE < 0.5')).rows, [[CASES.EXO.candidate.PL_NAME]]);
  await db.close();

  const cases = CODES.reduce((n, c) => n + Object.keys(CASES[c]).length, 0);
  console.log(`PASS sds-wave2: ${was.size} released types keep every slot; ${CODES.length} standards gain ${fields} fields, ${tables} tables, ${enums} enums and ${memberCount} members`);
  console.log(`  ${cases} cases, ${2 * CODES.length} empty and ${generated} generated records: ${copies} copies through C++ and Go encode to the same bytes; a dropped field is caught in both`);
  console.log(`  ${keys} JSON keys are IDL names; ${crossed} records read by the ${PRIOR} bindings; FlatSQL selects by ARCHIVE_STATUS; ${((Date.now() - started) / 1000).toFixed(1)} s`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
