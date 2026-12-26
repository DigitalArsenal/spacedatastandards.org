#!/usr/bin/env node
// One E2E for the append-only extensions of 1.387.0 on 13 standards (stack #4106, #4183, #4138, #4058, #4015,
// #3514, #4135, #4089, #3560, #3517): $GDI $FBL $SKI $SIT $SEN $RDO $EWR $ROC $BUS $LDM $HEL $NAV $ACR.
//
//   a. IDL against v1.386.0, all standards: no table field, enum member, union arm or struct is removed, moved or
//      retyped, and the 13 standards gain exactly the fields and members listed in ADDED;
//   b. records of real cases that together set every new field, and generated records that together carry every
//      member of every new or longer enum, go JS -> C++ -> Go -> JS through the generated bindings and encode to
//      the same bytes again; a copy that drops one field is caught, in C++ and in Go;
//   c. a record without the new fields, or with the new tables empty, reads their IDL defaults in every language;
//   d. JSON keys are the IDL names, and JSON -> binary gives the same record (flatc's own JSON prints 12 decimals);
//   e. the v1.386.0 bindings read the new bytes with every old field unchanged, and the new bindings read theirs;
//   f. the published JSON schemas carry every new field and member; FlatSQL selects events by EVENT_ORIGIN.
//
// The figures of the records are rounded public ones or made up for the test. None is a reference.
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
const PRIOR = 'v1.386.0';
const RUNTIME = 'v25.12.19+incompatible';

