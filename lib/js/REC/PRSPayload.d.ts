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
    constructor(ACTIVITY?: prsActivity, EPOCH?: string | Uint8Array | null, SIM_SPEED?: number, HAS_SIM_SPEED?: boolean, ANIMATING?: boolean, CENTER_BODY_NAIF_ID?: number, FOCUSED_REFERENCE_ID?: string | Uint8Array | null, VIEW_STATE?: VSTT | null, LOADED_SCENARIO_CID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PRSPayload.d.ts.map