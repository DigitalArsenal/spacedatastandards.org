import * as flatbuffers from 'flatbuffers';
/**
 * Latest external contribution at the accepted state. For a discrete
 * assignment, carry the held result and its original sample step forward.
 */
export declare class GNCBindingLoad implements flatbuffers.IUnpackableObject<GNCBindingLoadT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCBindingLoad;
    static getRootAsGNCBindingLoad(bb: flatbuffers.ByteBuffer, obj?: GNCBindingLoad): GNCBindingLoad;
    static getSizePrefixedRootAsGNCBindingLoad(bb: flatbuffers.ByteBuffer, obj?: GNCBindingLoad): GNCBindingLoad;
    BINDING_ID(): string | null;
    BINDING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SAMPLE_STEP(): bigint;
    /**
     * Exactly three finite XYZ components in the propagated inertial frame,
     * newtons. Absent for a torque-only assignment.
     */
    FORCE_ECI_N(index: number): number | null;
    forceEciNLength(): number;
    forceEciNArray(): Float64Array | null;
    /**
     * Exactly three finite XYZ components in the spacecraft body frame,
     * newton metres. Absent for a force-only assignment.
     */
    TORQUE_BODY_NM(index: number): number | null;
    torqueBodyNmLength(): number;
    torqueBodyNmArray(): Float64Array | null;
    static startGNCBindingLoad(builder: flatbuffers.Builder): void;
    static addBindingId(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset): void;
    static addSampleStep(builder: flatbuffers.Builder, SAMPLE_STEP: bigint): void;
    static addForceEciN(builder: flatbuffers.Builder, FORCE_ECI_NOffset: flatbuffers.Offset): void;
    static createForceEciNVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createForceEciNVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startForceEciNVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTorqueBodyNm(builder: flatbuffers.Builder, TORQUE_BODY_NMOffset: flatbuffers.Offset): void;
    static createTorqueBodyNmVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTorqueBodyNmVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTorqueBodyNmVector(builder: flatbuffers.Builder, numElems: number): void;
    static endGNCBindingLoad(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCBindingLoad(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset, SAMPLE_STEP: bigint, FORCE_ECI_NOffset: flatbuffers.Offset, TORQUE_BODY_NMOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GNCBindingLoadT;
    unpackTo(_o: GNCBindingLoadT): void;
}
export declare class GNCBindingLoadT implements flatbuffers.IGeneratedObject {
    BINDING_ID: string | Uint8Array | null;
    SAMPLE_STEP: bigint;
    FORCE_ECI_N: (number)[];
    TORQUE_BODY_NM: (number)[];
    constructor(BINDING_ID?: string | Uint8Array | null, SAMPLE_STEP?: bigint, FORCE_ECI_N?: (number)[], TORQUE_BODY_NM?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCBindingLoad.d.ts.map