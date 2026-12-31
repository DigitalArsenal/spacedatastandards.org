import * as flatbuffers from 'flatbuffers';
import { opsObjectiveKind } from './opsObjectiveKind.js';
import { opsObjectiveState } from './opsObjectiveState.js';
/**
 * Structured victory or defeat objective tracked during an $OPS engagement.
 */
export declare class OPSObjective implements flatbuffers.IUnpackableObject<OPSObjectiveT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OPSObjective;
    static getRootAsOPSObjective(bb: flatbuffers.ByteBuffer, obj?: OPSObjective): OPSObjective;
    static getSizePrefixedRootAsOPSObjective(bb: flatbuffers.ByteBuffer, obj?: OPSObjective): OPSObjective;
    /**
     * Stable objective identifier within the scenario.
     */
    OBJECTIVE_ID(): string | null;
    OBJECTIVE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Faction that owns this objective ($OPS.FACTIONS[].FACTION_ID).
     */
    FACTION_ID(): string | null;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Evaluation rule kind.
     */
    KIND(): opsObjectiveKind;
    /**
     * Current evaluation state.
     */
    STATE(): opsObjectiveState;
    /**
     * Canonical target entity or site identifier evaluated by this objective.
     */
    TARGET_ENTITY_ID(): string | null;
    TARGET_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when required for victory (false for secondary bonus objective).
     */
    IS_PRIMARY(): boolean;
    /**
     * Current completion progress in basis points [0..10000].
     */
    PROGRESS_BPS(): number;
    /**
     * Required completion threshold in basis points [0..10000].
     */
    THRESHOLD_BPS(): number;
    /**
     * Optional deadline epoch in milliseconds since Unix epoch (TAI; 0 = no deadline).
     */
    DEADLINE_EPOCH_TAI_MS(): bigint;
    /**
     * Short human-readable objective title.
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable status detail.
     */
    DETAIL(): string | null;
    DETAIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional continuity interruption grace window before objective failure, seconds (NaN = immediate).
     */
    GRACE_WINDOW_S(): number;
    static startOPSObjective(builder: flatbuffers.Builder): void;
    static addObjectiveId(builder: flatbuffers.Builder, OBJECTIVE_IDOffset: flatbuffers.Offset): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: opsObjectiveKind): void;
    static addState(builder: flatbuffers.Builder, STATE: opsObjectiveState): void;
    static addTargetEntityId(builder: flatbuffers.Builder, TARGET_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addIsPrimary(builder: flatbuffers.Builder, IS_PRIMARY: boolean): void;
    static addProgressBps(builder: flatbuffers.Builder, PROGRESS_BPS: number): void;
    static addThresholdBps(builder: flatbuffers.Builder, THRESHOLD_BPS: number): void;
    static addDeadlineEpochTaiMs(builder: flatbuffers.Builder, DEADLINE_EPOCH_TAI_MS: bigint): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addDetail(builder: flatbuffers.Builder, DETAILOffset: flatbuffers.Offset): void;
    static addGraceWindowS(builder: flatbuffers.Builder, GRACE_WINDOW_S: number): void;
    static endOPSObjective(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOPSObjective(builder: flatbuffers.Builder, OBJECTIVE_IDOffset: flatbuffers.Offset, FACTION_IDOffset: flatbuffers.Offset, KIND: opsObjectiveKind, STATE: opsObjectiveState, TARGET_ENTITY_IDOffset: flatbuffers.Offset, IS_PRIMARY: boolean, PROGRESS_BPS: number, THRESHOLD_BPS: number, DEADLINE_EPOCH_TAI_MS: bigint, LABELOffset: flatbuffers.Offset, DETAILOffset: flatbuffers.Offset, GRACE_WINDOW_S: number): flatbuffers.Offset;
    unpack(): OPSObjectiveT;
    unpackTo(_o: OPSObjectiveT): void;
}
export declare class OPSObjectiveT implements flatbuffers.IGeneratedObject {
    OBJECTIVE_ID: string | Uint8Array | null;
    FACTION_ID: string | Uint8Array | null;
    KIND: opsObjectiveKind;
    STATE: opsObjectiveState;
    TARGET_ENTITY_ID: string | Uint8Array | null;
    IS_PRIMARY: boolean;
    PROGRESS_BPS: number;
    THRESHOLD_BPS: number;
    DEADLINE_EPOCH_TAI_MS: bigint;
    LABEL: string | Uint8Array | null;
    DETAIL: string | Uint8Array | null;
    GRACE_WINDOW_S: number;
    constructor(OBJECTIVE_ID?: string | Uint8Array | null, FACTION_ID?: string | Uint8Array | null, KIND?: opsObjectiveKind, STATE?: opsObjectiveState, TARGET_ENTITY_ID?: string | Uint8Array | null, IS_PRIMARY?: boolean, PROGRESS_BPS?: number, THRESHOLD_BPS?: number, DEADLINE_EPOCH_TAI_MS?: bigint, LABEL?: string | Uint8Array | null, DETAIL?: string | Uint8Array | null, GRACE_WINDOW_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OPSObjective.d.ts.map