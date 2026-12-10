import * as flatbuffers from 'flatbuffers';
/**
 * One directional exterior radiative/absorbing face attached to a node.
 */
export declare class THMSurfaceFace implements flatbuffers.IUnpackableObject<THMSurfaceFaceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): THMSurfaceFace;
    static getRootAsTHMSurfaceFace(bb: flatbuffers.ByteBuffer, obj?: THMSurfaceFace): THMSurfaceFace;
    static getSizePrefixedRootAsTHMSurfaceFace(bb: flatbuffers.ByteBuffer, obj?: THMSurfaceFace): THMSurfaceFace;
    NODE_ID(): string | null;
    NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    AREA_M2(): number;
    NORMAL_BODY_X(): number;
    NORMAL_BODY_Y(): number;
    NORMAL_BODY_Z(): number;
    SOLAR_ABSORPTIVITY(): number;
    INFRARED_EMISSIVITY(): number;
    static startTHMSurfaceFace(builder: flatbuffers.Builder): void;
    static addNodeId(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset): void;
    static addAreaM2(builder: flatbuffers.Builder, AREA_M2: number): void;
    static addNormalBodyX(builder: flatbuffers.Builder, NORMAL_BODY_X: number): void;
    static addNormalBodyY(builder: flatbuffers.Builder, NORMAL_BODY_Y: number): void;
    static addNormalBodyZ(builder: flatbuffers.Builder, NORMAL_BODY_Z: number): void;
    static addSolarAbsorptivity(builder: flatbuffers.Builder, SOLAR_ABSORPTIVITY: number): void;
    static addInfraredEmissivity(builder: flatbuffers.Builder, INFRARED_EMISSIVITY: number): void;
    static endTHMSurfaceFace(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTHMSurfaceFace(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset, AREA_M2: number, NORMAL_BODY_X: number, NORMAL_BODY_Y: number, NORMAL_BODY_Z: number, SOLAR_ABSORPTIVITY: number, INFRARED_EMISSIVITY: number): flatbuffers.Offset;
    unpack(): THMSurfaceFaceT;
    unpackTo(_o: THMSurfaceFaceT): void;
}
export declare class THMSurfaceFaceT implements flatbuffers.IGeneratedObject {
    NODE_ID: string | Uint8Array | null;
    AREA_M2: number;
    NORMAL_BODY_X: number;
    NORMAL_BODY_Y: number;
    NORMAL_BODY_Z: number;
    SOLAR_ABSORPTIVITY: number;
    INFRARED_EMISSIVITY: number;
    constructor(NODE_ID?: string | Uint8Array | null, AREA_M2?: number, NORMAL_BODY_X?: number, NORMAL_BODY_Y?: number, NORMAL_BODY_Z?: number, SOLAR_ABSORPTIVITY?: number, INFRARED_EMISSIVITY?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=THMSurfaceFace.d.ts.map