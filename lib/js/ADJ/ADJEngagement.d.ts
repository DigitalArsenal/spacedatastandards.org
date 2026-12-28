import * as flatbuffers from 'flatbuffers';
import { adjOutcome } from './adjOutcome.js';
import { adjPhenomenology } from './adjPhenomenology.js';
/**
 * One resolved engagement or disruption event inside an adjudication window.
 */
export declare class ADJEngagement implements flatbuffers.IUnpackableObject<ADJEngagementT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADJEngagement;
    static getRootAsADJEngagement(bb: flatbuffers.ByteBuffer, obj?: ADJEngagement): ADJEngagement;
    static getSizePrefixedRootAsADJEngagement(bb: flatbuffers.ByteBuffer, obj?: ADJEngagement): ADJEngagement;
    /**
     * Stable event identifier within the session.
     */
    EVENT_ID(): string;
    EVENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Originating $ORD.ORDER_ID that triggered this engagement (empty for debris/passive events).
     */
    TRIGGER_ORDER_ID(): string | null;
    TRIGGER_ORDER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Acting / attacking entity identifier.
     */
    ATTACKER_ENTITY_ID(): string | null;
    ATTACKER_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Target entity identifier.
     */
    TARGET_ENTITY_ID(): string;
    TARGET_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Acting faction identifier.
     */
    ATTACKER_FACTION_ID(): string | null;
    ATTACKER_FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Target faction identifier.
     */
    TARGET_FACTION_ID(): string | null;
    TARGET_FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Phenomenology category.
     */
    PHENOMENOLOGY(): adjPhenomenology;
    /**
     * Resolved outcome.
     */
    OUTCOME(): adjOutcome;
    /**
     * Epoch of closest approach or peak effect in milliseconds since Unix epoch (TAI).
     */
    EVENT_EPOCH_TAI_MS(): bigint;
    /**
     * Closest-approach miss distance in meters (-1 when not applicable).
     */
    MISS_DISTANCE_M(): number;
    /**
     * Computed probability of kill / effect in basis points [0..10000] (-1 if deterministic/NA).
     */
    PK_BPS(): number;
    /**
     * Deterministic ChaCha20-DRBG draw in basis points [0..9999] (-1 if deterministic/NA).
     */
    RNG_ROLL_BPS(): number;
    /**
     * Achieved jammer-to-signal ratio in dB when HAS_JS_DB is true.
     */
    JS_RATIO_DB(): number;
    /**
     * True when JS_RATIO_DB is populated.
     */
    HAS_JS_DB(): boolean;
    /**
     * Delivered irradiance or fluence metric (W/m^2 or J/cm^2) when HAS_DEW_METRIC is true.
     */
    DEW_IRRADIANCE_WM2(): number;
    /**
     * True when DEW_IRRADIANCE_WM2 is populated.
     */
    HAS_DEW_METRIC(): boolean;
    /**
     * Optional CID of the updated $DMG damage record applied to TARGET_ENTITY_ID.
     */
    DAMAGE_RECORD_CID(): string | null;
    DAMAGE_RECORD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CID of the generated $SBM satellite breakup debris cloud record.
     */
    BREAKUP_SBM_CID(): string | null;
    BREAKUP_SBM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CID of the generated $CSA third-party consequence assessment record.
     */
    CONSEQUENCE_CSA_CID(): string | null;
    CONSEQUENCE_CSA_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CID of the $RFL RF link / interference budget record.
     */
    RF_LINK_RFL_CID(): string | null;
    RF_LINK_RFL_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Short structured summary note for AAR timeline display.
     */
    SUMMARY(): string | null;
    SUMMARY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CIDv1 of the generated $BLT blast/detonation phenomenology record.
     */
    BLAST_EVENT_CID(): string | null;
    BLAST_EVENT_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADJEngagement(builder: flatbuffers.Builder): void;
    static addEventId(builder: flatbuffers.Builder, EVENT_IDOffset: flatbuffers.Offset): void;
    static addTriggerOrderId(builder: flatbuffers.Builder, TRIGGER_ORDER_IDOffset: flatbuffers.Offset): void;
    static addAttackerEntityId(builder: flatbuffers.Builder, ATTACKER_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addTargetEntityId(builder: flatbuffers.Builder, TARGET_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addAttackerFactionId(builder: flatbuffers.Builder, ATTACKER_FACTION_IDOffset: flatbuffers.Offset): void;
    static addTargetFactionId(builder: flatbuffers.Builder, TARGET_FACTION_IDOffset: flatbuffers.Offset): void;
    static addPhenomenology(builder: flatbuffers.Builder, PHENOMENOLOGY: adjPhenomenology): void;
    static addOutcome(builder: flatbuffers.Builder, OUTCOME: adjOutcome): void;
    static addEventEpochTaiMs(builder: flatbuffers.Builder, EVENT_EPOCH_TAI_MS: bigint): void;
    static addMissDistanceM(builder: flatbuffers.Builder, MISS_DISTANCE_M: number): void;
    static addPkBps(builder: flatbuffers.Builder, PK_BPS: number): void;
    static addRngRollBps(builder: flatbuffers.Builder, RNG_ROLL_BPS: number): void;
    static addJsRatioDb(builder: flatbuffers.Builder, JS_RATIO_DB: number): void;
    static addHasJsDb(builder: flatbuffers.Builder, HAS_JS_DB: boolean): void;
    static addDewIrradianceWm2(builder: flatbuffers.Builder, DEW_IRRADIANCE_WM2: number): void;
    static addHasDewMetric(builder: flatbuffers.Builder, HAS_DEW_METRIC: boolean): void;
    static addDamageRecordCid(builder: flatbuffers.Builder, DAMAGE_RECORD_CIDOffset: flatbuffers.Offset): void;
    static addBreakupSbmCid(builder: flatbuffers.Builder, BREAKUP_SBM_CIDOffset: flatbuffers.Offset): void;
    static addConsequenceCsaCid(builder: flatbuffers.Builder, CONSEQUENCE_CSA_CIDOffset: flatbuffers.Offset): void;
    static addRfLinkRflCid(builder: flatbuffers.Builder, RF_LINK_RFL_CIDOffset: flatbuffers.Offset): void;
    static addSummary(builder: flatbuffers.Builder, SUMMARYOffset: flatbuffers.Offset): void;
    static addBlastEventCid(builder: flatbuffers.Builder, BLAST_EVENT_CIDOffset: flatbuffers.Offset): void;
    static endADJEngagement(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADJEngagement(builder: flatbuffers.Builder, EVENT_IDOffset: flatbuffers.Offset, TRIGGER_ORDER_IDOffset: flatbuffers.Offset, ATTACKER_ENTITY_IDOffset: flatbuffers.Offset, TARGET_ENTITY_IDOffset: flatbuffers.Offset, ATTACKER_FACTION_IDOffset: flatbuffers.Offset, TARGET_FACTION_IDOffset: flatbuffers.Offset, PHENOMENOLOGY: adjPhenomenology, OUTCOME: adjOutcome, EVENT_EPOCH_TAI_MS: bigint, MISS_DISTANCE_M: number, PK_BPS: number, RNG_ROLL_BPS: number, JS_RATIO_DB: number, HAS_JS_DB: boolean, DEW_IRRADIANCE_WM2: number, HAS_DEW_METRIC: boolean, DAMAGE_RECORD_CIDOffset: flatbuffers.Offset, BREAKUP_SBM_CIDOffset: flatbuffers.Offset, CONSEQUENCE_CSA_CIDOffset: flatbuffers.Offset, RF_LINK_RFL_CIDOffset: flatbuffers.Offset, SUMMARYOffset: flatbuffers.Offset, BLAST_EVENT_CIDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADJEngagementT;
    unpackTo(_o: ADJEngagementT): void;
}
export declare class ADJEngagementT implements flatbuffers.IGeneratedObject {
    EVENT_ID: string | Uint8Array | null;
    TRIGGER_ORDER_ID: string | Uint8Array | null;
    ATTACKER_ENTITY_ID: string | Uint8Array | null;
    TARGET_ENTITY_ID: string | Uint8Array | null;
    ATTACKER_FACTION_ID: string | Uint8Array | null;
    TARGET_FACTION_ID: string | Uint8Array | null;
    PHENOMENOLOGY: adjPhenomenology;
    OUTCOME: adjOutcome;
    EVENT_EPOCH_TAI_MS: bigint;
    MISS_DISTANCE_M: number;
    PK_BPS: number;
    RNG_ROLL_BPS: number;
    JS_RATIO_DB: number;
    HAS_JS_DB: boolean;
    DEW_IRRADIANCE_WM2: number;
    HAS_DEW_METRIC: boolean;
    DAMAGE_RECORD_CID: string | Uint8Array | null;
    BREAKUP_SBM_CID: string | Uint8Array | null;
    CONSEQUENCE_CSA_CID: string | Uint8Array | null;
    RF_LINK_RFL_CID: string | Uint8Array | null;
    SUMMARY: string | Uint8Array | null;
    BLAST_EVENT_CID: string | Uint8Array | null;
    constructor(EVENT_ID?: string | Uint8Array | null, TRIGGER_ORDER_ID?: string | Uint8Array | null, ATTACKER_ENTITY_ID?: string | Uint8Array | null, TARGET_ENTITY_ID?: string | Uint8Array | null, ATTACKER_FACTION_ID?: string | Uint8Array | null, TARGET_FACTION_ID?: string | Uint8Array | null, PHENOMENOLOGY?: adjPhenomenology, OUTCOME?: adjOutcome, EVENT_EPOCH_TAI_MS?: bigint, MISS_DISTANCE_M?: number, PK_BPS?: number, RNG_ROLL_BPS?: number, JS_RATIO_DB?: number, HAS_JS_DB?: boolean, DEW_IRRADIANCE_WM2?: number, HAS_DEW_METRIC?: boolean, DAMAGE_RECORD_CID?: string | Uint8Array | null, BREAKUP_SBM_CID?: string | Uint8Array | null, CONSEQUENCE_CSA_CID?: string | Uint8Array | null, RF_LINK_RFL_CID?: string | Uint8Array | null, SUMMARY?: string | Uint8Array | null, BLAST_EVENT_CID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADJEngagement.d.ts.map