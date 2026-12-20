import * as flatbuffers from 'flatbuffers';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { mlcFigureKind } from './mlcFigureKind.js';
import { msrBasis } from './msrBasis.js';
/**
 * One figure.
 */
export declare class MLCFigure implements flatbuffers.IUnpackableObject<MLCFigureT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MLCFigure;
    static getRootAsMLCFigure(bb: flatbuffers.ByteBuffer, obj?: MLCFigure): MLCFigure;
    static getSizePrefixedRootAsMLCFigure(bb: flatbuffers.ByteBuffer, obj?: MLCFigure): MLCFigure;
    KIND(): mlcFigureKind;
    VALUE(): number;
    /**
     * The unit of VALUE as written, such as "m/s", "kg", "%", "s", "Wh".
     */
    UNIT(): string | null;
    UNIT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    BASIS(): msrBasis;
    /**
     * What computed the value: the method, and the module (reverse-DNS ID) and version that
     * implement it.
     */
    METHOD_ID(): string | null;
    METHOD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    IMPLEMENTATION_ID(): string | null;
    IMPLEMENTATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    IMPLEMENTATION_VERSION(): string | null;
    IMPLEMENTATION_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Every record the figure was computed from, each with the time it became available to the run.
     */
    INPUTS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    inputsLength(): number;
    static startMLCFigure(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: mlcFigureKind): void;
    static addValue(builder: flatbuffers.Builder, VALUE: number): void;
    static addUnit(builder: flatbuffers.Builder, UNITOffset: flatbuffers.Offset): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: msrBasis): void;
    static addMethodId(builder: flatbuffers.Builder, METHOD_IDOffset: flatbuffers.Offset): void;
    static addImplementationId(builder: flatbuffers.Builder, IMPLEMENTATION_IDOffset: flatbuffers.Offset): void;
    static addImplementationVersion(builder: flatbuffers.Builder, IMPLEMENTATION_VERSIONOffset: flatbuffers.Offset): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endMLCFigure(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMLCFigure(builder: flatbuffers.Builder, KIND: mlcFigureKind, VALUE: number, UNITOffset: flatbuffers.Offset, BASIS: msrBasis, METHOD_IDOffset: flatbuffers.Offset, IMPLEMENTATION_IDOffset: flatbuffers.Offset, IMPLEMENTATION_VERSIONOffset: flatbuffers.Offset, INPUTSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MLCFigureT;
    unpackTo(_o: MLCFigureT): void;
}
export declare class MLCFigureT implements flatbuffers.IGeneratedObject {
    KIND: mlcFigureKind;
    VALUE: number;
    UNIT: string | Uint8Array | null;
    BASIS: msrBasis;
    METHOD_ID: string | Uint8Array | null;
    IMPLEMENTATION_ID: string | Uint8Array | null;
    IMPLEMENTATION_VERSION: string | Uint8Array | null;
    INPUTS: (XRCArtifactT)[];
    constructor(KIND?: mlcFigureKind, VALUE?: number, UNIT?: string | Uint8Array | null, BASIS?: msrBasis, METHOD_ID?: string | Uint8Array | null, IMPLEMENTATION_ID?: string | Uint8Array | null, IMPLEMENTATION_VERSION?: string | Uint8Array | null, INPUTS?: (XRCArtifactT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MLCFigure.d.ts.map