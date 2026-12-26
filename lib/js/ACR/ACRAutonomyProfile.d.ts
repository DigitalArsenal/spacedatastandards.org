import * as flatbuffers from 'flatbuffers';
import { acrAutonomyLevel } from './acrAutonomyLevel.js';
/**
 * Autonomy of the aircraft, its size when stowed and its internal bays. A false flag means no, or not stated.
 */
export declare class ACRAutonomyProfile implements flatbuffers.IUnpackableObject<ACRAutonomyProfileT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACRAutonomyProfile;
    static getRootAsACRAutonomyProfile(bb: flatbuffers.ByteBuffer, obj?: ACRAutonomyProfile): ACRAutonomyProfile;
    static getSizePrefixedRootAsACRAutonomyProfile(bb: flatbuffers.ByteBuffer, obj?: ACRAutonomyProfile): ACRAutonomyProfile;
    /**
     * Who flies the aircraft.
     */
    AUTONOMY_LEVEL(): acrAutonomyLevel;
    /**
     * True when it is stated to fly its mission without navigation satellites.
     */
    GPS_DENIED_CAPABLE(): boolean;
    /**
     * True when it is stated to fly its mission without a data link.
     */
    COMMS_DENIED_CAPABLE(): boolean;
    /**
     * Name of the autonomy software, as its maker names it.
     */
    STACK_NAME(): string | null;
    STACK_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Length when stowed, m. NaN means not stated.
     */
    STOWED_LENGTH_M(): number;
    /**
     * Span when stowed, wings folded where they fold, m. NaN means not stated.
     */
    STOWED_SPAN_M(): number;
    /**
     * Height when stowed, m. NaN means not stated.
     */
    STOWED_HEIGHT_M(): number;
    /**
     * Number of internal bays. 0 is an aircraft without any; -1 means not stated.
     */
    INTERNAL_BAY_COUNT(): number;
    /**
     * Greatest payload of all internal bays together, kg. NaN means not stated.
     */
    INTERNAL_BAY_PAYLOAD_KG(): number;
    static startACRAutonomyProfile(builder: flatbuffers.Builder): void;
    static addAutonomyLevel(builder: flatbuffers.Builder, AUTONOMY_LEVEL: acrAutonomyLevel): void;
    static addGpsDeniedCapable(builder: flatbuffers.Builder, GPS_DENIED_CAPABLE: boolean): void;
    static addCommsDeniedCapable(builder: flatbuffers.Builder, COMMS_DENIED_CAPABLE: boolean): void;
    static addStackName(builder: flatbuffers.Builder, STACK_NAMEOffset: flatbuffers.Offset): void;
    static addStowedLengthM(builder: flatbuffers.Builder, STOWED_LENGTH_M: number): void;
    static addStowedSpanM(builder: flatbuffers.Builder, STOWED_SPAN_M: number): void;
    static addStowedHeightM(builder: flatbuffers.Builder, STOWED_HEIGHT_M: number): void;
    static addInternalBayCount(builder: flatbuffers.Builder, INTERNAL_BAY_COUNT: number): void;
    static addInternalBayPayloadKg(builder: flatbuffers.Builder, INTERNAL_BAY_PAYLOAD_KG: number): void;
    static endACRAutonomyProfile(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACRAutonomyProfile(builder: flatbuffers.Builder, AUTONOMY_LEVEL: acrAutonomyLevel, GPS_DENIED_CAPABLE: boolean, COMMS_DENIED_CAPABLE: boolean, STACK_NAMEOffset: flatbuffers.Offset, STOWED_LENGTH_M: number, STOWED_SPAN_M: number, STOWED_HEIGHT_M: number, INTERNAL_BAY_COUNT: number, INTERNAL_BAY_PAYLOAD_KG: number): flatbuffers.Offset;
    unpack(): ACRAutonomyProfileT;
    unpackTo(_o: ACRAutonomyProfileT): void;
}
export declare class ACRAutonomyProfileT implements flatbuffers.IGeneratedObject {
    AUTONOMY_LEVEL: acrAutonomyLevel;
    GPS_DENIED_CAPABLE: boolean;
    COMMS_DENIED_CAPABLE: boolean;
    STACK_NAME: string | Uint8Array | null;
    STOWED_LENGTH_M: number;
    STOWED_SPAN_M: number;
    STOWED_HEIGHT_M: number;
    INTERNAL_BAY_COUNT: number;
    INTERNAL_BAY_PAYLOAD_KG: number;
    constructor(AUTONOMY_LEVEL?: acrAutonomyLevel, GPS_DENIED_CAPABLE?: boolean, COMMS_DENIED_CAPABLE?: boolean, STACK_NAME?: string | Uint8Array | null, STOWED_LENGTH_M?: number, STOWED_SPAN_M?: number, STOWED_HEIGHT_M?: number, INTERNAL_BAY_COUNT?: number, INTERNAL_BAY_PAYLOAD_KG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACRAutonomyProfile.d.ts.map