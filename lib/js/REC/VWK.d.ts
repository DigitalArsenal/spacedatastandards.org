import * as flatbuffers from 'flatbuffers';
import { VWKSegment, VWKSegmentT } from './VWKSegment.js';
/**
 * Vehicle Wake
 */
export declare class VWK implements flatbuffers.IUnpackableObject<VWKT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VWK;
    static getRootAsVWK(bb: flatbuffers.ByteBuffer, obj?: VWK): VWK;
    static getSizePrefixedRootAsVWK(bb: flatbuffers.ByteBuffer, obj?: VWK): VWK;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * PVS.SESSION_ID of the flight that left the segments.
     */
    SESSION_ID(): string;
    SESSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * PVD.VEHICLE_ID of the vehicle.
     */
    VEHICLE_ID(): string | null;
    VEHICLE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * NAIF ID of the center whose fixed axes the positions are in, as
     * PVSOutput.CENTER_NAIF_ID. Unlike there, left out is 399, the Earth. 0 is not
     * stated.
     */
    CENTER_NAIF_ID(): number;
    /**
     * Number of this record among those of the session, from 0. Later segments go
     * into a record with the next number.
     */
    SEQUENCE(): bigint;
    /**
     * In order of START_EPOCH_TAI_S.
     */
    SEGMENTS(index: number, obj?: VWKSegment): VWKSegment | null;
    segmentsLength(): number;
    static startVWK(builder: flatbuffers.Builder): void;
    static addSessionId(builder: flatbuffers.Builder, SESSION_IDOffset: flatbuffers.Offset): void;
    static addVehicleId(builder: flatbuffers.Builder, VEHICLE_IDOffset: flatbuffers.Offset): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addSequence(builder: flatbuffers.Builder, SEQUENCE: bigint): void;
    static addSegments(builder: flatbuffers.Builder, SEGMENTSOffset: flatbuffers.Offset): void;
    static createSegmentsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSegmentsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endVWK(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishVWKBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedVWKBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createVWK(builder: flatbuffers.Builder, SESSION_IDOffset: flatbuffers.Offset, VEHICLE_IDOffset: flatbuffers.Offset, CENTER_NAIF_ID: number, SEQUENCE: bigint, SEGMENTSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): VWKT;
    unpackTo(_o: VWKT): void;
}
export declare class VWKT implements flatbuffers.IGeneratedObject {
    SESSION_ID: string | Uint8Array | null;
    VEHICLE_ID: string | Uint8Array | null;
    CENTER_NAIF_ID: number;
    SEQUENCE: bigint;
    SEGMENTS: (VWKSegmentT)[];
    constructor(SESSION_ID?: string | Uint8Array | null, VEHICLE_ID?: string | Uint8Array | null, CENTER_NAIF_ID?: number, SEQUENCE?: bigint, SEGMENTS?: (VWKSegmentT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VWK.d.ts.map