// ---- What 1.387.0 adds: table or enum -> the declarations after the last released one, in order.
const NUM = 'double=nan';
const ADDED = {
  GDI: {
    GDI: [`IMAGE_TIME_UNCERTAINTY_S:${NUM}`, 'EPOCH_SOURCE:gdiEpochMethod=UNSPECIFIED', `POSE_FIT_RMS_PX:${NUM}`, 'EPHEMERIS_REF:string'],
    gdiEpochMethod: ['UNSPECIFIED=0', 'ONBOARD_SHUTTER_LOG=1', 'TELEMETRY_SYNC=2', 'EPHEMERIS_LIMB_FIT=3', 'SOLAR_TERMINATOR_FIT=4', 'CLOUD_FEATURE_MATCH=5', 'MANUAL_ESTIMATE=6'],
  },
  FBL: {
    FBL: ['EVENT_ORIGIN:fblEventOriginClass=UNSPECIFIED', `PEAK_TIME_UNCERTAINTY_S:${NUM}`],
    fblEventOriginClass: ['UNSPECIFIED=0', 'METEORITIC_BOLIDE=1', 'ATMOSPHERIC_NUCLEAR_TEST=2', 'HIGH_ALTITUDE_TRANSIENT=3', 'UNIDENTIFIED_OPTICAL_FLASH=4'],
    fblSourceNetwork: ['HISTORICAL_FLASH_ARCHIVE=6', 'SEISMIC_OPTICAL_ARCHIVE=7'],
  },
  SKI: {
    SKI: ['WCS:SKIWcsProjection', 'RADIOMETRY:SKIRadiometry', 'PROVENANCE:PVN'],
    SKIWcsProjection: ['CTYPE1:string', 'CTYPE2:string', ...['CRVAL1_DEG', 'CRVAL2_DEG', 'CRPIX1', 'CRPIX2', 'CD1_1', 'CD1_2', 'CD2_1', 'CD2_2', 'CDELT1_DEG', 'CDELT2_DEG'].map((n) => `${n}:${NUM}`), 'RADESYS:string', `EQUINOX:${NUM}`],
    SKIRadiometry: ['PIXEL_UNIT:string', ...['ZERO_OFFSET', 'PHOTFLAM', 'PHOTPLAM_ANGSTROM', 'PIXAR_SR', 'PHOTMJSR', 'FLUXCONV'].map((n) => `${n}:${NUM}`)],
  },
  SIT: {
    SIT: ['DRY_DOCK_SPEC:SITDryDockSpec', 'INTEGRATION_BAY_COUNT:int32=-1'],
    SiteType: ['SIGINT_FACILITY=30', 'DF_ARRAY_SITE=31', 'NAVAL_SHIPYARD=32', 'DRY_DOCK=33'],
    sitDryDockKind: ['UNSPECIFIED=0', 'GRAVING_DOCK=1', 'FLOATING_DOCK=2', 'MARINE_RAILWAY=3', 'SHIP_LIFT=4', 'OTHER=5'],
    SITDryDockSpec: ['DOCK_KIND:sitDryDockKind=UNSPECIFIED', ...['BASIN_LENGTH_M', 'BASIN_BEAM_M', 'BASIN_DRAFT_M', 'CRANE_CAPACITY_TONNES'].map((n) => `${n}:${NUM}`)],
  },
  SEN: {
    SEN: ['ARRAY_GEOMETRY:SENArrayGeometry', 'RADAR_MODE:senRadarMode=UNSPECIFIED', 'ILLUMINATORS:[SENIlluminatorRef]', 'MOUNTING_CLASS:senMountingClass=UNSPECIFIED', 'PASSIVE_EMCON_ONLY:bool=false'],
    senArrayTopology: ['UNSPECIFIED=0', 'CDAA_CIRCULAR=1', 'LINEAR=2', 'PLANAR_AESA=3', 'ADCOCK_DF=4', 'PARABOLIC_DISH=5'],
    senPropagationMode: ['UNSPECIFIED=0', 'GROUNDWAVE=1', 'SKYWAVE_HF=2', 'LOS_VHF_UHF=3', 'SATCOM_DOWNLINK=4'],
    senRadarMode: ['UNSPECIFIED=0', 'ACTIVE_MONOSTATIC=1', 'PASSIVE_BISTATIC_PCL=2', 'PASSIVE_MULTISTATIC_PCL=3', 'PASSIVE_RF_ESM=4'],
    senIlluminatorKind: ['UNSPECIFIED=0', 'FM_BROADCAST=1', 'DAB_AUDIO=2', 'DVBT_TV=3', 'ATSC_TV=4', 'CELLULAR_4G_5G=5', 'GNSS=6', 'LEO_BROADBAND=7', 'GEO_SATCOM=8'],
    senMountingClass: ['UNSPECIFIED=0', 'FIXED_GROUND=1', 'MAST_TOWER=2', 'GROUND_VEHICLE=3', 'MARITIME_VESSEL=4', 'AIRCRAFT=5', 'UAS=6', 'SPACECRAFT=7'],
    SENArrayGeometry: ['TOPOLOGY:senArrayTopology=UNSPECIFIED', 'ELEMENT_COUNT:uint32', 'RING_COUNT:uint16', `ARRAY_DIAMETER_M:${NUM}`, `FREQ_MIN_MHZ:${NUM}`, `FREQ_MAX_MHZ:${NUM}`, 'PROPAGATION_MODES:[senPropagationMode]', `BEARING_SIGMA_DEG:${NUM}`, `ELEVATION_SIGMA_DEG:${NUM}`],
    SENIlluminatorRef: ['ILLUMINATOR_ID:string', 'KIND:senIlluminatorKind=UNSPECIFIED', ...['CENTER_FREQ_MHZ', 'BANDWIDTH_MHZ', 'LATITUDE_DEG', 'LONGITUDE_DEG', 'ALTITUDE_M', 'EIRP_DBW'].map((n) => `${n}:${NUM}`), 'NORAD_CAT_ID:uint32'],
  },
  RDO: {
    RDO: ['BISTATIC_RANGE_KM', 'BISTATIC_RANGE_RATE_KM_S', 'BISTATIC_BASELINE_KM'].map((n) => `${n}:${NUM}`).concat('ILLUMINATOR_ID:string', `ILLUMINATOR_FREQ_MHZ:${NUM}`, `MICRO_DOPPLER_BW_HZ:${NUM}`, 'IS_PASSIVE_BISTATIC:bool=false'),
  },
  EWR: {
    EWR: ['PASSIVE_SENSOR_SPEC:EWRPassiveSensorSpec', 'SENSOR_ID:string'],
    EWRContact: ['GEOLOCATION_FIX:EWRGeolocationFix'], // one fix per emitter
    ewrGeoFixMethod: ['UNSPECIFIED=0', 'AOA=1', 'TDOA=2', 'FDOA=3', 'HYBRID_AOA_TDOA=4'],
    EWRPassiveSensorSpec: [...['FREQ_MIN_MHZ', 'FREQ_MAX_MHZ', 'AZIMUTH_COVERAGE_DEG', 'BEARING_SIGMA_DEG', 'ELEVATION_SIGMA_DEG'].map((n) => `${n}:${NUM}`), 'PASSIVE_EMCON_ONLY:bool=true', 'MOUNTING_CLASS:string', 'ENVIRONMENTAL_RATING:string'],
    EWRGeolocationFix: ['BASELINE_NODE_IDS:[string]', 'FIX_METHOD:ewrGeoFixMethod=UNSPECIFIED', ...['LATITUDE_DEG', 'LONGITUDE_DEG', 'SEMI_MAJOR_M', 'SEMI_MINOR_M', 'ORIENTATION_DEG', 'PRI_US', 'PW_US'].map((n) => `${n}:${NUM}`), 'SCAN_TYPE:string'],
  },
  ROC: {
    ROC: ['HUMAN_RATED:bool=false', 'LAUNCH_ESCAPE_SYSTEM:ROCLaunchEscapeSystem', 'EQUIPMENT_BAY:ROCEquipmentBay'],
    rocEscapeType: ['UNSPECIFIED=0', 'TRACTOR_TOWER=1', 'PUSHER_INTEGRATED=2', 'EJECTION_SEAT=3'],
    ROCLaunchEscapeSystem: ['ESCAPE_TYPE:rocEscapeType=UNSPECIFIED', 'PROPELLANT_TYPE:string', `THRUST_KN:${NUM}`, 'PAD_ABORT_CAPABLE:bool=false', 'MAX_Q_ABORT_CAPABLE:bool=false', `JETTISON_ALTITUDE_KM:${NUM}`, `JETTISON_TIME_S:${NUM}`],
    ROCEquipmentBay: ['NAME:string', `MASS_KG:${NUM}`, `HEIGHT_M:${NUM}`, `DIAMETER_M:${NUM}`, 'AVIONICS_NOTES:string'],
  },
  BUS: {
    BUS: ['RECOVERY_SYSTEM:BUSRecoverySystem'],
    busRecoveryMode: ['UNSPECIFIED=0', 'OCEAN_SPLASHDOWN=1', 'LAND_PARACHUTE=2', 'RETROPROPULSIVE_LAND=3', 'RUNWAY_GLIDE=4'],
    BUSRecoverySystem: ['TOUCHDOWN_MODE:busRecoveryMode=UNSPECIFIED', 'DROGUE_CHUTE_COUNT:int16=-1', 'MAIN_CHUTE_COUNT:int16=-1', 'HAS_UPRIGHTING_SYSTEM:bool=false', 'UPRIGHTING_SYSTEM_NAME:string', 'MAX_SEA_STATE:int8=-1', 'HUMAN_QUALIFIED:bool=false'],
  },
  LDM: {
    LDM: ['INTEGRATION_FACILITY_ID:string', 'INTEGRATION_BAY_NAME:string', 'BAY_OCCUPIED_START:string', 'BAY_OCCUPIED_END:string', 'STACKING_MILESTONES:[LDMStackingMilestone]'],
    LDMStackingMilestone: ['NAME:string', 'EPOCH_UTC:string', 'COMPLETED:bool=false'],
  },
  HEL: {
    HEL: ['PLANETARY_ENVIRONMENT:HELPlanetaryEnvironment', 'HOP_DUTY_CYCLE:HELHopDutyCycle', 'ROTOR_CONFIGURATION:RotorType=MAIN'],
    RotorType: ['COAXIAL_OCTOCOPTER=6', 'MULTIROTOR_QUAD=7', 'MULTIROTOR_HEX=8', 'MULTIROTOR_OCTO=9'],
    helPowerKind: ['UNSPECIFIED=0', 'BATTERY_ONLY=1', 'SOLAR_BATTERY=2', 'RTG_BATTERY=3', 'FUEL_CELL=4'],
    HELPlanetaryEnvironment: ['CENTRAL_BODY:string', ...['SURFACE_GRAVITY_M_S2', 'ATMOSPHERIC_DENSITY_KG_M3', 'AMBIENT_PRESSURE_PA', 'AMBIENT_TEMP_K'].map((n) => `${n}:${NUM}`), 'GAS_COMPOSITION:string'],
    HELHopDutyCycle: ['POWER_SOURCE:helPowerKind=UNSPECIFIED', ...['RTG_THERMAL_W', 'RTG_ELECTRIC_W', 'BATTERY_CAPACITY_WH', 'RECHARGE_DURATION_HR', 'MAX_HOP_RANGE_KM', 'MAX_HOP_DURATION_MIN'].map((n) => `${n}:${NUM}`), 'ROTOR_COUNT:int16=-1', 'COAXIAL_PAIRS:int16=-1'],
  },
  NAV: {
    NAV: ['FLIGHT_DECK_STATE:NAVFlightDeckState'],
    navLaunchRecoveryCycle: ['UNSPECIFIED=0', 'CLOSED=1', 'LAUNCH_CYCLE=2', 'RECOVERY_CYCLE=3', 'CYCLIC_OPS=4', 'EMERGENCY_STOP=5'],
    navDeckCutawayMode: ['NONE=0', 'HANGAR_CUTAWAY=1', 'HALF_HULL_CUTAWAY=2', 'XRAY_DECKS=3'],
    NAVElevatorState: ['ELEVATOR_ID:string', 'POSITION_FRAC:float=nan', 'LOAD_AIRCRAFT_COUNT:int16=-1', 'OPERATIONAL:bool=true'],
    NAVFlightDeckState: [`DECK_LENGTH_M:${NUM}`, `DECK_BEAM_M:${NUM}`, 'CATAPULT_COUNT:int8=-1', 'ARRESTING_WIRE_COUNT:int8=-1', 'HAS_SKI_JUMP:bool=false', 'CYCLE_STATE:navLaunchRecoveryCycle=UNSPECIFIED', 'ELEVATORS:[NAVElevatorState]', 'AIR_WING_ON_DECK:int16=-1', 'AIR_WING_IN_HANGAR:int16=-1', 'CUTAWAY_MODE:navDeckCutawayMode=NONE'],
  },
  ACR: {
    ACR: ['UNMANNED:bool=false', 'CARRIER_CAPABLE:bool=false', 'MISSION_ROLES:[AircraftType]', 'LAUNCH_RECOVERY_MODE:acrLaunchRecoveryKind=UNSPECIFIED', 'AUTONOMY_PROFILE:ACRAutonomyProfile', 'AERIAL_REFUELING:ACRAerialRefuelingSpec'],
    acrLaunchRecoveryKind: ['UNSPECIFIED=0', 'CONVENTIONAL_RUNWAY=1', 'SHORT_TAKEOFF_VERTICAL_LANDING=2', 'VTOL_TAILSITTER=3', 'VTOL_TILTROTOR=4', 'CATAPULT_ARRESTOR_CARRIER=5', 'RAIL_OR_BOOSTER_LAUNCH=6'],
    acrAutonomyLevel: ['UNSPECIFIED=0', 'PILOTED=1', 'REMOTELY_PILOTED=2', 'SUPERVISED_AUTONOMOUS=3', 'FULL_DENIED_ENVIRONMENT_AUTONOMOUS=4'],
    acrRefuelingKind: ['UNSPECIFIED=0', 'PROBE_AND_DROGUE=1', 'FLYING_BOOM=2', 'DUAL_BOOM_AND_DROGUE=3'],
    ACRAutonomyProfile: ['AUTONOMY_LEVEL:acrAutonomyLevel=UNSPECIFIED', 'GPS_DENIED_CAPABLE:bool=false', 'COMMS_DENIED_CAPABLE:bool=false', 'STACK_NAME:string', ...['STOWED_LENGTH_M', 'STOWED_SPAN_M', 'STOWED_HEIGHT_M'].map((n) => `${n}:${NUM}`), 'INTERNAL_BAY_COUNT:int8=-1', `INTERNAL_BAY_PAYLOAD_KG:${NUM}`],
    ACRAerialRefuelingSpec: ['REFUELING_KIND:acrRefuelingKind=UNSPECIFIED', `MAX_FUEL_OFFLOAD_KG:${NUM}`, `OFFLOAD_RATE_KG_MIN:${NUM}`, 'RECEIVER_COMPATIBILITY:[string]', 'PROPULSION_ENGINE_REF:string'],
  },
};
const CODES = Object.keys(ADDED);
const M = Object.fromEntries(await Promise.all(CODES.map(async (c) => [c, await import(`../../lib/js/${c}/main.js`)])));

