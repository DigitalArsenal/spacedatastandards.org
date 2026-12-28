import * as flatbuffers from 'flatbuffers';
import { BLTZone, BLTZoneT } from './BLTZone.js';
import { PVN, PVNT } from './PVN.js';
import { bltDetonationKind } from './bltDetonationKind.js';
/**
 * Blast and Detonation Phenomenology ($BLT)
 */
export declare class BLT implements flatbuffers.IUnpackableObject<BLTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BLT;
    static getRootAsBLT(bb: flatbuffers.ByteBuffer, obj?: BLT): BLT;
    static getSizePrefixedRootAsBLT(bb: flatbuffers.ByteBuffer, obj?: BLT): BLT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique identifier for this detonation event.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * True when this event is from a simulation, study, or exercise.
     */
    NOTIONAL(): boolean;
    /**
     * Physical detonation class and burst regime.
     */
    DETONATION_KIND(): bltDetonationKind;
    /**
     * Detonation epoch in ISO 8601 UTC format.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Ground zero geodetic latitude, WGS-84 degrees north. NaN when not stated.
     */
    LATITUDE_DEG(): number;
    /**
     * Ground zero geodetic longitude, WGS-84 degrees east. NaN when not stated.
     */
    LONGITUDE_DEG(): number;
    /**
     * Height of burst above local terrain surface, m (0 = surface burst, negative = subsurface). NaN when not stated.
     */
    BURST_HEIGHT_M(): number;
    /**
     * Local terrain elevation at ground zero above WGS-84 ellipsoid, m. NaN when not stated.
     */
    TERRAIN_ELEVATION_M(): number;
    /**
     * Explosive yield in kilotons TNT equivalent (1 kt = 4.184e12 J). NaN when not stated.
     */
    YIELD_KT(): number;
    /**
     * TNT-equivalent charge mass in kilograms (useful for conventional munitions). NaN when not stated.
     */
    TNT_EQUIVALENT_KG(): number;
    /**
     * Fission yield fraction in [0, 1] for thermonuclear devices (governs prompt radiation and fallout). NaN when not stated.
     */
    FISSION_FRACTION(): number;
    /**
     * Maximum luminous fireball radius, m. NaN when not stated.
     */
    FIREBALL_MAX_RADIUS_M(): number;
    /**
     * Luminous fireball duration (second thermal pulse end), s. NaN when not stated.
     */
    FIREBALL_DURATION_S(): number;
    /**
     * Stabilized mushroom/plume cloud top altitude above ground level, m. NaN when not stated.
     */
    CLOUD_TOP_ALTITUDE_M(): number;
    /**
     * Stabilized mushroom cloud cap base altitude above ground level, m. NaN when not stated.
     */
    CLOUD_BASE_ALTITUDE_M(): number;
    /**
     * Stabilized mushroom cloud cap outer radius, m. NaN when not stated.
     */
    CLOUD_CAP_RADIUS_M(): number;
    /**
     * Stabilized cloud stem radius, m. NaN when not stated.
     */
    CLOUD_STEM_RADIUS_M(): number;
    /**
     * Time from detonation to stabilized cloud top, s. NaN when not stated.
     */
    CLOUD_STABILIZATION_TIME_S(): number;
    /**
     * Positive-phase blast wave duration at reference overpressure, s. NaN when not stated.
     */
    SHOCKWAVE_DURATION_S(): number;
    /**
     * Apparent excavated crater radius (surface/near-surface bursts), m. 0 or NaN for airbursts.
     */
    CRATER_RADIUS_M(): number;
    /**
     * Apparent excavated crater depth, m. 0 or NaN for airbursts.
     */
    CRATER_DEPTH_M(): number;
    /**
     * Raised crater ejecta lip height above original terrain, m. 0 or NaN for airbursts.
     */
    CRATER_LIP_HEIGHT_M(): number;
    /**
     * Peak electromagnetic pulse (E1) electric field strength at ground zero, V/m. NaN when not stated.
     */
    EMP_PEAK_FIELD_V_PER_M(): number;
    /**
     * Ambient tropospheric wind speed used for cloud drift and fallout shear, m/s. NaN when not stated.
     */
    WIND_SPEED_MPS(): number;
    /**
     * Ambient wind heading (direction wind blows toward), degrees clockwise from true north. NaN when not stated.
     */
    WIND_BEARING_DEG(): number;
    /**
     * Optional CIDv1 of the originating $LAM launch/trajectory record.
     */
    ORIGINATING_LAM_CID(): string | null;
    ORIGINATING_LAM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional originating $MSL missile or RV entity identifier.
     */
    ORIGINATING_MSL_ID(): string | null;
    ORIGINATING_MSL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional target $SIT.ID at or near ground zero.
     */
    TARGET_SITE_ID(): string | null;
    TARGET_SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of the physical blast effects model (e.g. "Glasstone-Dolan-1977", "Kinney-Graham").
     */
    MODEL_NAME(): string | null;
    MODEL_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Version of the blast effects model or producing module.
     */
    MODEL_VERSION(): string | null;
    MODEL_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source provenance and producing module metadata.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * Concentric and wind-sheared physical effect zones.
     */
    ZONES(index: number, obj?: BLTZone): BLTZone | null;
    zonesLength(): number;
    /**
     * Additional engineering notes or caveats.
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startBLT(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addDetonationKind(builder: flatbuffers.Builder, DETONATION_KIND: bltDetonationKind): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addBurstHeightM(builder: flatbuffers.Builder, BURST_HEIGHT_M: number): void;
    static addTerrainElevationM(builder: flatbuffers.Builder, TERRAIN_ELEVATION_M: number): void;
    static addYieldKt(builder: flatbuffers.Builder, YIELD_KT: number): void;
    static addTntEquivalentKg(builder: flatbuffers.Builder, TNT_EQUIVALENT_KG: number): void;
    static addFissionFraction(builder: flatbuffers.Builder, FISSION_FRACTION: number): void;
    static addFireballMaxRadiusM(builder: flatbuffers.Builder, FIREBALL_MAX_RADIUS_M: number): void;
    static addFireballDurationS(builder: flatbuffers.Builder, FIREBALL_DURATION_S: number): void;
    static addCloudTopAltitudeM(builder: flatbuffers.Builder, CLOUD_TOP_ALTITUDE_M: number): void;
    static addCloudBaseAltitudeM(builder: flatbuffers.Builder, CLOUD_BASE_ALTITUDE_M: number): void;
    static addCloudCapRadiusM(builder: flatbuffers.Builder, CLOUD_CAP_RADIUS_M: number): void;
    static addCloudStemRadiusM(builder: flatbuffers.Builder, CLOUD_STEM_RADIUS_M: number): void;
    static addCloudStabilizationTimeS(builder: flatbuffers.Builder, CLOUD_STABILIZATION_TIME_S: number): void;
    static addShockwaveDurationS(builder: flatbuffers.Builder, SHOCKWAVE_DURATION_S: number): void;
    static addCraterRadiusM(builder: flatbuffers.Builder, CRATER_RADIUS_M: number): void;
    static addCraterDepthM(builder: flatbuffers.Builder, CRATER_DEPTH_M: number): void;
    static addCraterLipHeightM(builder: flatbuffers.Builder, CRATER_LIP_HEIGHT_M: number): void;
    static addEmpPeakFieldVPerM(builder: flatbuffers.Builder, EMP_PEAK_FIELD_V_PER_M: number): void;
    static addWindSpeedMps(builder: flatbuffers.Builder, WIND_SPEED_MPS: number): void;
    static addWindBearingDeg(builder: flatbuffers.Builder, WIND_BEARING_DEG: number): void;
    static addOriginatingLamCid(builder: flatbuffers.Builder, ORIGINATING_LAM_CIDOffset: flatbuffers.Offset): void;
    static addOriginatingMslId(builder: flatbuffers.Builder, ORIGINATING_MSL_IDOffset: flatbuffers.Offset): void;
    static addTargetSiteId(builder: flatbuffers.Builder, TARGET_SITE_IDOffset: flatbuffers.Offset): void;
    static addModelName(builder: flatbuffers.Builder, MODEL_NAMEOffset: flatbuffers.Offset): void;
    static addModelVersion(builder: flatbuffers.Builder, MODEL_VERSIONOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addZones(builder: flatbuffers.Builder, ZONESOffset: flatbuffers.Offset): void;
    static createZonesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startZonesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endBLT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishBLTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedBLTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): BLTT;
    unpackTo(_o: BLTT): void;
}
export declare class BLTT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NOTIONAL: boolean;
    DETONATION_KIND: bltDetonationKind;
    EPOCH: string | Uint8Array | null;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    BURST_HEIGHT_M: number;
    TERRAIN_ELEVATION_M: number;
    YIELD_KT: number;
    TNT_EQUIVALENT_KG: number;
    FISSION_FRACTION: number;
    FIREBALL_MAX_RADIUS_M: number;
    FIREBALL_DURATION_S: number;
    CLOUD_TOP_ALTITUDE_M: number;
    CLOUD_BASE_ALTITUDE_M: number;
    CLOUD_CAP_RADIUS_M: number;
    CLOUD_STEM_RADIUS_M: number;
    CLOUD_STABILIZATION_TIME_S: number;
    SHOCKWAVE_DURATION_S: number;
    CRATER_RADIUS_M: number;
    CRATER_DEPTH_M: number;
    CRATER_LIP_HEIGHT_M: number;
    EMP_PEAK_FIELD_V_PER_M: number;
    WIND_SPEED_MPS: number;
    WIND_BEARING_DEG: number;
    ORIGINATING_LAM_CID: string | Uint8Array | null;
    ORIGINATING_MSL_ID: string | Uint8Array | null;
    TARGET_SITE_ID: string | Uint8Array | null;
    MODEL_NAME: string | Uint8Array | null;
    MODEL_VERSION: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    ZONES: (BLTZoneT)[];
    NOTES: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, NOTIONAL?: boolean, DETONATION_KIND?: bltDetonationKind, EPOCH?: string | Uint8Array | null, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, BURST_HEIGHT_M?: number, TERRAIN_ELEVATION_M?: number, YIELD_KT?: number, TNT_EQUIVALENT_KG?: number, FISSION_FRACTION?: number, FIREBALL_MAX_RADIUS_M?: number, FIREBALL_DURATION_S?: number, CLOUD_TOP_ALTITUDE_M?: number, CLOUD_BASE_ALTITUDE_M?: number, CLOUD_CAP_RADIUS_M?: number, CLOUD_STEM_RADIUS_M?: number, CLOUD_STABILIZATION_TIME_S?: number, SHOCKWAVE_DURATION_S?: number, CRATER_RADIUS_M?: number, CRATER_DEPTH_M?: number, CRATER_LIP_HEIGHT_M?: number, EMP_PEAK_FIELD_V_PER_M?: number, WIND_SPEED_MPS?: number, WIND_BEARING_DEG?: number, ORIGINATING_LAM_CID?: string | Uint8Array | null, ORIGINATING_MSL_ID?: string | Uint8Array | null, TARGET_SITE_ID?: string | Uint8Array | null, MODEL_NAME?: string | Uint8Array | null, MODEL_VERSION?: string | Uint8Array | null, PROVENANCE?: PVNT | null, ZONES?: (BLTZoneT)[], NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=BLT.d.ts.map