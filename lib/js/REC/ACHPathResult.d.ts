import * as flatbuffers from 'flatbuffers';
import { ACHWindow, ACHWindowT } from './ACHWindow.js';
/**
 * Computed windows for one candidate route.
 */
export declare class ACHPathResult implements flatbuffers.IUnpackableObject<ACHPathResultT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHPathResult;
    static getRootAsACHPathResult(bb: flatbuffers.ByteBuffer, obj?: ACHPathResult): ACHPathResult;
    static getSizePrefixedRootAsACHPathResult(bb: flatbuffers.ByteBuffer, obj?: ACHPathResult): ACHPathResult;
    PATH_ID(): string | null;
    PATH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    HOP_COUNT(): number;
    TOTAL_DURATION_S(): number;
    AVAILABILITY_FRACTION(): number;
    LINK_ANALYSIS_IDS(index: number): string;
    LINK_ANALYSIS_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    linkAnalysisIdsLength(): number;
    WINDOWS(index: number, obj?: ACHWindow): ACHWindow | null;
    windowsLength(): number;
    static startACHPathResult(builder: flatbuffers.Builder): void;
    static addPathId(builder: flatbuffers.Builder, PATH_IDOffset: flatbuffers.Offset): void;
    static addHopCount(builder: flatbuffers.Builder, HOP_COUNT: number): void;
    static addTotalDurationS(builder: flatbuffers.Builder, TOTAL_DURATION_S: number): void;
    static addAvailabilityFraction(builder: flatbuffers.Builder, AVAILABILITY_FRACTION: number): void;
    static addLinkAnalysisIds(builder: flatbuffers.Builder, LINK_ANALYSIS_IDSOffset: flatbuffers.Offset): void;
    static createLinkAnalysisIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLinkAnalysisIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWindows(builder: flatbuffers.Builder, WINDOWSOffset: flatbuffers.Offset): void;
    static createWindowsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWindowsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endACHPathResult(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHPathResult(builder: flatbuffers.Builder, PATH_IDOffset: flatbuffers.Offset, HOP_COUNT: number, TOTAL_DURATION_S: number, AVAILABILITY_FRACTION: number, LINK_ANALYSIS_IDSOffset: flatbuffers.Offset, WINDOWSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ACHPathResultT;
    unpackTo(_o: ACHPathResultT): void;
}
export declare class ACHPathResultT implements flatbuffers.IGeneratedObject {
    PATH_ID: string | Uint8Array | null;
    HOP_COUNT: number;
    TOTAL_DURATION_S: number;
    AVAILABILITY_FRACTION: number;
    LINK_ANALYSIS_IDS: (string)[];
    WINDOWS: (ACHWindowT)[];
    constructor(PATH_ID?: string | Uint8Array | null, HOP_COUNT?: number, TOTAL_DURATION_S?: number, AVAILABILITY_FRACTION?: number, LINK_ANALYSIS_IDS?: (string)[], WINDOWS?: (ACHWindowT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHPathResult.d.ts.map