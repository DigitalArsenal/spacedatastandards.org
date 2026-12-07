import * as flatbuffers from 'flatbuffers';
import { chtMentionKind } from './chtMentionKind.js';
/**
 * Clickable deep-link mention embedded in a chat message.
 */
export declare class CHTMention implements flatbuffers.IUnpackableObject<CHTMentionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CHTMention;
    static getRootAsCHTMention(bb: flatbuffers.ByteBuffer, obj?: CHTMention): CHTMention;
    static getSizePrefixedRootAsCHTMention(bb: flatbuffers.ByteBuffer, obj?: CHTMention): CHTMention;
    /**
     * Category of entity referenced by this mention.
     */
    KIND(): chtMentionKind;
    /**
     * Display token as written in the message (e.g., "@ISS", "@2026-12-07T14:30Z").
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical target identifier (NORAD ID, ISO-8601 UTC, pubkey hex, room ID, or CID).
     */
    TARGET_ID(): string;
    TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional numeric NORAD catalog ID for direct catalog selection lookup.
     */
    NORAD_CAT_ID(): number;
    /**
     * Optional ISO-8601 UTC epoch for combined object and time navigation.
     */
    EPOCH_UTC(): string | null;
    EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startCHTMention(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: chtMentionKind): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addTargetId(builder: flatbuffers.Builder, TARGET_IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addEpochUtc(builder: flatbuffers.Builder, EPOCH_UTCOffset: flatbuffers.Offset): void;
    static endCHTMention(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCHTMention(builder: flatbuffers.Builder, KIND: chtMentionKind, LABELOffset: flatbuffers.Offset, TARGET_IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, EPOCH_UTCOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CHTMentionT;
    unpackTo(_o: CHTMentionT): void;
}
export declare class CHTMentionT implements flatbuffers.IGeneratedObject {
    KIND: chtMentionKind;
    LABEL: string | Uint8Array | null;
    TARGET_ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    EPOCH_UTC: string | Uint8Array | null;
    constructor(KIND?: chtMentionKind, LABEL?: string | Uint8Array | null, TARGET_ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, EPOCH_UTC?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CHTMention.d.ts.map