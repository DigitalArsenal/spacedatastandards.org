import * as flatbuffers from 'flatbuffers';
/**
 * How well the plume can be seen from one place, for one liftoff time. NaN
 * means not stated.
 */
export declare class LaunchPlumeVisibilityCell implements flatbuffers.IUnpackableObject<LaunchPlumeVisibilityCellT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LaunchPlumeVisibilityCell;
    static getRootAsLaunchPlumeVisibilityCell(bb: flatbuffers.ByteBuffer, obj?: LaunchPlumeVisibilityCell): LaunchPlumeVisibilityCell;
    static getSizePrefixedRootAsLaunchPlumeVisibilityCell(bb: flatbuffers.ByteBuffer, obj?: LaunchPlumeVisibilityCell): LaunchPlumeVisibilityCell;
    /**
     * Liftoff time after LAUNCH_EPOCH in seconds; negative is earlier.
     */
    T0_OFFSET_S(): number;
    /**
     * Geodetic latitude of the place in degrees north.
     */
    LAT_DEG(): number;
    /**
     * Longitude of the place in degrees east.
     */
    LON_DEG(): number;
    /**
     * Height of the ground in meters above mean sea level.
     */
    ELEV_M(): number;
    /**
     * Share of the plume's path that the terrain hides, 0 to 1.
     */
    TERRAIN_OCCLUSION_FRAC(): number;
    /**
     * Brightness of the twilight sky behind the plume, in magnitudes per square
     * arcsecond.
     */
    TWILIGHT_SKY_MAG(): number;
    /**
     * Largest angular size of the plume in degrees.
     */
    APPARENT_ANGULAR_SIZE_DEG(): number;
    /**
     * Visibility at its best moment, 0 to 1.
     */
    PEAK_VISIBILITY_SCORE(): number;
    /**
     * Visibility over the whole time it can be seen, 0 to 1.
     */
    SUSTAINED_QUALITY_SCORE(): number;
    /**
     * When it first and last can be seen, ISO 8601 UTC, glow after cutoff
     * included. Empty when it cannot be seen, or not stated.
     */
    VISIBLE_START_EPOCH(): string | null;
    VISIBLE_START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VISIBLE_END_EPOCH(): string | null;
    VISIBLE_END_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startLaunchPlumeVisibilityCell(builder: flatbuffers.Builder): void;
    static addT0OffsetS(builder: flatbuffers.Builder, T0_OFFSET_S: number): void;
    static addLatDeg(builder: flatbuffers.Builder, LAT_DEG: number): void;
    static addLonDeg(builder: flatbuffers.Builder, LON_DEG: number): void;
    static addElevM(builder: flatbuffers.Builder, ELEV_M: number): void;
    static addTerrainOcclusionFrac(builder: flatbuffers.Builder, TERRAIN_OCCLUSION_FRAC: number): void;
    static addTwilightSkyMag(builder: flatbuffers.Builder, TWILIGHT_SKY_MAG: number): void;
    static addApparentAngularSizeDeg(builder: flatbuffers.Builder, APPARENT_ANGULAR_SIZE_DEG: number): void;
    static addPeakVisibilityScore(builder: flatbuffers.Builder, PEAK_VISIBILITY_SCORE: number): void;
    static addSustainedQualityScore(builder: flatbuffers.Builder, SUSTAINED_QUALITY_SCORE: number): void;
    static addVisibleStartEpoch(builder: flatbuffers.Builder, VISIBLE_START_EPOCHOffset: flatbuffers.Offset): void;
    static addVisibleEndEpoch(builder: flatbuffers.Builder, VISIBLE_END_EPOCHOffset: flatbuffers.Offset): void;
    static endLaunchPlumeVisibilityCell(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createLaunchPlumeVisibilityCell(builder: flatbuffers.Builder, T0_OFFSET_S: number, LAT_DEG: number, LON_DEG: number, ELEV_M: number, TERRAIN_OCCLUSION_FRAC: number, TWILIGHT_SKY_MAG: number, APPARENT_ANGULAR_SIZE_DEG: number, PEAK_VISIBILITY_SCORE: number, SUSTAINED_QUALITY_SCORE: number, VISIBLE_START_EPOCHOffset: flatbuffers.Offset, VISIBLE_END_EPOCHOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): LaunchPlumeVisibilityCellT;
    unpackTo(_o: LaunchPlumeVisibilityCellT): void;
}
export declare class LaunchPlumeVisibilityCellT implements flatbuffers.IGeneratedObject {
    T0_OFFSET_S: number;
    LAT_DEG: number;
    LON_DEG: number;
    ELEV_M: number;
    TERRAIN_OCCLUSION_FRAC: number;
    TWILIGHT_SKY_MAG: number;
    APPARENT_ANGULAR_SIZE_DEG: number;
    PEAK_VISIBILITY_SCORE: number;
    SUSTAINED_QUALITY_SCORE: number;
    VISIBLE_START_EPOCH: string | Uint8Array | null;
    VISIBLE_END_EPOCH: string | Uint8Array | null;
    constructor(T0_OFFSET_S?: number, LAT_DEG?: number, LON_DEG?: number, ELEV_M?: number, TERRAIN_OCCLUSION_FRAC?: number, TWILIGHT_SKY_MAG?: number, APPARENT_ANGULAR_SIZE_DEG?: number, PEAK_VISIBILITY_SCORE?: number, SUSTAINED_QUALITY_SCORE?: number, VISIBLE_START_EPOCH?: string | Uint8Array | null, VISIBLE_END_EPOCH?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LaunchPlumeVisibilityCell.d.ts.map