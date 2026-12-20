import * as flatbuffers from 'flatbuffers';
import { VST, VSTT } from './VST.js';
import { prsActivity } from './prsActivity.js';
/**
 * Plaintext or decrypted presence and presenter co-view payload.
 */
export declare class PRSPayload implements flatbuffers.IUnpackableObject<PRSPayloadT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PRSPayload;
    static getRootAsPRSPayload(bb: flatbuffers.ByteBuffer, obj?: PRSPayload): PRSPayload;
    static getSizePrefixedRootAsPRSPayload(bb: flatbuffers.ByteBuffer, obj?: PRSPayload): PRSPayload;
    /**
     * Current collaborator activity state.
     */
    ACTIVITY(): prsActivity;
    /**
     * Active scenario epoch as an ISO-8601 UTC timestamp when PRESENTING.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Simulation time-rate multiplier when HAS_SIM_SPEED is true.
     */
    SIM_SPEED(): number;
    /**
     * True when SIM_SPEED carries an explicit presenter simulation rate.
     */
    HAS_SIM_SPEED(): boolean;
    /**
     * True when the presenter's simulation clock is running.
     */
    ANIMATING(): boolean;
    /**
     * Active central body NAIF identifier (399 Earth, 301 Moon, 499 Mars).
     */
    CENTER_BODY_NAIF_ID(): number;
    /**
     * Currently focused catalog object or scenario reference identifier.
     */
    FOCUSED_REFERENCE_ID(): string | null;
    FOCUSED_REFERENCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Presenter camera and viewer display state ($VST).
     */
    VIEW_STATE(obj?: VST): VST | null;
    /**
     * IPFS CID of the scenario revision currently loaded by the collaborator.
     */
    LOADED_SCENARIO_CID(): string | null;
    LOADED_SCENARIO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Monotonic synchronized-clock sequence number emitted by the session clock authority (#2800).
     */
    CLOCK_SEQ(): bigint;
    /**
     * Wall-clock UTC anchor timestamp in milliseconds when SIM_EPOCH_TAI_MS was sampled.
     */
    WALL_ANCHOR_UTC_MS(): bigint;
    /**
     * Authoritative simulation epoch in milliseconds since Unix epoch (TAI) at WALL_ANCHOR_UTC_MS.
     */
    SIM_EPOCH_TAI_MS(): bigint;
    /**
     * Target multi-station drift bound in milliseconds (default 150 ms).
     */
    DRIFT_BOUND_MS(): number;
    /**
     * True when the sender is broadcasting as the session's active clock authority.
     */
    IS_CLOCK_AUTHORITY(): boolean;
    /**
     * Optional 64-bit nonce echoed in RTT ping-pong probes for NTP-style clock offset estimation.
     */
    RTT_PROBE_NONCE(): bigint;
    static startPRSPayload(builder: flatbuffers.Builder): void;
    static addActivity(builder: flatbuffers.Builder, ACTIVITY: prsActivity): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addSimSpeed(builder: flatbuffers.Builder, SIM_SPEED: number): void;
    static addHasSimSpeed(builder: flatbuffers.Builder, HAS_SIM_SPEED: boolean): void;
    static addAnimating(builder: flatbuffers.Builder, ANIMATING: boolean): void;
    static addCenterBodyNaifId(builder: flatbuffers.Builder, CENTER_BODY_NAIF_ID: number): void;
    static addFocusedReferenceId(builder: flatbuffers.Builder, FOCUSED_REFERENCE_IDOffset: flatbuffers.Offset): void;
    static addViewState(builder: flatbuffers.Builder, VIEW_STATEOffset: flatbuffers.Offset): void;
    static addLoadedScenarioCid(builder: flatbuffers.Builder, LOADED_SCENARIO_CIDOffset: flatbuffers.Offset): void;
    static addClockSeq(builder: flatbuffers.Builder, CLOCK_SEQ: bigint): void;
    static addWallAnchorUtcMs(builder: flatbuffers.Builder, WALL_ANCHOR_UTC_MS: bigint): void;
    static addSimEpochTaiMs(builder: flatbuffers.Builder, SIM_EPOCH_TAI_MS: bigint): void;
    static addDriftBoundMs(builder: flatbuffers.Builder, DRIFT_BOUND_MS: number): void;
    static addIsClockAuthority(builder: flatbuffers.Builder, IS_CLOCK_AUTHORITY: boolean): void;
    static addRttProbeNonce(builder: flatbuffers.Builder, RTT_PROBE_NONCE: bigint): void;
    static endPRSPayload(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PRSPayloadT;
    unpackTo(_o: PRSPayloadT): void;
}
export declare class PRSPayloadT implements flatbuffers.IGeneratedObject {
    ACTIVITY: prsActivity;
    EPOCH: string | Uint8Array | null;
    SIM_SPEED: number;
    HAS_SIM_SPEED: boolean;
    ANIMATING: boolean;
    CENTER_BODY_NAIF_ID: number;
    FOCUSED_REFERENCE_ID: string | Uint8Array | null;
    VIEW_STATE: VSTT | null;
    LOADED_SCENARIO_CID: string | Uint8Array | null;
    CLOCK_SEQ: bigint;
    WALL_ANCHOR_UTC_MS: bigint;
    SIM_EPOCH_TAI_MS: bigint;
    DRIFT_BOUND_MS: number;
    IS_CLOCK_AUTHORITY: boolean;
    RTT_PROBE_NONCE: bigint;
    constructor(ACTIVITY?: prsActivity, EPOCH?: string | Uint8Array | null, SIM_SPEED?: number, HAS_SIM_SPEED?: boolean, ANIMATING?: boolean, CENTER_BODY_NAIF_ID?: number, FOCUSED_REFERENCE_ID?: string | Uint8Array | null, VIEW_STATE?: VSTT | null, LOADED_SCENARIO_CID?: string | Uint8Array | null, CLOCK_SEQ?: bigint, WALL_ANCHOR_UTC_MS?: bigint, SIM_EPOCH_TAI_MS?: bigint, DRIFT_BOUND_MS?: number, IS_CLOCK_AUTHORITY?: boolean, RTT_PROBE_NONCE?: bigint);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PRSPayload.d.ts.map