// ---- The records. make() refuses a name the binding does not have.
const make = (code, table, fields) => {
  const t = new M[code][`${table}T`]();
  for (const k of Object.keys(fields)) assert.ok(k in t, `${table}.${k} is a field`);
  return Object.assign(t, fields);
};
const pvn = (code, sourceId, kind = 'Observation') => make(code, 'PVN', { SOURCE_ID: sourceId, SOURCE_KIND: M[code].pvnSourceKind[kind], LICENSE_CLASS: M[code].pvnLicenseClass.CiteOnly });

// Bistatic geometry in a local frame, km: illuminator, receiver, a drone and its velocity in km/s.
const C_KM_S = 299792.458;
const tx = [0, 0, 0.3], rx = [30, 0, 0.05], drone = [18, 9, 0.12], droneVelocity = [0.012, -0.02, 0];
const minus = (a, b) => a.map((v, i) => v - b[i]);
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const norm = (a) => Math.hypot(...a);
const baseline = norm(minus(rx, tx));
const pathAt = (t) => { const p = drone.map((v, i) => v + droneVelocity[i] * t); return norm(minus(p, tx)) + norm(minus(p, rx)); };
const pathRate = dot(droneVelocity, minus(drone, tx)) / norm(minus(drone, tx)) + dot(droneVelocity, minus(drone, rx)) / norm(minus(drone, rx));

