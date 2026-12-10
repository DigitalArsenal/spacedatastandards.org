import * as flatbuffers from 'flatbuffers';
/**
 * Docking port geometry on one spacecraft.
 */
export declare class DCKPortSpec implements flatbuffers.IUnpackableObject<DCKPortSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DCKPortSpec;
    static getRootAsDCKPortSpec(bb: flatbuffers.ByteBuffer, obj?: DCKPortSpec): DCKPortSpec;
    static getSizePrefixedRootAsDCKPortSpec(bb: flatbuffers.ByteBuffer, obj?: DCKPortSpec): DCKPortSpec;
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MASS_KG(): number;
    OFFSET_BODY_X_M(): number;
    OFFSET_BODY_Y_M(): number;
    OFFSET_BODY_Z_M(): number;
    RADIUS_M(): number;
    QUAT_PORT_FROM_BODY_W(): number;
    QUAT_PORT_FROM_BODY_X(): number;
    QUAT_PORT_FROM_BODY_Y(): number;
    QUAT_PORT_FROM_BODY_Z(): number;
    INERTIA_BODY_KG_M2(index: number): number | null;
    inertiaBodyKgM2Length(): number;
    inertiaBodyKgM2Array(): Float64Array | null;
    static startDCKPortSpec(builder: flatbuffers.Builder): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addOffsetBodyXM(builder: flatbuffers.Builder, OFFSET_BODY_X_M: number): void;
    static addOffsetBodyYM(builder: flatbuffers.Builder, OFFSET_BODY_Y_M: number): void;
    static addOffsetBodyZM(builder: flatbuffers.Builder, OFFSET_BODY_Z_M: number): void;
    static addRadiusM(builder: flatbuffers.Builder, RADIUS_M: number): void;
    static addQuatPortFromBodyW(builder: flatbuffers.Builder, QUAT_PORT_FROM_BODY_W: number): void;
    static addQuatPortFromBodyX(builder: flatbuffers.Builder, QUAT_PORT_FROM_BODY_X: number): void;
    static addQuatPortFromBodyY(builder: flatbuffers.Builder, QUAT_PORT_FROM_BODY_Y: number): void;
    static addQuatPortFromBodyZ(builder: flatbuffers.Builder, QUAT_PORT_FROM_BODY_Z: number): void;
    static addInertiaBodyKgM2(builder: flatbuffers.Builder, INERTIA_BODY_KG_M2Offset: flatbuffers.Offset): void;
    static createInertiaBodyKgM2Vector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createInertiaBodyKgM2Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startInertiaBodyKgM2Vector(builder: flatbuffers.Builder, numElems: number): void;
    static endDCKPortSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDCKPortSpec(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset, MASS_KG: number, OFFSET_BODY_X_M: number, OFFSET_BODY_Y_M: number, OFFSET_BODY_Z_M: number, RADIUS_M: number, QUAT_PORT_FROM_BODY_W: number, QUAT_PORT_FROM_BODY_X: number, QUAT_PORT_FROM_BODY_Y: number, QUAT_PORT_FROM_BODY_Z: number, INERTIA_BODY_KG_M2Offset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): DCKPortSpecT;
    unpackTo(_o: DCKPortSpecT): void;
}
export declare class DCKPortSpecT implements flatbuffers.IGeneratedObject {
    OBJECT_ID: string | Uint8Array | null;
    MASS_KG: number;
    OFFSET_BODY_X_M: number;
    OFFSET_BODY_Y_M: number;
    OFFSET_BODY_Z_M: number;
    RADIUS_M: number;
    QUAT_PORT_FROM_BODY_W: number;
    QUAT_PORT_FROM_BODY_X: number;
    QUAT_PORT_FROM_BODY_Y: number;
    QUAT_PORT_FROM_BODY_Z: number;
    INERTIA_BODY_KG_M2: (number)[];
    constructor(OBJECT_ID?: string | Uint8Array | null, MASS_KG?: number, OFFSET_BODY_X_M?: number, OFFSET_BODY_Y_M?: number, OFFSET_BODY_Z_M?: number, RADIUS_M?: number, QUAT_PORT_FROM_BODY_W?: number, QUAT_PORT_FROM_BODY_X?: number, QUAT_PORT_FROM_BODY_Y?: number, QUAT_PORT_FROM_BODY_Z?: number, INERTIA_BODY_KG_M2?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DCKPortSpec.d.ts.map