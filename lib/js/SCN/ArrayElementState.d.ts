import * as flatbuffers from 'flatbuffers';
import { ArrayElementStatus } from './ArrayElementStatus.js';
/**
 * One antenna of an array at STATUS_TIME. NaN means not stated.
 */
export declare class ArrayElementState implements flatbuffers.IUnpackableObject<ArrayElementStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ArrayElementState;
    static getRootAsArrayElementState(bb: flatbuffers.ByteBuffer, obj?: ArrayElementState): ArrayElementState;
    static getSizePrefixedRootAsArrayElementState(bb: flatbuffers.ByteBuffer, obj?: ArrayElementState): ArrayElementState;
    /**
     * Name of the antenna, unique in the array
     */
    ELEMENT_ID(): string | null;
    ELEMENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Place of the antenna from LATITUDE, LONGITUDE and ALTITUDE: meters east, north and up
     */
    ENU_EAST_M(): number;
    ENU_NORTH_M(): number;
    ENU_UP_M(): number;
    /**
     * SUBARRAY_ID of the subarray it works in now. Empty when it works in none
     */
    SUBARRAY_ID(): string | null;
    SUBARRAY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STATUS(): ArrayElementStatus;
    /**
     * Direction it points, degrees: azimuth clockwise from north, and elevation
     */
    AZ_DEG(): number;
    EL_DEG(): number;
    static startArrayElementState(builder: flatbuffers.Builder): void;
    static addElementId(builder: flatbuffers.Builder, ELEMENT_IDOffset: flatbuffers.Offset): void;
    static addEnuEastM(builder: flatbuffers.Builder, ENU_EAST_M: number): void;
    static addEnuNorthM(builder: flatbuffers.Builder, ENU_NORTH_M: number): void;
    static addEnuUpM(builder: flatbuffers.Builder, ENU_UP_M: number): void;
    static addSubarrayId(builder: flatbuffers.Builder, SUBARRAY_IDOffset: flatbuffers.Offset): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: ArrayElementStatus): void;
    static addAzDeg(builder: flatbuffers.Builder, AZ_DEG: number): void;
    static addElDeg(builder: flatbuffers.Builder, EL_DEG: number): void;
    static endArrayElementState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createArrayElementState(builder: flatbuffers.Builder, ELEMENT_IDOffset: flatbuffers.Offset, ENU_EAST_M: number, ENU_NORTH_M: number, ENU_UP_M: number, SUBARRAY_IDOffset: flatbuffers.Offset, STATUS: ArrayElementStatus, AZ_DEG: number, EL_DEG: number): flatbuffers.Offset;
    unpack(): ArrayElementStateT;
    unpackTo(_o: ArrayElementStateT): void;
}
export declare class ArrayElementStateT implements flatbuffers.IGeneratedObject {
    ELEMENT_ID: string | Uint8Array | null;
    ENU_EAST_M: number;
    ENU_NORTH_M: number;
    ENU_UP_M: number;
    SUBARRAY_ID: string | Uint8Array | null;
    STATUS: ArrayElementStatus;
    AZ_DEG: number;
    EL_DEG: number;
    constructor(ELEMENT_ID?: string | Uint8Array | null, ENU_EAST_M?: number, ENU_NORTH_M?: number, ENU_UP_M?: number, SUBARRAY_ID?: string | Uint8Array | null, STATUS?: ArrayElementStatus, AZ_DEG?: number, EL_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ArrayElementState.d.ts.map