import * as flatbuffers from 'flatbuffers';
import { OPSEntityControl, OPSEntityControlT } from './OPSEntityControl.js';
import { OPSFaction, OPSFactionT } from './OPSFaction.js';
import { OPSObjective, OPSObjectiveT } from './OPSObjective.js';
import { OPSRoePolicy, OPSRoePolicyT } from './OPSRoePolicy.js';
import { opsBattleArena } from './opsBattleArena.js';
import { opsFogMode } from './opsFogMode.js';
import { opsMatchOutcome } from './opsMatchOutcome.js';
import { opsMode } from './opsMode.js';
/**
 * Operational Session & Wargame Governance ($OPS)
 */
export declare class OPS implements flatbuffers.IUnpackableObject<OPST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OPS;
    static getRootAsOPS(bb: flatbuffers.ByteBuffer, obj?: OPS): OPS;
    static getSizePrefixedRootAsOPS(bb: flatbuffers.ByteBuffer, obj?: OPS): OPS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique session identifier (UUIDv4).
     */
    SESSION_ID(): string;
    SESSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * CID of the preceding $OPS revision (empty for genesis).
     */
    PREV_SESSION_CID(): string | null;
    PREV_SESSION_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Root all-hands social room identifier ($SRM.ROOM_ID).
     */
    ROOT_ROOM_ID(): string;
    ROOT_ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Base scenario $REC CID ($SCN) initializing this session.
     */
    SCENARIO_CID(): string | null;
    SCENARIO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Execution and governance mode.
     */
    MODE(): opsMode;
    /**
     * Epistemic fog-of-war posture.
     */
    FOG_MODE(): opsFogMode;
    /**
     * Signing public key hex of the station currently owning the synchronized clock (#2800).
     */
    CLOCK_AUTHORITY_PUBKEY(): string | null;
    CLOCK_AUTHORITY_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Nominal turn/planning pulse duration in simulation seconds (0 for free continuous clock).
     */
    TURN_DURATION_S(): number;
    /**
     * HLA-style lookahead window in simulation seconds for continuous lockstep pipelines.
     */
    LOOKAHEAD_S(): number;
    /**
     * Monotonic session governance revision counter (starts at 1).
     */
    REVISION_SEQ(): bigint;
    /**
     * Unix timestamp in milliseconds when the session was created.
     */
    CREATED_AT(): bigint;
    /**
     * Unix timestamp in milliseconds when this revision was signed.
     */
    UPDATED_AT(): bigint;
    /**
     * True when signed session recording for AAR DVR replay (#2803) is enabled.
     */
    RECORDING_ENABLED(): boolean;
    /**
     * True when this session is closed / archived.
     */
    CLOSED(): boolean;
    /**
     * True when this session is a notional wargame or training exercise (false for live ops).
     */
    NOTIONAL(): boolean;
    /**
     * Signing public key hex of the session owner or referee signing this revision.
     */
    SIGNER_PUBKEY(): string;
    SIGNER_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Signature algorithm identifier ("ml-dsa-65", "ml-dsa-87", "ed25519").
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable session title.
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable mission or wargame brief.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Authorized referee public key hexes (Mode A White-Cell / federated compute nodes).
     */
    REFEREE_PUBKEYS(index: number): string;
    REFEREE_PUBKEYS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    refereePubkeysLength(): number;
    /**
     * Authoritative adjudication WASM module identifier (e.g. "com.digitalarsenal.analysis.sdn-wargame-referee").
     */
    ADJUDICATION_MODULE_ID(): string | null;
    ADJUDICATION_MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Expected SHA-256 hex digest of the deterministic adjudication WASM module binary.
     */
    ADJUDICATION_WASM_SHA256(): string | null;
    ADJUDICATION_WASM_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Faction definitions and compartment room bindings.
     */
    FACTIONS(index: number, obj?: OPSFaction): OPSFaction | null;
    factionsLength(): number;
    /**
     * Entity ownership and operator control bindings.
     */
    ENTITY_CONTROLS(index: number, obj?: OPSEntityControl): OPSEntityControl | null;
    entityControlsLength(): number;
    /**
     * Rules of engagement and adjudication constraints.
     */
    ROE_POLICY(obj?: OPSRoePolicy): OPSRoePolicy | null;
    /**
     * Signature over "$OPS\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    /**
     * Multi-domain battle arena classification for bounded tactical engagements.
     */
    ARENA(): opsBattleArena;
    /**
     * Overall match outcome once victory/defeat criteria resolve.
     */
    MATCH_OUTCOME(): opsMatchOutcome;
    /**
     * Winning faction identifier once MATCH_OUTCOME resolves (empty while in progress or draw).
     */
    WINNER_FACTION_ID(): string | null;
    WINNER_FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Structured victory/defeat objectives evaluated during this engagement.
     */
    OBJECTIVES(index: number, obj?: OPSObjective): OPSObjective | null;
    objectivesLength(): number;
    static startOPS(builder: flatbuffers.Builder): void;
    static addSessionId(builder: flatbuffers.Builder, SESSION_IDOffset: flatbuffers.Offset): void;
    static addPrevSessionCid(builder: flatbuffers.Builder, PREV_SESSION_CIDOffset: flatbuffers.Offset): void;
    static addRootRoomId(builder: flatbuffers.Builder, ROOT_ROOM_IDOffset: flatbuffers.Offset): void;
    static addScenarioCid(builder: flatbuffers.Builder, SCENARIO_CIDOffset: flatbuffers.Offset): void;
    static addMode(builder: flatbuffers.Builder, MODE: opsMode): void;
    static addFogMode(builder: flatbuffers.Builder, FOG_MODE: opsFogMode): void;
    static addClockAuthorityPubkey(builder: flatbuffers.Builder, CLOCK_AUTHORITY_PUBKEYOffset: flatbuffers.Offset): void;
    static addTurnDurationS(builder: flatbuffers.Builder, TURN_DURATION_S: number): void;
    static addLookaheadS(builder: flatbuffers.Builder, LOOKAHEAD_S: number): void;
    static addRevisionSeq(builder: flatbuffers.Builder, REVISION_SEQ: bigint): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_AT: bigint): void;
    static addUpdatedAt(builder: flatbuffers.Builder, UPDATED_AT: bigint): void;
    static addRecordingEnabled(builder: flatbuffers.Builder, RECORDING_ENABLED: boolean): void;
    static addClosed(builder: flatbuffers.Builder, CLOSED: boolean): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addSignerPubkey(builder: flatbuffers.Builder, SIGNER_PUBKEYOffset: flatbuffers.Offset): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addRefereePubkeys(builder: flatbuffers.Builder, REFEREE_PUBKEYSOffset: flatbuffers.Offset): void;
    static createRefereePubkeysVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRefereePubkeysVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAdjudicationModuleId(builder: flatbuffers.Builder, ADJUDICATION_MODULE_IDOffset: flatbuffers.Offset): void;
    static addAdjudicationWasmSha256(builder: flatbuffers.Builder, ADJUDICATION_WASM_SHA256Offset: flatbuffers.Offset): void;
    static addFactions(builder: flatbuffers.Builder, FACTIONSOffset: flatbuffers.Offset): void;
    static createFactionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFactionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEntityControls(builder: flatbuffers.Builder, ENTITY_CONTROLSOffset: flatbuffers.Offset): void;
    static createEntityControlsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEntityControlsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRoePolicy(builder: flatbuffers.Builder, ROE_POLICYOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addArena(builder: flatbuffers.Builder, ARENA: opsBattleArena): void;
    static addMatchOutcome(builder: flatbuffers.Builder, MATCH_OUTCOME: opsMatchOutcome): void;
    static addWinnerFactionId(builder: flatbuffers.Builder, WINNER_FACTION_IDOffset: flatbuffers.Offset): void;
    static addObjectives(builder: flatbuffers.Builder, OBJECTIVESOffset: flatbuffers.Offset): void;
    static createObjectivesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startObjectivesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOPS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishOPSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedOPSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): OPST;
    unpackTo(_o: OPST): void;
}
export declare class OPST implements flatbuffers.IGeneratedObject {
    SESSION_ID: string | Uint8Array | null;
    PREV_SESSION_CID: string | Uint8Array | null;
    ROOT_ROOM_ID: string | Uint8Array | null;
    SCENARIO_CID: string | Uint8Array | null;
    MODE: opsMode;
    FOG_MODE: opsFogMode;
    CLOCK_AUTHORITY_PUBKEY: string | Uint8Array | null;
    TURN_DURATION_S: number;
    LOOKAHEAD_S: number;
    REVISION_SEQ: bigint;
    CREATED_AT: bigint;
    UPDATED_AT: bigint;
    RECORDING_ENABLED: boolean;
    CLOSED: boolean;
    NOTIONAL: boolean;
    SIGNER_PUBKEY: string | Uint8Array | null;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    REFEREE_PUBKEYS: (string)[];
    ADJUDICATION_MODULE_ID: string | Uint8Array | null;
    ADJUDICATION_WASM_SHA256: string | Uint8Array | null;
    FACTIONS: (OPSFactionT)[];
    ENTITY_CONTROLS: (OPSEntityControlT)[];
    ROE_POLICY: OPSRoePolicyT | null;
    SIGNATURE: (number)[];
    ARENA: opsBattleArena;
    MATCH_OUTCOME: opsMatchOutcome;
    WINNER_FACTION_ID: string | Uint8Array | null;
    OBJECTIVES: (OPSObjectiveT)[];
    constructor(SESSION_ID?: string | Uint8Array | null, PREV_SESSION_CID?: string | Uint8Array | null, ROOT_ROOM_ID?: string | Uint8Array | null, SCENARIO_CID?: string | Uint8Array | null, MODE?: opsMode, FOG_MODE?: opsFogMode, CLOCK_AUTHORITY_PUBKEY?: string | Uint8Array | null, TURN_DURATION_S?: number, LOOKAHEAD_S?: number, REVISION_SEQ?: bigint, CREATED_AT?: bigint, UPDATED_AT?: bigint, RECORDING_ENABLED?: boolean, CLOSED?: boolean, NOTIONAL?: boolean, SIGNER_PUBKEY?: string | Uint8Array | null, SIGNATURE_ALGORITHM?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, REFEREE_PUBKEYS?: (string)[], ADJUDICATION_MODULE_ID?: string | Uint8Array | null, ADJUDICATION_WASM_SHA256?: string | Uint8Array | null, FACTIONS?: (OPSFactionT)[], ENTITY_CONTROLS?: (OPSEntityControlT)[], ROE_POLICY?: OPSRoePolicyT | null, SIGNATURE?: (number)[], ARENA?: opsBattleArena, MATCH_OUTCOME?: opsMatchOutcome, WINNER_FACTION_ID?: string | Uint8Array | null, OBJECTIVES?: (OPSObjectiveT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OPS.d.ts.map