import * as flatbuffers from 'flatbuffers';
import { GDIColorEntry, GDIColorEntryT } from './GDIColorEntry.js';
/**
 * A published color table: which exact color stands for which values. It is not a
 * ramp: intervals may differ in width, and nothing lies between two entries.
 */
export declare class GDIColorMap implements flatbuffers.IUnpackableObject<GDIColorMapT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GDIColorMap;
    static getRootAsGDIColorMap(bb: flatbuffers.ByteBuffer, obj?: GDIColorMap): GDIColorMap;
    static getSizePrefixedRootAsGDIColorMap(bb: flatbuffers.ByteBuffer, obj?: GDIColorMap): GDIColorMap;
    /**
     * The publisher's title, verbatim (e.g. "Sea Surface Temperature").
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Units of the values, verbatim. Absent means none stated.
     */
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The colors, in the publisher's order. Match a pixel exactly; never interpolate.
     */
    ENTRIES(index: number, obj?: GDIColorEntry): GDIColorEntry | null;
    entriesLength(): number;
    static startGDIColorMap(builder: flatbuffers.Builder): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addEntries(builder: flatbuffers.Builder, ENTRIESOffset: flatbuffers.Offset): void;
    static createEntriesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEntriesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endGDIColorMap(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGDIColorMap(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset, UNITSOffset: flatbuffers.Offset, ENTRIESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GDIColorMapT;
    unpackTo(_o: GDIColorMapT): void;
}
export declare class GDIColorMapT implements flatbuffers.IGeneratedObject {
    TITLE: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    ENTRIES: (GDIColorEntryT)[];
    constructor(TITLE?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, ENTRIES?: (GDIColorEntryT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GDIColorMap.d.ts.map