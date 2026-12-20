import * as flatbuffers from 'flatbuffers';
/**
 * Plaintext or decrypted signaling / PTT payload.
 */
export declare class WRSPayload implements flatbuffers.IUnpackableObject<WRSPayloadT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WRSPayload;
    static getRootAsWRSPayload(bb: flatbuffers.ByteBuffer, obj?: WRSPayload): WRSPayload;
    static getSizePrefixedRootAsWRSPayload(bb: flatbuffers.ByteBuffer, obj?: WRSPayload): WRSPayload;
    /**
     * SDP offer/answer string when KIND is SDP_OFFER or SDP_ANSWER.
     */
    SDP(): string | null;
    SDP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Serialized ICE candidate string when KIND is ICE_CANDIDATE.
     */
    ICE_CANDIDATE(): string | null;
    ICE_CANDIDATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SDP media line identifier (sdpMid).
     */
    SDP_MID(): string | null;
    SDP_MID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SDP media line index (sdpMLineIndex; -1 if unset).
     */
    SDP_MLINE_INDEX(): number;
    /**
     * Tactical voice net / channel name for PTT floor control (e.g. "all-hands", "blue-net").
     */
    VOICE_NET_ID(): string | null;
    VOICE_NET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Monotonic PTT floor sequence number for conflict resolution.
     */
    PTT_SEQ(): bigint;
    /**
     * PTT floor lease duration in milliseconds when KIND == PTT_GRANT.
     */
    PTT_LEASE_MS(): number;
    /**
     * True when media tracks use SFrame E2EE derived from the room KEY_EPOCH.
     */
    SFRAME_E2EE(): boolean;
    static startWRSPayload(builder: flatbuffers.Builder): void;
    static addSdp(builder: flatbuffers.Builder, SDPOffset: flatbuffers.Offset): void;
    static addIceCandidate(builder: flatbuffers.Builder, ICE_CANDIDATEOffset: flatbuffers.Offset): void;
    static addSdpMid(builder: flatbuffers.Builder, SDP_MIDOffset: flatbuffers.Offset): void;
    static addSdpMlineIndex(builder: flatbuffers.Builder, SDP_MLINE_INDEX: number): void;
    static addVoiceNetId(builder: flatbuffers.Builder, VOICE_NET_IDOffset: flatbuffers.Offset): void;
    static addPttSeq(builder: flatbuffers.Builder, PTT_SEQ: bigint): void;
    static addPttLeaseMs(builder: flatbuffers.Builder, PTT_LEASE_MS: number): void;
    static addSframeE2Ee(builder: flatbuffers.Builder, SFRAME_E2EE: boolean): void;
    static endWRSPayload(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWRSPayload(builder: flatbuffers.Builder, SDPOffset: flatbuffers.Offset, ICE_CANDIDATEOffset: flatbuffers.Offset, SDP_MIDOffset: flatbuffers.Offset, SDP_MLINE_INDEX: number, VOICE_NET_IDOffset: flatbuffers.Offset, PTT_SEQ: bigint, PTT_LEASE_MS: number, SFRAME_E2EE: boolean): flatbuffers.Offset;
    unpack(): WRSPayloadT;
    unpackTo(_o: WRSPayloadT): void;
}
export declare class WRSPayloadT implements flatbuffers.IGeneratedObject {
    SDP: string | Uint8Array | null;
    ICE_CANDIDATE: string | Uint8Array | null;
    SDP_MID: string | Uint8Array | null;
    SDP_MLINE_INDEX: number;
    VOICE_NET_ID: string | Uint8Array | null;
    PTT_SEQ: bigint;
    PTT_LEASE_MS: number;
    SFRAME_E2EE: boolean;
    constructor(SDP?: string | Uint8Array | null, ICE_CANDIDATE?: string | Uint8Array | null, SDP_MID?: string | Uint8Array | null, SDP_MLINE_INDEX?: number, VOICE_NET_ID?: string | Uint8Array | null, PTT_SEQ?: bigint, PTT_LEASE_MS?: number, SFRAME_E2EE?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WRSPayload.d.ts.map