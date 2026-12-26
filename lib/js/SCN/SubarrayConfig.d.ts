import * as flatbuffers from 'flatbuffers';
/**
 * Antennas that work together on one target. NaN means not stated.
 */
export declare class SubarrayConfig implements flatbuffers.IUnpackableObject<SubarrayConfigT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SubarrayConfig;
    static getRootAsSubarrayConfig(bb: flatbuffers.ByteBuffer, obj?: SubarrayConfig): SubarrayConfig;
    static getSizePrefixedRootAsSubarrayConfig(bb: flatbuffers.ByteBuffer, obj?: SubarrayConfig): SubarrayConfig;
    SUBARRAY_ID(): string | null;
    SUBARRAY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What it looks at: a catalog number, or a name of the sky
     */
    TARGET_ID(): string | null;
    TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ELEMENT_ID of each antenna in it
     */
    ELEMENT_IDS(index: number): string;
    ELEMENT_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    elementIdsLength(): number;
    /**
     * Center frequency, MHz
     */
    CENTER_FREQ_MHZ(): number;
    /**
     * Bandwidth, MHz
     */
    BANDWIDTH_MHZ(): number;
    static startSubarrayConfig(builder: flatbuffers.Builder): void;
    static addSubarrayId(builder: flatbuffers.Builder, SUBARRAY_IDOffset: flatbuffers.Offset): void;
    static addTargetId(builder: flatbuffers.Builder, TARGET_IDOffset: flatbuffers.Offset): void;
    static addElementIds(builder: flatbuffers.Builder, ELEMENT_IDSOffset: flatbuffers.Offset): void;
    static createElementIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startElementIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCenterFreqMhz(builder: flatbuffers.Builder, CENTER_FREQ_MHZ: number): void;
    static addBandwidthMhz(builder: flatbuffers.Builder, BANDWIDTH_MHZ: number): void;
    static endSubarrayConfig(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSubarrayConfig(builder: flatbuffers.Builder, SUBARRAY_IDOffset: flatbuffers.Offset, TARGET_IDOffset: flatbuffers.Offset, ELEMENT_IDSOffset: flatbuffers.Offset, CENTER_FREQ_MHZ: number, BANDWIDTH_MHZ: number): flatbuffers.Offset;
    unpack(): SubarrayConfigT;
    unpackTo(_o: SubarrayConfigT): void;
}
export declare class SubarrayConfigT implements flatbuffers.IGeneratedObject {
    SUBARRAY_ID: string | Uint8Array | null;
    TARGET_ID: string | Uint8Array | null;
    ELEMENT_IDS: (string)[];
    CENTER_FREQ_MHZ: number;
    BANDWIDTH_MHZ: number;
    constructor(SUBARRAY_ID?: string | Uint8Array | null, TARGET_ID?: string | Uint8Array | null, ELEMENT_IDS?: (string)[], CENTER_FREQ_MHZ?: number, BANDWIDTH_MHZ?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SubarrayConfig.d.ts.map