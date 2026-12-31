import * as flatbuffers from 'flatbuffers';
import { OPSMemberRole, OPSMemberRoleT } from './OPSMemberRole.js';
import { opsFactionSide } from './opsFactionSide.js';
/**
 * Faction compartment definition linking an $OPS side to its private $SRM room.
 */
export declare class OPSFaction implements flatbuffers.IUnpackableObject<OPSFactionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OPSFaction;
    static getRootAsOPSFaction(bb: flatbuffers.ByteBuffer, obj?: OPSFaction): OPSFaction;
    static getSizePrefixedRootAsOPSFaction(bb: flatbuffers.ByteBuffer, obj?: OPSFaction): OPSFaction;
    /**
     * Stable faction identifier (e.g. "blue", "red", "white").
     */
    FACTION_ID(): string;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable faction label.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Alignment side.
     */
    SIDE(): opsFactionSide;
    /**
     * Dedicated private $SRM ROOM_ID holding this faction's chat, orders, and $GSD belief state.
     */
    COMPARTMENT_ROOM_ID(): string | null;
    COMPARTMENT_ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Ephemeral pubsub topic carrying this faction's encrypted $GSD belief projections.
     */
    BELIEF_TOPIC(): string | null;
    BELIEF_TOPIC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Members and roles authorized in this faction.
     */
    MEMBERS(index: number, obj?: OPSMemberRole): OPSMemberRole | null;
    membersLength(): number;
    /**
     * AI tactical difficulty tier for non-player faction units (0=Recruit, 1=Regular, 2=Veteran, 3=Ace; physics identical).
     */
    AI_DIFFICULTY(): number;
    static startOPSFaction(builder: flatbuffers.Builder): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addSide(builder: flatbuffers.Builder, SIDE: opsFactionSide): void;
    static addCompartmentRoomId(builder: flatbuffers.Builder, COMPARTMENT_ROOM_IDOffset: flatbuffers.Offset): void;
    static addBeliefTopic(builder: flatbuffers.Builder, BELIEF_TOPICOffset: flatbuffers.Offset): void;
    static addMembers(builder: flatbuffers.Builder, MEMBERSOffset: flatbuffers.Offset): void;
    static createMembersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMembersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAiDifficulty(builder: flatbuffers.Builder, AI_DIFFICULTY: number): void;
    static endOPSFaction(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOPSFaction(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset, NAMEOffset: flatbuffers.Offset, SIDE: opsFactionSide, COMPARTMENT_ROOM_IDOffset: flatbuffers.Offset, BELIEF_TOPICOffset: flatbuffers.Offset, MEMBERSOffset: flatbuffers.Offset, AI_DIFFICULTY: number): flatbuffers.Offset;
    unpack(): OPSFactionT;
    unpackTo(_o: OPSFactionT): void;
}
export declare class OPSFactionT implements flatbuffers.IGeneratedObject {
    FACTION_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    SIDE: opsFactionSide;
    COMPARTMENT_ROOM_ID: string | Uint8Array | null;
    BELIEF_TOPIC: string | Uint8Array | null;
    MEMBERS: (OPSMemberRoleT)[];
    AI_DIFFICULTY: number;
    constructor(FACTION_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, SIDE?: opsFactionSide, COMPARTMENT_ROOM_ID?: string | Uint8Array | null, BELIEF_TOPIC?: string | Uint8Array | null, MEMBERS?: (OPSMemberRoleT)[], AI_DIFFICULTY?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OPSFaction.d.ts.map