import * as flatbuffers from 'flatbuffers';
/**
 * One town or place to watch the launch from. In LAM.VIEWING_RECOMMENDATIONS
 * the best comes first. NaN means not stated.
 */
export declare class LaunchViewingRecommendation implements flatbuffers.IUnpackableObject<LaunchViewingRecommendationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LaunchViewingRecommendation;
    static getRootAsLaunchViewingRecommendation(bb: flatbuffers.ByteBuffer, obj?: LaunchViewingRecommendation): LaunchViewingRecommendation;
    static getSizePrefixedRootAsLaunchViewingRecommendation(bb: flatbuffers.ByteBuffer, obj?: LaunchViewingRecommendation): LaunchViewingRecommendation;
    /**
     * Identifier in the GeoNames gazetteer.
     */
    GEONAMES_ID(): string | null;
    GEONAMES_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of the place.
     */
    PLACE_NAME(): string | null;
    PLACE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Number of inhabitants. 0 means not stated.
     */
    POPULATION(): number;
    /**
     * Geodetic latitude in degrees north.
     */
    LAT_DEG(): number;
    /**
     * Longitude in degrees east.
     */
    LON_DEG(): number;
    /**
     * As PEAK_VISIBILITY_SCORE and SUSTAINED_QUALITY_SCORE of a cell.
     */
    PEAK_SCORE(): number;
    SUSTAINED_SCORE(): number;
    /**
     * Where to look at the best moment: degrees clockwise from true north, and
     * degrees above the horizon.
     */
    AZIMUTH_DEG(): number;
    ELEVATION_DEG(): number;
    static startLaunchViewingRecommendation(builder: flatbuffers.Builder): void;
    static addGeonamesId(builder: flatbuffers.Builder, GEONAMES_IDOffset: flatbuffers.Offset): void;
    static addPlaceName(builder: flatbuffers.Builder, PLACE_NAMEOffset: flatbuffers.Offset): void;
    static addPopulation(builder: flatbuffers.Builder, POPULATION: number): void;
    static addLatDeg(builder: flatbuffers.Builder, LAT_DEG: number): void;
    static addLonDeg(builder: flatbuffers.Builder, LON_DEG: number): void;
    static addPeakScore(builder: flatbuffers.Builder, PEAK_SCORE: number): void;
    static addSustainedScore(builder: flatbuffers.Builder, SUSTAINED_SCORE: number): void;
    static addAzimuthDeg(builder: flatbuffers.Builder, AZIMUTH_DEG: number): void;
    static addElevationDeg(builder: flatbuffers.Builder, ELEVATION_DEG: number): void;
    static endLaunchViewingRecommendation(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createLaunchViewingRecommendation(builder: flatbuffers.Builder, GEONAMES_IDOffset: flatbuffers.Offset, PLACE_NAMEOffset: flatbuffers.Offset, POPULATION: number, LAT_DEG: number, LON_DEG: number, PEAK_SCORE: number, SUSTAINED_SCORE: number, AZIMUTH_DEG: number, ELEVATION_DEG: number): flatbuffers.Offset;
    unpack(): LaunchViewingRecommendationT;
    unpackTo(_o: LaunchViewingRecommendationT): void;
}
export declare class LaunchViewingRecommendationT implements flatbuffers.IGeneratedObject {
    GEONAMES_ID: string | Uint8Array | null;
    PLACE_NAME: string | Uint8Array | null;
    POPULATION: number;
    LAT_DEG: number;
    LON_DEG: number;
    PEAK_SCORE: number;
    SUSTAINED_SCORE: number;
    AZIMUTH_DEG: number;
    ELEVATION_DEG: number;
    constructor(GEONAMES_ID?: string | Uint8Array | null, PLACE_NAME?: string | Uint8Array | null, POPULATION?: number, LAT_DEG?: number, LON_DEG?: number, PEAK_SCORE?: number, SUSTAINED_SCORE?: number, AZIMUTH_DEG?: number, ELEVATION_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LaunchViewingRecommendation.d.ts.map