const { SiteType, sitDryDockKind } = M.SIT;
const { senArrayTopology, senPropagationMode, senRadarMode, senIlluminatorKind, senMountingClass } = M.SEN;
const illuminator = (id, kind, mhz, bandwidth, more) => make('SEN', 'SENIlluminatorRef', { ILLUMINATOR_ID: id, KIND: senIlluminatorKind[kind], CENTER_FREQ_MHZ: mhz, BANDWIDTH_MHZ: bandwidth, ...more });
const escapeSystem = (code) => make(code, 'ROCLaunchEscapeSystem', {
  ESCAPE_TYPE: M[code].rocEscapeType.TRACTOR_TOWER, PROPELLANT_TYPE: 'SOLID', THRUST_KN: 2000, PAD_ABORT_CAPABLE: true, MAX_Q_ABORT_CAPABLE: true, JETTISON_ALTITUDE_KM: 62.5, JETTISON_TIME_S: 165,
});
const crewLauncher = (code) => make(code, 'ROC', {
  NAME: 'HLVM3', FAMILY: 'LVM3', VARIANT: 'G1', HUMAN_RATED: true, LAUNCH_ESCAPE_SYSTEM: escapeSystem(code),
  STAGES: ['HS200', 'L110', 'C32'].map((fuel, i) => make(code, 'STAGE', { STAGE_NUMBER: i + 1, FUEL_TYPE: fuel })),
  EQUIPMENT_BAY: make(code, 'ROCEquipmentBay', { NAME: 'Equipment bay', MASS_KG: 850, HEIGHT_M: 1.1, DIAMETER_M: 4, AVIONICS_NOTES: 'Two redundant guidance chains' }),
});

