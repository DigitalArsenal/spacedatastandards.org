import * as flatbuffers from 'flatbuffers';
/**
 * A generated figure. Opening it is a presentation preference.
 */
export declare class GNCBindingPlot implements flatbuffers.IUnpackableObject<GNCBindingPlotT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCBindingPlot;
    static getRootAsGNCBindingPlot(bb: flatbuffers.ByteBuffer, obj?: GNCBindingPlot): GNCBindingPlot;
    static getSizePrefixedRootAsGNCBindingPlot(bb: flatbuffers.ByteBuffer, obj?: GNCBindingPlot): GNCBindingPlot;
    BINDING_ID(): string | null;
    BINDING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Logical PATH of the output $FIL carrying the image bytes.
     */
    FILE_PATH(): string | null;
    FILE_PATH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OPEN_ON_SAVE(): boolean;
    static startGNCBindingPlot(builder: flatbuffers.Builder): void;
    static addBindingId(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset): void;
    static addFilePath(builder: flatbuffers.Builder, FILE_PATHOffset: flatbuffers.Offset): void;
    static addOpenOnSave(builder: flatbuffers.Builder, OPEN_ON_SAVE: boolean): void;
    static endGNCBindingPlot(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCBindingPlot(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset, FILE_PATHOffset: flatbuffers.Offset, OPEN_ON_SAVE: boolean): flatbuffers.Offset;
    unpack(): GNCBindingPlotT;
    unpackTo(_o: GNCBindingPlotT): void;
}
export declare class GNCBindingPlotT implements flatbuffers.IGeneratedObject {
    BINDING_ID: string | Uint8Array | null;
    FILE_PATH: string | Uint8Array | null;
    OPEN_ON_SAVE: boolean;
    constructor(BINDING_ID?: string | Uint8Array | null, FILE_PATH?: string | Uint8Array | null, OPEN_ON_SAVE?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCBindingPlot.d.ts.map