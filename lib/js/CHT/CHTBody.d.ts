import * as flatbuffers from 'flatbuffers';
import { CHTAnnotationAnchor, CHTAnnotationAnchorT } from './CHTAnnotationAnchor.js';
import { CHTMention, CHTMentionT } from './CHTMention.js';
import { CHTRevisionSummary, CHTRevisionSummaryT } from './CHTRevisionSummary.js';
/**
 * Plaintext or decrypted payload of a $CHT message.
 */
export declare class CHTBody implements flatbuffers.IUnpackableObject<CHTBodyT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CHTBody;
    static getRootAsCHTBody(bb: flatbuffers.ByteBuffer, obj?: CHTBody): CHTBody;
    static getSizePrefixedRootAsCHTBody(bb: flatbuffers.ByteBuffer, obj?: CHTBody): CHTBody;
    /**
     * UTF-8 message body text (up to 8192 bytes).
     */
    TEXT(): string | null;
    TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Clickable mentions embedded in TEXT.
     */
    MENTIONS(index: number, obj?: CHTMention): CHTMention | null;
    mentionsLength(): number;
    /**
     * Optional scenario revision metadata when KIND is SCENARIO_REVISION.
     */
    REVISION(obj?: CHTRevisionSummary): CHTRevisionSummary | null;
    /**
     * Optional spatial/temporal pin anchor when KIND is ANNOTATION_PIN.
     */
    ANNOTATION(obj?: CHTAnnotationAnchor): CHTAnnotationAnchor | null;
    /**
     * Emoji shortcode or UTF-8 grapheme when KIND is REACTION.
     */
    REACTION_EMOJI(): string | null;
    REACTION_EMOJI(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional attached IPFS CIDs (e.g., $RPT reports or $FIL artifacts).
     */
    ATTACHMENT_CIDS(index: number): string;
    ATTACHMENT_CIDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    attachmentCidsLength(): number;
    static startCHTBody(builder: flatbuffers.Builder): void;
    static addText(builder: flatbuffers.Builder, TEXTOffset: flatbuffers.Offset): void;
    static addMentions(builder: flatbuffers.Builder, MENTIONSOffset: flatbuffers.Offset): void;
    static createMentionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMentionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRevision(builder: flatbuffers.Builder, REVISIONOffset: flatbuffers.Offset): void;
    static addAnnotation(builder: flatbuffers.Builder, ANNOTATIONOffset: flatbuffers.Offset): void;
    static addReactionEmoji(builder: flatbuffers.Builder, REACTION_EMOJIOffset: flatbuffers.Offset): void;
    static addAttachmentCids(builder: flatbuffers.Builder, ATTACHMENT_CIDSOffset: flatbuffers.Offset): void;
    static createAttachmentCidsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAttachmentCidsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCHTBody(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): CHTBodyT;
    unpackTo(_o: CHTBodyT): void;
}
export declare class CHTBodyT implements flatbuffers.IGeneratedObject {
    TEXT: string | Uint8Array | null;
    MENTIONS: (CHTMentionT)[];
    REVISION: CHTRevisionSummaryT | null;
    ANNOTATION: CHTAnnotationAnchorT | null;
    REACTION_EMOJI: string | Uint8Array | null;
    ATTACHMENT_CIDS: (string)[];
    constructor(TEXT?: string | Uint8Array | null, MENTIONS?: (CHTMentionT)[], REVISION?: CHTRevisionSummaryT | null, ANNOTATION?: CHTAnnotationAnchorT | null, REACTION_EMOJI?: string | Uint8Array | null, ATTACHMENT_CIDS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CHTBody.d.ts.map