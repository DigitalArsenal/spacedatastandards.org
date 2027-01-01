import * as flatbuffers from 'flatbuffers';
import { MDEBehaviorModel, MDEBehaviorModelT } from './MDEBehaviorModel.js';
import { PVN, PVNT } from './PVN.js';
/**
 * Behaviour models of a set of objects.
 */
export declare class MDEBehaviorReport implements flatbuffers.IUnpackableObject<MDEBehaviorReportT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MDEBehaviorReport;
    static getRootAsMDEBehaviorReport(bb: flatbuffers.ByteBuffer, obj?: MDEBehaviorReport): MDEBehaviorReport;
    static getSizePrefixedRootAsMDEBehaviorReport(bb: flatbuffers.ByteBuffer, obj?: MDEBehaviorReport): MDEBehaviorReport;
    /**
     * Identifier of the fit (estimator and configuration).
     */
    MODEL_ID(): string | null;
    MODEL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source data and its terms.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    MODELS(index: number, obj?: MDEBehaviorModel): MDEBehaviorModel | null;
    modelsLength(): number;
    static startMDEBehaviorReport(builder: flatbuffers.Builder): void;
    static addModelId(builder: flatbuffers.Builder, MODEL_IDOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addModels(builder: flatbuffers.Builder, MODELSOffset: flatbuffers.Offset): void;
    static createModelsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startModelsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endMDEBehaviorReport(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): MDEBehaviorReportT;
    unpackTo(_o: MDEBehaviorReportT): void;
}
export declare class MDEBehaviorReportT implements flatbuffers.IGeneratedObject {
    MODEL_ID: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    MODELS: (MDEBehaviorModelT)[];
    constructor(MODEL_ID?: string | Uint8Array | null, PROVENANCE?: PVNT | null, MODELS?: (MDEBehaviorModelT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MDEBehaviorReport.d.ts.map