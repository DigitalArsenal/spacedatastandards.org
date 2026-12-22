import * as flatbuffers from 'flatbuffers';
/**
 * The score of one draw.
 */
export declare class OXCDrawTerm implements flatbuffers.IUnpackableObject<OXCDrawTermT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCDrawTerm;
    static getRootAsOXCDrawTerm(bb: flatbuffers.ByteBuffer, obj?: OXCDrawTerm): OXCDrawTerm;
    static getSizePrefixedRootAsOXCDrawTerm(bb: flatbuffers.ByteBuffer, obj?: OXCDrawTerm): OXCDrawTerm;
    /**
     * Weight before the observation; the weights sum to 1.
     */
    WEIGHT(): number;
    /**
     * Share of the mixture's likelihood after the observation; they sum to 1.
     */
    POSTERIOR_CONTRIBUTION(): number;
    MAHALANOBIS_SQ(): number;
    LOG_DETERMINANT(): number;
    LOG_LIKELIHOOD(): number;
    /**
     * Observed less predicted, wrapped to half a period either way.
     */
    RESIDUALS(index: number): number | null;
    residualsLength(): number;
    residualsArray(): Float64Array | null;
    static startOXCDrawTerm(builder: flatbuffers.Builder): void;
    static addWeight(builder: flatbuffers.Builder, WEIGHT: number): void;
    static addPosteriorContribution(builder: flatbuffers.Builder, POSTERIOR_CONTRIBUTION: number): void;
    static addMahalanobisSq(builder: flatbuffers.Builder, MAHALANOBIS_SQ: number): void;
    static addLogDeterminant(builder: flatbuffers.Builder, LOG_DETERMINANT: number): void;
    static addLogLikelihood(builder: flatbuffers.Builder, LOG_LIKELIHOOD: number): void;
    static addResiduals(builder: flatbuffers.Builder, RESIDUALSOffset: flatbuffers.Offset): void;
    static createResidualsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createResidualsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startResidualsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOXCDrawTerm(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCDrawTerm(builder: flatbuffers.Builder, WEIGHT: number, POSTERIOR_CONTRIBUTION: number, MAHALANOBIS_SQ: number, LOG_DETERMINANT: number, LOG_LIKELIHOOD: number, RESIDUALSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCDrawTermT;
    unpackTo(_o: OXCDrawTermT): void;
}
export declare class OXCDrawTermT implements flatbuffers.IGeneratedObject {
    WEIGHT: number;
    POSTERIOR_CONTRIBUTION: number;
    MAHALANOBIS_SQ: number;
    LOG_DETERMINANT: number;
    LOG_LIKELIHOOD: number;
    RESIDUALS: (number)[];
    constructor(WEIGHT?: number, POSTERIOR_CONTRIBUTION?: number, MAHALANOBIS_SQ?: number, LOG_DETERMINANT?: number, LOG_LIKELIHOOD?: number, RESIDUALS?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCDrawTerm.d.ts.map