import * as flatbuffers from 'flatbuffers';
/**
 * Structural load ratings and alloy properties for launch and vehicle hardware.
 */
export declare class SPCStructural implements flatbuffers.IUnpackableObject<SPCStructuralT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCStructural;
    static getRootAsSPCStructural(bb: flatbuffers.ByteBuffer, obj?: SPCStructural): SPCStructural;
    static getSizePrefixedRootAsSPCStructural(bb: flatbuffers.ByteBuffer, obj?: SPCStructural): SPCStructural;
    /**
     * Primary structural alloy or composite (e.g. "Al-Li 2195", "304L", "CFRP").
     */
    MATERIAL_ALLOY(): string | null;
    MATERIAL_ALLOY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MAX_AXIAL_LOAD_N(): number;
    MAX_BENDING_MOMENT_NM(): number;
    MAX_DYNAMIC_PRESSURE_PA(): number;
    MAX_HEAT_FLUX_W_M2(): number;
    DIAMETER_M(): number;
    LENGTH_M(): number;
    WALL_THICKNESS_MM(): number;
    SEPARATION_IMPULSE_NS(): number;
    static startSPCStructural(builder: flatbuffers.Builder): void;
    static addMaterialAlloy(builder: flatbuffers.Builder, MATERIAL_ALLOYOffset: flatbuffers.Offset): void;
    static addMaxAxialLoadN(builder: flatbuffers.Builder, MAX_AXIAL_LOAD_N: number): void;
    static addMaxBendingMomentNm(builder: flatbuffers.Builder, MAX_BENDING_MOMENT_NM: number): void;
    static addMaxDynamicPressurePa(builder: flatbuffers.Builder, MAX_DYNAMIC_PRESSURE_PA: number): void;
    static addMaxHeatFluxWM2(builder: flatbuffers.Builder, MAX_HEAT_FLUX_W_M2: number): void;
    static addDiameterM(builder: flatbuffers.Builder, DIAMETER_M: number): void;
    static addLengthM(builder: flatbuffers.Builder, LENGTH_M: number): void;
    static addWallThicknessMm(builder: flatbuffers.Builder, WALL_THICKNESS_MM: number): void;
    static addSeparationImpulseNs(builder: flatbuffers.Builder, SEPARATION_IMPULSE_NS: number): void;
    static endSPCStructural(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCStructural(builder: flatbuffers.Builder, MATERIAL_ALLOYOffset: flatbuffers.Offset, MAX_AXIAL_LOAD_N: number, MAX_BENDING_MOMENT_NM: number, MAX_DYNAMIC_PRESSURE_PA: number, MAX_HEAT_FLUX_W_M2: number, DIAMETER_M: number, LENGTH_M: number, WALL_THICKNESS_MM: number, SEPARATION_IMPULSE_NS: number): flatbuffers.Offset;
    unpack(): SPCStructuralT;
    unpackTo(_o: SPCStructuralT): void;
}
export declare class SPCStructuralT implements flatbuffers.IGeneratedObject {
    MATERIAL_ALLOY: string | Uint8Array | null;
    MAX_AXIAL_LOAD_N: number;
    MAX_BENDING_MOMENT_NM: number;
    MAX_DYNAMIC_PRESSURE_PA: number;
    MAX_HEAT_FLUX_W_M2: number;
    DIAMETER_M: number;
    LENGTH_M: number;
    WALL_THICKNESS_MM: number;
    SEPARATION_IMPULSE_NS: number;
    constructor(MATERIAL_ALLOY?: string | Uint8Array | null, MAX_AXIAL_LOAD_N?: number, MAX_BENDING_MOMENT_NM?: number, MAX_DYNAMIC_PRESSURE_PA?: number, MAX_HEAT_FLUX_W_M2?: number, DIAMETER_M?: number, LENGTH_M?: number, WALL_THICKNESS_MM?: number, SEPARATION_IMPULSE_NS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCStructural.d.ts.map