import * as flatbuffers from 'flatbuffers';
/**
 * Reference to one faction's compartmentalized belief projection emitted for this turn.
 */
export declare class ADJFactionBelief implements flatbuffers.IUnpackableObject<ADJFactionBeliefT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADJFactionBelief;
    static getRootAsADJFactionBelief(bb: flatbuffers.ByteBuffer, obj?: ADJFactionBelief): ADJFactionBelief;
    static getSizePrefixedRootAsADJFactionBelief(bb: flatbuffers.ByteBuffer, obj?: ADJFactionBelief): ADJFactionBelief;
    /**
     * Faction identifier ($OPS.FACTIONS[].FACTION_ID).
     */
    FACTION_ID(): string;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Compartment $SRM room identifier under whose key the belief record is encrypted.
     */
    COMPARTMENT_ROOM_ID(): string;
    COMPARTMENT_ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * CID of the encrypted $REC carrying this faction's $GSD + $TRK + $CDM belief snapshot.
     */
    BELIEF_REC_CID(): string;
    BELIEF_REC_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * SHA-256 hex digest of the plaintext belief snapshot before encryption (for post-match audit).
     */
    PLAINTEXT_BELIEF_SHA256(): string | null;
    PLAINTEXT_BELIEF_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADJFactionBelief(builder: flatbuffers.Builder): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addCompartmentRoomId(builder: flatbuffers.Builder, COMPARTMENT_ROOM_IDOffset: flatbuffers.Offset): void;
    static addBeliefRecCid(builder: flatbuffers.Builder, BELIEF_REC_CIDOffset: flatbuffers.Offset): void;
    static addPlaintextBeliefSha256(builder: flatbuffers.Builder, PLAINTEXT_BELIEF_SHA256Offset: flatbuffers.Offset): void;
    static endADJFactionBelief(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADJFactionBelief(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset, COMPARTMENT_ROOM_IDOffset: flatbuffers.Offset, BELIEF_REC_CIDOffset: flatbuffers.Offset, PLAINTEXT_BELIEF_SHA256Offset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADJFactionBeliefT;
    unpackTo(_o: ADJFactionBeliefT): void;
}
export declare class ADJFactionBeliefT implements flatbuffers.IGeneratedObject {
    FACTION_ID: string | Uint8Array | null;
    COMPARTMENT_ROOM_ID: string | Uint8Array | null;
    BELIEF_REC_CID: string | Uint8Array | null;
    PLAINTEXT_BELIEF_SHA256: string | Uint8Array | null;
    constructor(FACTION_ID?: string | Uint8Array | null, COMPARTMENT_ROOM_ID?: string | Uint8Array | null, BELIEF_REC_CID?: string | Uint8Array | null, PLAINTEXT_BELIEF_SHA256?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADJFactionBelief.d.ts.map