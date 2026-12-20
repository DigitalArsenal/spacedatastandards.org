import * as flatbuffers from 'flatbuffers';
/**
 * One member of the task's set that counted toward the condition in the block.
 */
export declare class MSRProvider implements flatbuffers.IUnpackableObject<MSRProviderT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSRProvider;
    static getRootAsMSRProvider(bb: flatbuffers.ByteBuffer, obj?: MSRProvider): MSRProvider;
    static getSizePrefixedRootAsMSRProvider(bb: flatbuffers.ByteBuffer, obj?: MSRProvider): MSRProvider;
    /**
     * The entity or target ID the run used for the member: the ID of an owned satellite, which has no
     * NORAD number, or of a cataloged one.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * NORAD catalog number. 0: the member has none.
     */
    NORAD_CAT_ID(): number;
    /**
     * Fraction, 0 to 1, of the block's met time (the time the condition held at a point of the
     * task's AREA) during which this member counted toward it. NaN: not stated, never zero.
     */
    SHARE(): number;
    static startMSRProvider(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addShare(builder: flatbuffers.Builder, SHARE: number): void;
    static endMSRProvider(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMSRProvider(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, SHARE: number): flatbuffers.Offset;
    unpack(): MSRProviderT;
    unpackTo(_o: MSRProviderT): void;
}
export declare class MSRProviderT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    SHARE: number;
    constructor(ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, SHARE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSRProvider.d.ts.map