const CASES = {
  GDI: { // #4106: an Apollo 8 frame whose capture time was worked out afterwards
    apollo8: make('GDI', 'GDI', { ID: 'apollo-8/2650', NAME: 'Apollo 8 Hasselblad frame 2650', IMAGE_TIME: '1968-12-27T07:30:17Z', IMAGE_TIME_UNCERTAINTY_S: 90,
      EPOCH_SOURCE: M.GDI.gdiEpochMethod.EPHEMERIS_LIMB_FIT, POSE_FIT_RMS_PX: 1.75, EPHEMERIS_REF: 'apollo-8/post-flight-trajectory/transearth' }),
  },
  FBL: { // #4106: a test of 1968 and a meteor of 2013 are told apart by EVENT_ORIGIN
    lopNur: make('FBL', 'FBL', { EVENT_ID: 'archive:1968-12-27:lop-nur', NETWORK: M.FBL.fblSourceNetwork.HISTORICAL_FLASH_ARCHIVE, NETWORK_NAME: 'Historical test catalogue', PEAK_TIME_UTC: '1968-12-27T07:30:00Z',
      LATITUDE_DEG: 40.7, LONGITUDE_DEG: 89.8, HAS_LOCATION: true, EVENT_ORIGIN: M.FBL.fblEventOriginClass.ATMOSPHERIC_NUCLEAR_TEST, PEAK_TIME_UNCERTAINTY_S: 1.5, PROVENANCE: pvn('FBL', 'historical-test-catalogue', 'Reference') }),
    chelyabinsk: make('FBL', 'FBL', { EVENT_ID: 'cneos:2013-02-15T03:20:33Z', NETWORK: M.FBL.fblSourceNetwork.CNEOS_BOLIDE, PEAK_TIME_UTC: '2013-02-15T03:20:33Z',
      LATITUDE_DEG: 54.8, LONGITUDE_DEG: 61.1, HAS_LOCATION: true, IMPACT_ENERGY_KT: 440, HAS_IMPACT_ENERGY: true, EVENT_ORIGIN: M.FBL.fblEventOriginClass.METEORITIC_BOLIDE, PROVENANCE: pvn('FBL', 'cneos-fireball') }),
  },
  SKI: { // #4183: NGC 253 from three archives, each with the calibration its own keywords give
    hubble: make('SKI', 'SKI', { ID: 'ngc-253/hst', FRAME_WIDTH_PIXELS: 2, FRAME_HEIGHT_PIXELS: 2, BANDS: [make('SKI', 'SKIBand', { WAVELENGTH_UM: 0.592, SCALE_FACTOR: 0.001, VALUES: [0, 1, 40000, 65535] })],
      WCS: make('SKI', 'SKIWcsProjection', { CTYPE1: 'RA---TAN', CTYPE2: 'DEC--TAN', CRVAL1_DEG: 11.888, CRVAL2_DEG: -25.2882, CRPIX1: 1.5, CRPIX2: 1.5, CD1_1: -1.2e-5, CD1_2: 7e-6, CD2_1: 7e-6, CD2_2: 1.2e-5, RADESYS: 'ICRS' }),
      RADIOMETRY: make('SKI', 'SKIRadiometry', { PIXEL_UNIT: 'electron/s', ZERO_OFFSET: -0.25, PHOTFLAM: 7.8e-20, PHOTPLAM_ANGSTROM: 5921.9 }), PROVENANCE: pvn('SKI', 'mast-hst') }),
    spitzer: make('SKI', 'SKI', { ID: 'ngc-253/spitzer', WCS: make('SKI', 'SKIWcsProjection', { CTYPE1: 'RA---TAN', CTYPE2: 'DEC--TAN', CRVAL1_DEG: 11.888, CRVAL2_DEG: -25.2882, CRPIX1: 600, CRPIX2: 600, CDELT1_DEG: -1.6667e-4, CDELT2_DEG: 1.6667e-4, RADESYS: 'FK5', EQUINOX: 2000 }),
      RADIOMETRY: make('SKI', 'SKIRadiometry', { PIXEL_UNIT: 'MJy/sr', FLUXCONV: 0.1088 }), PROVENANCE: pvn('SKI', 'irsa-spitzer') }),
    webb: make('SKI', 'SKI', { ID: 'ngc-253/jwst', RADIOMETRY: make('SKI', 'SKIRadiometry', { PIXEL_UNIT: 'MJy/sr', PIXAR_SR: 2.29e-14, PHOTMJSR: 2.1 }), PROVENANCE: pvn('SKI', 'mast-jwst') }),
  },
  SIT: { // #4138 and #4058
    bejucal: make('SIT', 'SIT', { ID: 'site/bejucal', NAME: 'Bejucal', SITE_TYPE: SiteType.SIGINT_FACILITY, LATITUDE: 22.875, LONGITUDE: -82.375 }),
    bejucalArray: make('SIT', 'SIT', { ID: 'site/bejucal/array', NAME: 'Bejucal circular array', SITE_TYPE: SiteType.DF_ARRAY_SITE, LATITUDE: 22.875, LONGITUDE: -82.375 }),
    norfolk: make('SIT', 'SIT', { ID: 'site/norfolk-naval-shipyard', NAME: 'Norfolk Naval Shipyard', SITE_TYPE: SiteType.NAVAL_SHIPYARD, LATITUDE: 36.8125, LONGITUDE: -76.296875 }),
    norfolkDock: make('SIT', 'SIT', { ID: 'site/norfolk-naval-shipyard/dry-dock-8', NAME: 'Dry Dock 8', SITE_TYPE: SiteType.DRY_DOCK,
      DRY_DOCK_SPEC: make('SIT', 'SITDryDockSpec', { DOCK_KIND: sitDryDockKind.GRAVING_DOCK, BASIN_LENGTH_M: 332.8, BASIN_BEAM_M: 45.7, BASIN_DRAFT_M: 12.8, CRANE_CAPACITY_TONNES: 50 }) }),
    assembly: make('SIT', 'SIT', { ID: 'site/sdsc-shar/svab', NAME: 'Second Vehicle Assembly Building', SITE_TYPE: SiteType.INTEGRATION_FACILITY, INTEGRATION_BAY_COUNT: 1 }),
  },
  SEN: { // #4138, #4015 and #3514
    circularArray: make('SEN', 'SEN', { ID: 'sensor/bejucal-cdaa', SITE_ID: 'site/bejucal/array', MOUNTING_CLASS: senMountingClass.FIXED_GROUND, PASSIVE_EMCON_ONLY: true, RADAR_MODE: senRadarMode.PASSIVE_RF_ESM,
      ARRAY_GEOMETRY: make('SEN', 'SENArrayGeometry', { TOPOLOGY: senArrayTopology.CDAA_CIRCULAR, ELEMENT_COUNT: 96, RING_COUNT: 2, ARRAY_DIAMETER_M: 175, FREQ_MIN_MHZ: 3, FREQ_MAX_MHZ: 30, PROPAGATION_MODES: [senPropagationMode.GROUNDWAVE, senPropagationMode.SKYWAVE_HF], BEARING_SIGMA_DEG: 0.5, ELEVATION_SIGMA_DEG: 2 }) }),
    passiveRadar: make('SEN', 'SEN', { ID: 'sensor/venue-pcl', MOUNTING_CLASS: senMountingClass.MAST_TOWER, PASSIVE_EMCON_ONLY: true, RADAR_MODE: senRadarMode.PASSIVE_MULTISTATIC_PCL,
      ILLUMINATORS: [
        illuminator('fm/98.7', 'FM_BROADCAST', 98.7, 0.2, { LATITUDE_DEG: 34.2, LONGITUDE_DEG: -118.1, ALTITUDE_M: 1740, EIRP_DBW: 47 }), illuminator('dab/5c', 'DAB_AUDIO', 178.352, 1.536), illuminator('dvbt/34', 'DVBT_TV', 578, 7.6),
        illuminator('atsc/36', 'ATSC_TV', 605, 6), illuminator('cell/b41', 'CELLULAR_4G_5G', 2593, 100), illuminator('gps/l1', 'GNSS', 1575.42, 2.046, { NORAD_CAT_ID: 24876 }),
        illuminator('leo/ku', 'LEO_BROADBAND', 11325, 240, { NORAD_CAT_ID: 44713 }), illuminator('geo/c', 'GEO_SATCOM', 3960, 36, { NORAD_CAT_ID: 28884 }),
      ] }),
    tacticalEsm: make('SEN', 'SEN', { ID: 'sensor/esm-mast-1', MOUNTING_CLASS: senMountingClass.GROUND_VEHICLE, PASSIVE_EMCON_ONLY: true, RADAR_MODE: senRadarMode.PASSIVE_RF_ESM }),
  },
  RDO: { // #4015: a drone that transmits nothing, seen by the echo of an FM station
    silentDrone: make('RDO', 'RDO', { ID: 'obs/1', OB_TIME: '2026-12-26T18:00:00Z', ID_SENSOR: 'sensor/venue-pcl', BISTATIC_RANGE_KM: pathAt(0) - baseline, BISTATIC_RANGE_RATE_KM_S: pathRate, BISTATIC_BASELINE_KM: baseline,
      ILLUMINATOR_ID: 'fm/98.7', ILLUMINATOR_FREQ_MHZ: 98.7, MICRO_DOPPLER_BW_HZ: 85, IS_PASSIVE_BISTATIC: true }),
  },
  EWR: { // #3514: a small passive receiver, and a suite that also transmits
    passive: make('EWR', 'EWR', { SENSOR_ID: 'sensor/esm-mast-1', ESM_ACTIVE: true, EPOCH: '2026-12-26T18:00:00Z',
      PASSIVE_SENSOR_SPEC: make('EWR', 'EWRPassiveSensorSpec', { FREQ_MIN_MHZ: 2000, FREQ_MAX_MHZ: 18000, AZIMUTH_COVERAGE_DEG: 360, BEARING_SIGMA_DEG: 2, ELEVATION_SIGMA_DEG: 5, MOUNTING_CLASS: 'mast, vehicle, vessel or UAS', ENVIRONMENTAL_RATING: 'all climates' }),
      TYPED_CONTACTS: [
        make('EWR', 'EWRContact', { CONTACT_ID: 'contact/1', CATEGORY: M.EWR.ThreatCategory.NAVIGATION, FREQUENCY_MHZ: 9410, BEARING_DEG: 47.5,
          GEOLOCATION_FIX: make('EWR', 'EWRGeolocationFix', { BASELINE_NODE_IDS: ['sensor/esm-mast-1', 'sensor/esm-mast-2', 'sensor/esm-mast-3'], FIX_METHOD: M.EWR.ewrGeoFixMethod.HYBRID_AOA_TDOA, LATITUDE_DEG: 57.7, LONGITUDE_DEG: 11.9, SEMI_MAJOR_M: 120, SEMI_MINOR_M: 35, ORIENTATION_DEG: 62, PRI_US: 1000, PW_US: 0.8, SCAN_TYPE: 'CIRCULAR' }) }),
        make('EWR', 'EWRContact', { CONTACT_ID: 'contact/2', BEARING_DEG: 210 }), // a bearing alone is no fix
      ] }),
    transmitting: make('EWR', 'EWR', { ECM_ACTIVE: true, PASSIVE_SENSOR_SPEC: make('EWR', 'EWRPassiveSensorSpec', { PASSIVE_EMCON_ONLY: false }) }),
  },
  ROC: { gaganyaan: crewLauncher('ROC') }, // #4135
  BUS: {
    crewModule: make('BUS', 'BUS', { ID: 'bus/gaganyaan-crew-module', NAME: 'Gaganyaan crew module', RECOVERY_SYSTEM: make('BUS', 'BUSRecoverySystem', {
      TOUCHDOWN_MODE: M.BUS.busRecoveryMode.OCEAN_SPLASHDOWN, DROGUE_CHUTE_COUNT: 2, MAIN_CHUTE_COUNT: 3, HAS_UPRIGHTING_SYSTEM: true, UPRIGHTING_SYSTEM_NAME: 'CMUS', MAX_SEA_STATE: 3, HUMAN_QUALIFIED: true }) }),
  },
  LDM: {
    gaganyaanG1: make('LDM', 'LDM', { MISSION_NAME: 'Gaganyaan G1', AGENCY_NAME: 'ISRO', ROCKET_CONFIGURATION: crewLauncher('LDM'), INTEGRATION_FACILITY_ID: 'site/sdsc-shar/svab', INTEGRATION_BAY_NAME: 'SVAB bay 1',
      BAY_OCCUPIED_START: '2026-10-01T00:00:00Z', BAY_OCCUPIED_END: '2027-02-15T00:00:00Z',
      STACKING_MILESTONES: [['HS200 strap-ons stacked', '2026-10-12T00:00:00Z', true], ['L110 stacked', '2026-11-20T00:00:00Z', true], ['C32 stacked', '2027-01-10T00:00:00Z', false]].map(([NAME, EPOCH_UTC, COMPLETED]) => make('LDM', 'LDMStackingMilestone', { NAME, EPOCH_UTC, COMPLETED })) }),
  },
  HEL: { // #4089: Dragonfly on Titan
    dragonfly: make('HEL', 'HEL', {
      PLANETARY_ENVIRONMENT: make('HEL', 'HELPlanetaryEnvironment', { CENTRAL_BODY: 'TITAN', SURFACE_GRAVITY_M_S2: 1.352, ATMOSPHERIC_DENSITY_KG_M3: 5.4, AMBIENT_PRESSURE_PA: 146700, AMBIENT_TEMP_K: 94, GAS_COMPOSITION: 'N2 0.95, CH4 0.05' }),
      HOP_DUTY_CYCLE: make('HEL', 'HELHopDutyCycle', { POWER_SOURCE: M.HEL.helPowerKind.RTG_BATTERY, RTG_THERMAL_W: 2000, RTG_ELECTRIC_W: 110, BATTERY_CAPACITY_WH: 13400, RECHARGE_DURATION_HR: 192, MAX_HOP_RANGE_KM: 8, MAX_HOP_DURATION_MIN: 30, ROTOR_COUNT: 8, COAXIAL_PAIRS: 4 }),
      ROTOR_CONFIGURATION: M.HEL.RotorType.COAXIAL_OCTOCOPTER }),
  },
  NAV: { // #4058: a carrier with catapults, and one with a ski jump
    catapults: make('NAV', 'NAV', { HULL: 'CVN', VESSEL_TYPE: M.NAV.VesselType.CARRIER, FLIGHT_DECK_STATE: make('NAV', 'NAVFlightDeckState', { DECK_LENGTH_M: 332.8, DECK_BEAM_M: 76.8, CATAPULT_COUNT: 4, ARRESTING_WIRE_COUNT: 3, CYCLE_STATE: M.NAV.navLaunchRecoveryCycle.CYCLIC_OPS,
      ELEVATORS: [['1', 0, 0, true], ['2', 0.5, 2, true], ['3', 1, 1, true], ['4', 0, 0, false]].map(([ELEVATOR_ID, POSITION_FRAC, LOAD_AIRCRAFT_COUNT, OPERATIONAL]) => make('NAV', 'NAVElevatorState', { ELEVATOR_ID, POSITION_FRAC, LOAD_AIRCRAFT_COUNT, OPERATIONAL })),
      AIR_WING_ON_DECK: 42, AIR_WING_IN_HANGAR: 24, CUTAWAY_MODE: M.NAV.navDeckCutawayMode.HANGAR_CUTAWAY }) }),
    skiJump: make('NAV', 'NAV', { FLIGHT_DECK_STATE: make('NAV', 'NAVFlightDeckState', { CATAPULT_COUNT: 0, ARRESTING_WIRE_COUNT: 3, HAS_SKI_JUMP: true, CYCLE_STATE: M.NAV.navLaunchRecoveryCycle.CLOSED }) }),
  },
  ACR: { // #3560 and #3517
    xBat: make('ACR', 'ACR', { UNMANNED: true, MISSION_ROLES: [M.ACR.AircraftType.FIGHTER, M.ACR.AircraftType.UAV], LAUNCH_RECOVERY_MODE: M.ACR.acrLaunchRecoveryKind.VTOL_TAILSITTER,
      AUTONOMY_PROFILE: make('ACR', 'ACRAutonomyProfile', { AUTONOMY_LEVEL: M.ACR.acrAutonomyLevel.FULL_DENIED_ENVIRONMENT_AUTONOMOUS, GPS_DENIED_CAPABLE: true, COMMS_DENIED_CAPABLE: true, STACK_NAME: 'Hivemind', STOWED_LENGTH_M: 7.9, STOWED_SPAN_M: 4.3, STOWED_HEIGHT_M: 1.4, INTERNAL_BAY_COUNT: 2, INTERNAL_BAY_PAYLOAD_KG: 907 }) }),
    mq25: make('ACR', 'ACR', { UNMANNED: true, CARRIER_CAPABLE: true, MISSION_ROLES: [M.ACR.AircraftType.TANKER, M.ACR.AircraftType.UAV], LAUNCH_RECOVERY_MODE: M.ACR.acrLaunchRecoveryKind.CATAPULT_ARRESTOR_CARRIER,
      AERIAL_REFUELING: make('ACR', 'ACRAerialRefuelingSpec', { REFUELING_KIND: M.ACR.acrRefuelingKind.PROBE_AND_DROGUE, MAX_FUEL_OFFLOAD_KG: 6800, OFFLOAD_RATE_KG_MIN: 680, RECEIVER_COMPATIBILITY: ['F/A-18E/F', 'EA-18G', 'F-35C'], PROPULSION_ENGINE_REF: 'AE 3007N' }) }),
  },
};
// The smallest record of each standard, with none of the new fields.
const bare = (code) => make(code, code, code === 'FBL' ? { EVENT_ID: 'bare', PEAK_TIME_UTC: '2026-01-01T00:00:00Z', PROVENANCE: pvn('FBL', 'bare') } : {});
/** The bare record with every table that 1.387.0 adds or extends present and empty. */
const hollow = (code, model, table = code) => {
  const record = table === code ? bare(code) : make(code, table, {});
  for (const f of model.tables.get(table).fields) {
    if (kindOf(model, f.elem) !== 'table' || !Object.values(ADDED).some((add) => f.elem in add)) continue;
    const inner = hollow(code, model, f.elem);
    record[f.name] = f.vector ? [inner] : inner;
  }
  return record;
};

