import * as flatbuffers from 'flatbuffers';
import { GJN, GJNT } from './GJN.js';
import { dmgStructuralDamageClass } from './dmgStructuralDamageClass.js';
/**
 * Per-building or per-structure physical deformation state driven by a $BLT detonation event.
 */
export declare class DMGBuildingDeformation implements flatbuffers.IUnpackableObject<DMGBuildingDeformationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DMGBuildingDeformation;
    static getRootAsDMGBuildingDeformation(bb: flatbuffers.ByteBuffer, obj?: DMGBuildingDeformation): DMGBuildingDeformation;
    static getSizePrefixedRootAsDMGBuildingDeformation(bb: flatbuffers.ByteBuffer, obj?: DMGBuildingDeformation): DMGBuildingDeformation;
    /**
     * Stable building or structure identifier (e.g. Overture/OSM/RealityEdge building ID).
     */
    BUILDING_ID(): string;
    BUILDING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Building centroid geodetic latitude, degrees north. NaN when not stated.
     */
    LATITUDE_DEG(): number;
    /**
     * Building centroid geodetic longitude, degrees east. NaN when not stated.
     */
    LONGITUDE_DEG(): number;
    /**
     * Ground range from detonation ground zero, m. NaN when not stated.
     */
    DISTANCE_FROM_GZ_M(): number;
    /**
     * Peak incident blast overpressure at the building, kPa. NaN when not stated.
     */
    PEAK_OVERPRESSURE_KPA(): number;
    /**
     * Peak dynamic (wind) blast pressure at the building, kPa. NaN when not stated.
     */
    DYNAMIC_PRESSURE_KPA(): number;
    /**
     * Incident thermal fluence at the building, J/cm^2. NaN when not stated.
     */
    THERMAL_FLUENCE_J_PER_CM2(): number;
    /**
     * Assigned structural damage classification.
     */
    DAMAGE_CLASS(): dmgStructuralDamageClass;
    /**
     * Vertical height retention factor in [0, 1] (1 = intact height, 0 = flattened/vaporized).
     */
    HEIGHT_SCALE(): number;
    /**
     * Structural lean / topple tilt angle away from ground zero, radians.
     */
    TILT_RAD(): number;
    /**
     * Azimuth direction of structural lean / topple (clockwise from true north), radians.
     */
    TILT_AZIMUTH_RAD(): number;
    /**
     * Fraction of structure converted to collapsed rubble in [0, 1].
     */
    RUBBLE_FRACTION(): number;
    /**
     * Surface thermal charring / scorch intensity in [0, 1].
     */
    SCORCH_FRACTION(): number;
    /**
     * Local crater subsidence depth under this structure, m.
     */
    CRATER_DEPTH_M(): number;
    /**
     * Optional GeoJSON polygon footprint of the affected structure.
     */
    FOOTPRINT(obj?: GJN): GJN | null;
    static startDMGBuildingDeformation(builder: flatbuffers.Builder): void;
    static addBuildingId(builder: flatbuffers.Builder, BUILDING_IDOffset: flatbuffers.Offset): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addDistanceFromGzM(builder: flatbuffers.Builder, DISTANCE_FROM_GZ_M: number): void;
    static addPeakOverpressureKpa(builder: flatbuffers.Builder, PEAK_OVERPRESSURE_KPA: number): void;
    static addDynamicPressureKpa(builder: flatbuffers.Builder, DYNAMIC_PRESSURE_KPA: number): void;
    static addThermalFluenceJPerCm2(builder: flatbuffers.Builder, THERMAL_FLUENCE_J_PER_CM2: number): void;
    static addDamageClass(builder: flatbuffers.Builder, DAMAGE_CLASS: dmgStructuralDamageClass): void;
    static addHeightScale(builder: flatbuffers.Builder, HEIGHT_SCALE: number): void;
    static addTiltRad(builder: flatbuffers.Builder, TILT_RAD: number): void;
    static addTiltAzimuthRad(builder: flatbuffers.Builder, TILT_AZIMUTH_RAD: number): void;
    static addRubbleFraction(builder: flatbuffers.Builder, RUBBLE_FRACTION: number): void;
    static addScorchFraction(builder: flatbuffers.Builder, SCORCH_FRACTION: number): void;
    static addCraterDepthM(builder: flatbuffers.Builder, CRATER_DEPTH_M: number): void;
    static addFootprint(builder: flatbuffers.Builder, FOOTPRINTOffset: flatbuffers.Offset): void;
    static endDMGBuildingDeformation(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): DMGBuildingDeformationT;
    unpackTo(_o: DMGBuildingDeformationT): void;
}
export declare class DMGBuildingDeformationT implements flatbuffers.IGeneratedObject {
    BUILDING_ID: string | Uint8Array | null;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    DISTANCE_FROM_GZ_M: number;
    PEAK_OVERPRESSURE_KPA: number;
    DYNAMIC_PRESSURE_KPA: number;
    THERMAL_FLUENCE_J_PER_CM2: number;
    DAMAGE_CLASS: dmgStructuralDamageClass;
    HEIGHT_SCALE: number;
    TILT_RAD: number;
    TILT_AZIMUTH_RAD: number;
    RUBBLE_FRACTION: number;
    SCORCH_FRACTION: number;
    CRATER_DEPTH_M: number;
    FOOTPRINT: GJNT | null;
    constructor(BUILDING_ID?: string | Uint8Array | null, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, DISTANCE_FROM_GZ_M?: number, PEAK_OVERPRESSURE_KPA?: number, DYNAMIC_PRESSURE_KPA?: number, THERMAL_FLUENCE_J_PER_CM2?: number, DAMAGE_CLASS?: dmgStructuralDamageClass, HEIGHT_SCALE?: number, TILT_RAD?: number, TILT_AZIMUTH_RAD?: number, RUBBLE_FRACTION?: number, SCORCH_FRACTION?: number, CRATER_DEPTH_M?: number, FOOTPRINT?: GJNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DMGBuildingDeformation.d.ts.map