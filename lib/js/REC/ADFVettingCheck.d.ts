import * as flatbuffers from 'flatbuffers';
import { adfCheckResult } from './adfCheckResult.js';
/**
 * Result row of one offline or external-catalog vetting check on a finding.
 */
export declare class ADFVettingCheck implements flatbuffers.IUnpackableObject<ADFVettingCheckT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFVettingCheck;
    static getRootAsADFVettingCheck(bb: flatbuffers.ByteBuffer, obj?: ADFVettingCheck): ADFVettingCheck;
    static getSizePrefixedRootAsADFVettingCheck(bb: flatbuffers.ByteBuffer, obj?: ADFVettingCheck): ADFVettingCheck;
    /**
     * Name of the check or external catalog (e.g., "SIMBAD", "Gaia DR4 BH candidates").
     */
    CHECK_NAME(): string | null;
    CHECK_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Structured check verdict.
     */
    OUTCOME(): adfCheckResult;
    /**
     * Concise human-readable explanation, match summary, or error detail.
     */
    DETAIL(): string | null;
    DETAIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADFVettingCheck(builder: flatbuffers.Builder): void;
    static addCheckName(builder: flatbuffers.Builder, CHECK_NAMEOffset: flatbuffers.Offset): void;
    static addOutcome(builder: flatbuffers.Builder, OUTCOME: adfCheckResult): void;
    static addDetail(builder: flatbuffers.Builder, DETAILOffset: flatbuffers.Offset): void;
    static endADFVettingCheck(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFVettingCheck(builder: flatbuffers.Builder, CHECK_NAMEOffset: flatbuffers.Offset, OUTCOME: adfCheckResult, DETAILOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFVettingCheckT;
    unpackTo(_o: ADFVettingCheckT): void;
}
export declare class ADFVettingCheckT implements flatbuffers.IGeneratedObject {
    CHECK_NAME: string | Uint8Array | null;
    OUTCOME: adfCheckResult;
    DETAIL: string | Uint8Array | null;
    constructor(CHECK_NAME?: string | Uint8Array | null, OUTCOME?: adfCheckResult, DETAIL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFVettingCheck.d.ts.map