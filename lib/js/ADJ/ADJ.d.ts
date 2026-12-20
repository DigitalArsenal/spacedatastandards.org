import * as flatbuffers from 'flatbuffers';
import { ADJAttestation, ADJAttestationT } from './ADJAttestation.js';
import { ADJEngagement, ADJEngagementT } from './ADJEngagement.js';
import { ADJFactionBelief, ADJFactionBeliefT } from './ADJFactionBelief.js';
/**
 * Deterministic Turn & Engagement Adjudication Record ($ADJ)
 */
export declare class ADJ implements flatbuffers.IUnpackableObject<ADJT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADJ;
    static getRootAsADJ(bb: flatbuffers.ByteBuffer, obj?: ADJ): ADJ;
    static getSizePrefixedRootAsADJ(bb: flatbuffers.ByteBuffer, obj?: ADJ): ADJ;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique adjudication identifier.
     */
    ADJUDICATION_ID(): string;
    ADJUDICATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Operational session identifier ($OPS.SESSION_ID).
     */
    SESSION_ID(): string;
    SESSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * CID of the preceding $ADJ record in this session (empty for turn 1).
     */
    PREV_ADJUDICATION_CID(): string | null;
    PREV_ADJUDICATION_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Monotonic turn sequence number (starts at 1).
     */
    TURN_SEQ(): bigint;
    /**
     * Turn start simulation epoch in milliseconds since Unix epoch (TAI).
     */
    EPOCH_START_TAI_MS(): bigint;
    /**
     * Turn end simulation epoch in milliseconds since Unix epoch (TAI).
     */
    EPOCH_END_TAI_MS(): bigint;
    /**
     * Wall-clock adjudication completion time in milliseconds since Unix epoch (UTC).
     */
    ADJUDICATED_AT(): bigint;
    /**
     * Authoritative adjudication WASM module identifier.
     */
    ENGINE_MODULE_ID(): string;
    ENGINE_MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * SHA-256 hex digest of the deterministic WASM module binary that produced this record.
     */
    ENGINE_WASM_SHA256(): string;
    ENGINE_WASM_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * CID of the accompanying $XRC execution receipt.
     */
    EXECUTION_RECEIPT_CID(): string | null;
    EXECUTION_RECEIPT_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CID of the updated canonical Truth $SCN/$REC checkpoint (published to White-Cell / post-match).
     */
    TRUTH_STATE_CID(): string | null;
    TRUTH_STATE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when this record is from a notional wargame or exercise.
     */
    NOTIONAL(): boolean;
    /**
     * 32-byte combined deterministic RNG seed derived from all factions' revealed RNG_SEED_SHARES.
     */
    COMBINED_RNG_SEED(index: number): number | null;
    combinedRngSeedLength(): number;
    combinedRngSeedArray(): Uint8Array | null;
    /**
     * 32-byte SHA-256 digest of the canonical serialized post-turn simulation state (cross-runtime parity hash).
     */
    STATE_HASH_SHA256(index: number): number | null;
    stateHashSha256Length(): number;
    stateHashSha256Array(): Uint8Array;
    /**
     * Ordered list of input $ORD CIDs consumed in this turn (canonical lexicographic sort).
     */
    INPUT_ORDER_CIDS(index: number): string;
    INPUT_ORDER_CIDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    inputOrderCidsLength(): number;
    /**
     * Resolved engagement and disruption events within [EPOCH_START_TAI_MS, EPOCH_END_TAI_MS].
     */
    ENGAGEMENTS(index: number, obj?: ADJEngagement): ADJEngagement | null;
    engagementsLength(): number;
    /**
     * Per-faction compartmentalized belief projections emitted for this turn.
     */
    FACTION_BELIEFS(index: number, obj?: ADJFactionBelief): ADJFactionBelief | null;
    factionBeliefsLength(): number;
    /**
     * Signatures from the referee(s) or all lockstep peers attesting STATE_HASH_SHA256.
     */
    ATTESTATIONS(index: number, obj?: ADJAttestation): ADJAttestation | null;
    attestationsLength(): number;
    static startADJ(builder: flatbuffers.Builder): void;
    static addAdjudicationId(builder: flatbuffers.Builder, ADJUDICATION_IDOffset: flatbuffers.Offset): void;
    static addSessionId(builder: flatbuffers.Builder, SESSION_IDOffset: flatbuffers.Offset): void;
    static addPrevAdjudicationCid(builder: flatbuffers.Builder, PREV_ADJUDICATION_CIDOffset: flatbuffers.Offset): void;
    static addTurnSeq(builder: flatbuffers.Builder, TURN_SEQ: bigint): void;
    static addEpochStartTaiMs(builder: flatbuffers.Builder, EPOCH_START_TAI_MS: bigint): void;
    static addEpochEndTaiMs(builder: flatbuffers.Builder, EPOCH_END_TAI_MS: bigint): void;
    static addAdjudicatedAt(builder: flatbuffers.Builder, ADJUDICATED_AT: bigint): void;
    static addEngineModuleId(builder: flatbuffers.Builder, ENGINE_MODULE_IDOffset: flatbuffers.Offset): void;
    static addEngineWasmSha256(builder: flatbuffers.Builder, ENGINE_WASM_SHA256Offset: flatbuffers.Offset): void;
    static addExecutionReceiptCid(builder: flatbuffers.Builder, EXECUTION_RECEIPT_CIDOffset: flatbuffers.Offset): void;
    static addTruthStateCid(builder: flatbuffers.Builder, TRUTH_STATE_CIDOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addCombinedRngSeed(builder: flatbuffers.Builder, COMBINED_RNG_SEEDOffset: flatbuffers.Offset): void;
    static createCombinedRngSeedVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCombinedRngSeedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStateHashSha256(builder: flatbuffers.Builder, STATE_HASH_SHA256Offset: flatbuffers.Offset): void;
    static createStateHashSha256Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startStateHashSha256Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addInputOrderCids(builder: flatbuffers.Builder, INPUT_ORDER_CIDSOffset: flatbuffers.Offset): void;
    static createInputOrderCidsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputOrderCidsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEngagements(builder: flatbuffers.Builder, ENGAGEMENTSOffset: flatbuffers.Offset): void;
    static createEngagementsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEngagementsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFactionBeliefs(builder: flatbuffers.Builder, FACTION_BELIEFSOffset: flatbuffers.Offset): void;
    static createFactionBeliefsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFactionBeliefsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAttestations(builder: flatbuffers.Builder, ATTESTATIONSOffset: flatbuffers.Offset): void;
    static createAttestationsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAttestationsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADJ(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishADJBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedADJBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createADJ(builder: flatbuffers.Builder, ADJUDICATION_IDOffset: flatbuffers.Offset, SESSION_IDOffset: flatbuffers.Offset, PREV_ADJUDICATION_CIDOffset: flatbuffers.Offset, TURN_SEQ: bigint, EPOCH_START_TAI_MS: bigint, EPOCH_END_TAI_MS: bigint, ADJUDICATED_AT: bigint, ENGINE_MODULE_IDOffset: flatbuffers.Offset, ENGINE_WASM_SHA256Offset: flatbuffers.Offset, EXECUTION_RECEIPT_CIDOffset: flatbuffers.Offset, TRUTH_STATE_CIDOffset: flatbuffers.Offset, NOTIONAL: boolean, COMBINED_RNG_SEEDOffset: flatbuffers.Offset, STATE_HASH_SHA256Offset: flatbuffers.Offset, INPUT_ORDER_CIDSOffset: flatbuffers.Offset, ENGAGEMENTSOffset: flatbuffers.Offset, FACTION_BELIEFSOffset: flatbuffers.Offset, ATTESTATIONSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADJT;
    unpackTo(_o: ADJT): void;
}
export declare class ADJT implements flatbuffers.IGeneratedObject {
    ADJUDICATION_ID: string | Uint8Array | null;
    SESSION_ID: string | Uint8Array | null;
    PREV_ADJUDICATION_CID: string | Uint8Array | null;
    TURN_SEQ: bigint;
    EPOCH_START_TAI_MS: bigint;
    EPOCH_END_TAI_MS: bigint;
    ADJUDICATED_AT: bigint;
    ENGINE_MODULE_ID: string | Uint8Array | null;
    ENGINE_WASM_SHA256: string | Uint8Array | null;
    EXECUTION_RECEIPT_CID: string | Uint8Array | null;
    TRUTH_STATE_CID: string | Uint8Array | null;
    NOTIONAL: boolean;
    COMBINED_RNG_SEED: (number)[];
    STATE_HASH_SHA256: (number)[];
    INPUT_ORDER_CIDS: (string)[];
    ENGAGEMENTS: (ADJEngagementT)[];
    FACTION_BELIEFS: (ADJFactionBeliefT)[];
    ATTESTATIONS: (ADJAttestationT)[];
    constructor(ADJUDICATION_ID?: string | Uint8Array | null, SESSION_ID?: string | Uint8Array | null, PREV_ADJUDICATION_CID?: string | Uint8Array | null, TURN_SEQ?: bigint, EPOCH_START_TAI_MS?: bigint, EPOCH_END_TAI_MS?: bigint, ADJUDICATED_AT?: bigint, ENGINE_MODULE_ID?: string | Uint8Array | null, ENGINE_WASM_SHA256?: string | Uint8Array | null, EXECUTION_RECEIPT_CID?: string | Uint8Array | null, TRUTH_STATE_CID?: string | Uint8Array | null, NOTIONAL?: boolean, COMBINED_RNG_SEED?: (number)[], STATE_HASH_SHA256?: (number)[], INPUT_ORDER_CIDS?: (string)[], ENGAGEMENTS?: (ADJEngagementT)[], FACTION_BELIEFS?: (ADJFactionBeliefT)[], ATTESTATIONS?: (ADJAttestationT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADJ.d.ts.map