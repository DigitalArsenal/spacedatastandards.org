import * as flatbuffers from 'flatbuffers';
import { PINRule, PINRuleT } from './PINRule.js';
export declare class PIN implements flatbuffers.IUnpackableObject<PINT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PIN;
    static getRootAsPIN(bb: flatbuffers.ByteBuffer, obj?: PIN): PIN;
    static getSizePrefixedRootAsPIN(bb: flatbuffers.ByteBuffer, obj?: PIN): PIN;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    RULES(index: number, obj?: PINRule): PINRule | null;
    rulesLength(): number;
    /**
     * Unix milliseconds of the last change to the policy; 0 = never changed.
     */
    UPDATED_AT(): bigint;
    /**
     * Signature algorithm that produced `SIGNATURE` (e.g., "ed25519", "ml-dsa-65").
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Cryptographic signature over the canonical pin policy record.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startPIN(builder: flatbuffers.Builder): void;
    static addRules(builder: flatbuffers.Builder, RULESOffset: flatbuffers.Offset): void;
    static createRulesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRulesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addUpdatedAt(builder: flatbuffers.Builder, UPDATED_AT: bigint): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPIN(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPINBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPINBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createPIN(builder: flatbuffers.Builder, RULESOffset: flatbuffers.Offset, UPDATED_AT: bigint, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset, SIGNATUREOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PINT;
    unpackTo(_o: PINT): void;
}
export declare class PINT implements flatbuffers.IGeneratedObject {
    RULES: (PINRuleT)[];
    UPDATED_AT: bigint;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    SIGNATURE: (number)[];
    constructor(RULES?: (PINRuleT)[], UPDATED_AT?: bigint, SIGNATURE_ALGORITHM?: string | Uint8Array | null, SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PIN.d.ts.map