import * as flatbuffers from 'flatbuffers';
/**
 * Encrypted room metadata payload for E2EE rooms so SDN relay/storage nodes
 * never observe private room titles, descriptions, tags, or source lists.
 */
export declare class SRMMetadata implements flatbuffers.IUnpackableObject<SRMMetadataT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SRMMetadata;
    static getRootAsSRMMetadata(bb: flatbuffers.ByteBuffer, obj?: SRMMetadata): SRMMetadata;
    static getSizePrefixedRootAsSRMMetadata(bb: flatbuffers.ByteBuffer, obj?: SRMMetadata): SRMMetadata;
    /**
     * Private room title.
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Private room description or mission brief.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Private discovery or classification tags.
     */
    TAGS(index: number): string;
    TAGS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    tagsLength(): number;
    /**
     * Optional IPFS CID of room cover or avatar image.
     */
    AVATAR_CID(): string | null;
    AVATAR_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Recommended SDN data source keys pinned for this room's scenario.
     */
    RECOMMENDED_SOURCES(index: number): string;
    RECOMMENDED_SOURCES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    recommendedSourcesLength(): number;
    static startSRMMetadata(builder: flatbuffers.Builder): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addTags(builder: flatbuffers.Builder, TAGSOffset: flatbuffers.Offset): void;
    static createTagsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTagsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAvatarCid(builder: flatbuffers.Builder, AVATAR_CIDOffset: flatbuffers.Offset): void;
    static addRecommendedSources(builder: flatbuffers.Builder, RECOMMENDED_SOURCESOffset: flatbuffers.Offset): void;
    static createRecommendedSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRecommendedSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSRMMetadata(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSRMMetadata(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset, DESCRIPTIONOffset: flatbuffers.Offset, TAGSOffset: flatbuffers.Offset, AVATAR_CIDOffset: flatbuffers.Offset, RECOMMENDED_SOURCESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SRMMetadataT;
    unpackTo(_o: SRMMetadataT): void;
}
export declare class SRMMetadataT implements flatbuffers.IGeneratedObject {
    TITLE: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    TAGS: (string)[];
    AVATAR_CID: string | Uint8Array | null;
    RECOMMENDED_SOURCES: (string)[];
    constructor(TITLE?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, TAGS?: (string)[], AVATAR_CID?: string | Uint8Array | null, RECOMMENDED_SOURCES?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SRMMetadata.d.ts.map