// ---- Helpers.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-wave1-'));
const run = (cmd, args, cwd = tmp) => promisify(execFile)(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 })
  .then((r) => r.stdout, (e) => { throw new Error(`${cmd} ${args.slice(0, 6).join(' ')}: ${String(e.stderr || e.message).slice(-3000)}`); });
const pool = async (items, width, work) => {
  const queue = [...items];
  await Promise.all(Array.from({ length: width }, async () => { while (queue.length) await work(queue.shift()); }));
};
const encode = (code, record, L = M[code]) => {
  const b = new flatbuffers.Builder(1024);
  L[code][`finish${code}Buffer`](b, record.pack(b));
  return b.asUint8Array().slice();
};
const decode = (code, bytes, L = M[code]) => L[code][`getRootAs${code}`](new flatbuffers.ByteBuffer(new Uint8Array(bytes))).unpack();
const plain = (v) => (Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, plain(x)])) : v);
const same = (a, b, message) => assert.equal(Buffer.compare(Buffer.from(a), Buffer.from(b)), 0, message);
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
  let fields = 0, tables = 0, enums = 0, members = 0;
  for (const code of CODES) {
    for (const [name, add] of Object.entries(ADDED[code])) {
      const from = was.get(name)?.length ?? 0;
      assert.deepEqual(now.get(name)?.slice(from, from + add.length), add, `$${code} ${name}: the additions of 1.387.0, in order`);
      if (nowAll.enums.has(name)) { members += add.length; enums += from ? 0 : 1; } else { fields += add.length; tables += from ? 0 : 1; }
      for (const f of nowAll.tables.get(name)?.fields.slice(from) ?? []) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${name}.${f.name}: UPPER_SNAKE_CASE`);
        assert.notEqual(f.name.replaceAll('_', '').toLowerCase(), f.elem.toLowerCase(), `${name}.${f.name}: the type does not carry the field's name`);
      }
      if (nowAll.enums.has(name)) for (const m of nowAll.enums.get(name).members) assert.ok(!['MIN', 'MAX'].includes(m.name.toUpperCase()), `${name}.${m.name}: not reserved`);
    }
    const versionOf = (dir) => fs.readFileSync(path.join(dir, code, 'main.fbs'), 'utf8').match(/^\/\/ Version: (\d+)\.(\d+)\.(\d+)$/m).slice(1).map(Number);
    const [v, w] = [versionOf(schemaRoot), versionOf(path.join(priorRoot, 'schema'))];
    assert.ok(v[0] === w[0] && (v[1] > w[1] || (v[1] === w[1] && v[2] > w[2])), `$${code}: version ${w.join('.')} -> ${v.join('.')}`);
  }

  // ---- The messages: the cases, a bare record, and generated records that step through every enum member.
  const models = Object.fromEntries(CODES.map((c) => [c, parseIdl(schemaRoot, c)]));
  const messages = {};
  let generated = 0;
  for (const code of CODES) {
    const model = models[code];
    messages[code] = [...Object.entries(CASES[code]), ['bare', bare(code)], ['hollow', hollow(code, model)]];
    const seen = new Set(), used = new Map();
    for (const record of Object.values(CASES[code])) walk(model, code, record, (table, f, v) => { if (!isDefault(model, f, v)) seen.add(`${table}.${f.name}`); });
    for (const [name] of Object.entries(ADDED[code])) for (const f of model.tables.get(name)?.fields ?? []) {
      if (isNewField(name, f.name)) assert.ok(seen.has(`${name}.${f.name}`), `$${code}: a case sets ${name}.${f.name}`);
    }
    const own = Object.keys(ADDED[code]).filter((n) => model.enums.has(n));
    const steps = Math.max(2, ...own.map((n) => model.enums.get(n).members.length));
    for (let step = 1; step <= steps; step += 1) { messages[code].push([`all${step}`, populate(model, M[code], code, new Set(), { n: step })]); generated += 1; }
    for (const [, record] of messages[code]) walk(model, code, record, (_t, f, v) => { if (own.includes(f.elem)) for (const x of f.vector ? v : [v]) used.set(`${f.elem}=${x}`, true); });
    for (const name of own) for (const m of model.enums.get(name).members) {
      assert.equal(M[code][name][m.name], m.value, `${name}.${m.name} in the binding`);
      // No field of $HEL has the type RotorType: MAIN_ROTOR and TAIL_ROTOR are strings.
      if (name !== 'RotorType') assert.ok(used.has(`${name}=${m.value}`), `$${code}: a record carries ${name}.${m.name}`);
    }
  }

  // ---- b. JS -> C++ -> Go -> JS. One C++ program per standard, one Go program for all.
  const go = JSON.parse(await run('go', ['mod', 'download', '-json', `github.com/google/flatbuffers@${RUNTIME}`]));
  const include = process.env.FLATBUFFERS_INCLUDE || path.join(go.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers');
  const control = { code: 'ACR', cpp: 'x.add_CARRIER_CAPABLE(s->CARRIER_CAPABLE());', go: 'ACRAddCARRIER_CAPABLE(b, s.CARRIER_CAPABLE())' };
  const drop = (source, line) => { assert.ok(source.includes(line), `the control finds ${line}`); return source.replace(line, ''); };
  const jobs = [...CODES.map((code) => ({ code, tag: code })), { code: control.code, tag: 'control', control: true }];
  const file = (tag, name, leg) => path.join(tmp, `${tag}.${name}.${leg}`);
  fs.writeFileSync(path.join(tmp, 'go.mod'), `module wave1\n\ngo 1.21\n\nrequire github.com/google/flatbuffers ${RUNTIME}\n`);
  for (const job of jobs) {
    const model = models[job.code];
    const populated = closure(model, job.code, { arms: allArms });
    let cpp = cppCopySource({ model, root: job.code, include: `${job.code}/main_generated.h`, populated });
    let goSource = goCopySource({ model, root: job.code, pkg: job.code, populated });
    if (job.control) { cpp = drop(cpp, control.cpp); goSource = drop(goSource, control.go); }
    for (const [name, record] of messages[job.code]) fs.writeFileSync(file(job.tag, name, 'js'), encode(job.code, record));
    fs.writeFileSync(path.join(tmp, `${job.tag}.cpp`), cpp);
    fs.cpSync(path.join(root, 'lib/go', job.code), path.join(tmp, job.tag), { recursive: true });
    fs.writeFileSync(path.join(tmp, job.tag, 'wire_e2e.go'), goSource);
    // The control's Go copy reads the JS bytes, so that each language is caught by itself.
    fs.writeFileSync(path.join(tmp, `${job.tag}.pairs`), messages[job.code].flatMap(([n]) => [file(job.tag, n, job.control ? 'js' : 'cpp.fb'), file(job.tag, n, 'go.fb')]).join('\n'));
  }
  fs.mkdirSync(path.join(tmp, 'all'));
  fs.writeFileSync(path.join(tmp, 'all/main.go'), ['package main', 'import (', ' "os"', ' "strings"', ...jobs.map((j) => ` p${j.tag} "wave1/${j.tag}"`), ')',
    'func pairs(tag string) []string { b, err := os.ReadFile(tag + ".pairs"); if err != nil { panic(err) }; return strings.Split(string(b), "\\n") }',
    'func main() {', ...jobs.map((j) => ` p${j.tag}.WireE2E(pairs("${j.tag}"))`), '}', ''].join('\n'));
  await Promise.all([
    run('go', ['build', '-mod=mod', '-o', 'copy-go', './all']),
    pool(jobs, 5, async ({ code, tag }) => {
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
    const back = decode('ACR', fs.readFileSync(file('control', 'mq25', leg)));
    assert.equal(back.CARRIER_CAPABLE, false);
    assert.throws(() => assert.deepStrictEqual(back, CASES.ACR.mq25), `a field dropped on the way through ${leg} is caught`);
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
  const dished = decode('RDO', wire.RDO.silentDrone), pcl = decode('SEN', wire.SEN.passiveRadar);
  assert.equal(dished.ID_SENSOR, pcl.ID);
  assert.ok(pcl.ILLUMINATORS.some((i) => i.ILLUMINATOR_ID === dished.ILLUMINATOR_ID && i.CENTER_FREQ_MHZ === dished.ILLUMINATOR_FREQ_MHZ), '$RDO names an illuminator of its $SEN');
  assert.ok(Math.abs((pathAt(0.5) - pathAt(-0.5)) - dished.BISTATIC_RANGE_RATE_KM_S) < 1e-7, 'the range rate is the derivative of the path');
  const dopplerHz = (-dished.BISTATIC_RANGE_RATE_KM_S / C_KM_S) * dished.ILLUMINATOR_FREQ_MHZ * 1e6;
  assert.equal(Math.sign(dopplerHz), pathRate < 0 ? 1 : -1, 'a shrinking path raises the frequency');
  const esm = decode('EWR', wire.EWR.passive);
  assert.ok(Object.values(CASES.SEN).some((s) => s.ID === esm.SENSOR_ID && s.PASSIVE_EMCON_ONLY), '$EWR names its $SEN');
  assert.equal(esm.TYPED_CONTACTS[1].GEOLOCATION_FIX, null, 'a contact without a fix has none');
  assert.equal(decode('LDM', wire.LDM.gaganyaanG1).INTEGRATION_FACILITY_ID, CASES.SIT.assembly.ID, '$LDM names the $SIT that stacks it');
  assert.equal(CASES.SEN.circularArray.SITE_ID, CASES.SIT.bejucalArray.ID);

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
      // JSON written by a program keeps every digit. flatc's own JSON prints 12 decimals, so PHOTFLAM and PIXAR_SR become 0 there.
      const stated = JSON.stringify(record, (_k, v) => (v === null || Number.isNaN(v) ? undefined : typeof v === 'bigint' ? Number(v) : v));
      assert.deepStrictEqual(fromJson(stated), record, `$${code} ${name}: JSON -> binary`);
      const printed = (v) => (typeof v === 'number' ? Number(v.toFixed(12)) : Array.isArray(v) ? v.map(printed) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, printed(x)])) : v);
      assert.deepEqual(fromJson(json), printed(record), `$${code} ${name}: binary -> JSON of flatc -> binary, to 12 decimals`);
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

  // ---- f. FlatSQL: the appended fields are columns, though they follow a nested one.
  const db = await FlatSQL.open({ root: path.join(tmp, 'flatsql') });
  await db.registerSchema({ name: 'FBL', fileIdentifier: '$FBL', bfbs: binarySchema(flatc, await loadSchemaInput('FBL')) });
  for (const name of Object.keys(CASES.FBL)) result(await db.ingest('FBL', frame(new Uint8Array(wire.FBL[name]))));
  const meteors = await query(db, `SELECT EVENT_ID FROM FBL WHERE EVENT_ORIGIN = ${M.FBL.fblEventOriginClass.METEORITIC_BOLIDE}`);
  assert.deepEqual(meteors.rows, [[CASES.FBL.chelyabinsk.EVENT_ID]], 'a query for meteors leaves the test out');
  assert.deepEqual((await query(db, "SELECT PEAK_TIME_UNCERTAINTY_S FROM FBL WHERE EVENT_ID LIKE 'archive:%'")).rows, [[1.5]]);
  await db.close();

  const cases = CODES.reduce((n, c) => n + Object.keys(CASES[c]).length, 0);
  console.log(`PASS sds-wave1: ${was.size} released types keep every slot; 13 standards gain ${fields} fields, ${tables} tables, ${enums} enums and ${members} members`);
  console.log(`  ${cases} cases, ${2 * CODES.length} empty and ${generated} generated records: ${copies} copies through C++ and Go encode to the same bytes; a dropped field is caught in both`);
  console.log(`  ${keys} JSON keys are IDL names; ${crossed} records read by the ${PRIOR} bindings; FlatSQL selects by EVENT_ORIGIN; ${((Date.now() - started) / 1000).toFixed(1)} s`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
