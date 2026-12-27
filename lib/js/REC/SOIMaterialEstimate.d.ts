import * as flatbuffers from 'flatbuffers';
/**
 * One material of the surface. NaN means not stated.
 */
export declare class SOIMaterialEstimate implements flatbuffers.IUnpackableObject<SOIMaterialEstimateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SOIMaterialEstimate;
    static getRootAsSOIMaterialEstimate(bb: flatbuffers.ByteBuffer, obj?: SOIMaterialEstimate): SOIMaterialEstimate;
    static getSizePrefixedRootAsSOIMaterialEstimate(bb: flatbuffers.ByteBuffer, obj?: SOIMaterialEstimate): SOIMaterialEstimate;
    /**
     * Material, such as "SOLAR_CELL" or "MLI"
     */
    MATERIAL_CLASS(): string | null;
    MATERIAL_CLASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Reflectance model it was fitted with, such as "COOK_TORRANCE"
     */
    BRDF_MODEL(): string | null;
    BRDF_MODEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Share of the visible area, 0 to 1
     */
    AREA_FRACTION(): number;
    /**
     * Confidence in the material, 0 to 1
     */
    CONFIDENCE(): number;
    static startSOIMaterialEstimate(builder: flatbuffers.Builder): void;
    static addMaterialClass(builder: flatbuffers.Builder, MATERIAL_CLASSOffset: flatbuffers.Offset): void;
    static addBrdfModel(builder: flatbuffers.Builder, BRDF_MODELOffset: flatbuffers.Offset): void;
    static addAreaFraction(builder: flatbuffers.Builder, AREA_FRACTION: number): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCE: number): void;
    static endSOIMaterialEstimate(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSOIMaterialEstimate(builder: flatbuffers.Builder, MATERIAL_CLASSOffset: flatbuffers.Offset, BRDF_MODELOffset: flatbuffers.Offset, AREA_FRACTION: number, CONFIDENCE: number): flatbuffers.Offset;
    unpack(): SOIMaterialEstimateT;
    unpackTo(_o: SOIMaterialEstimateT): void;
}
export declare class SOIMaterialEstimateT implements flatbuffers.IGeneratedObject {
    MATERIAL_CLASS: string | Uint8Array | null;
    BRDF_MODEL: string | Uint8Array | null;
    AREA_FRACTION: number;
    CONFIDENCE: number;
    constructor(MATERIAL_CLASS?: string | Uint8Array | null, BRDF_MODEL?: string | Uint8Array | null, AREA_FRACTION?: number, CONFIDENCE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SOIMaterialEstimate.d.ts.map