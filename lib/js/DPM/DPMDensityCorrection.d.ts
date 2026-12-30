import * as flatbuffers from 'flatbuffers';
import { pcfDensityCorrection } from './pcfDensityCorrection.js';
/**
 * One density correction of an asset: what the $OCM of each record that names
 * it states in PERTURBATIONS DENSITY_CORRECTION and the three
 * DENSITY_CORRECTION_ fields.
 */
export declare class DPMDensityCorrection implements flatbuffers.IUnpackableObject<DPMDensityCorrectionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DPMDensityCorrection;
    static getRootAsDPMDensityCorrection(bb: flatbuffers.ByteBuffer, obj?: DPMDensityCorrection): DPMDensityCorrection;
    static getSizePrefixedRootAsDPMDensityCorrection(bb: flatbuffers.ByteBuffer, obj?: DPMDensityCorrection): DPMDensityCorrection;
    /**
     * The correction's number within the asset, 1 or more; a record names it.
     */
    ID(): number;
    /**
     * The correction, as $OCM PERTURBATIONS.DENSITY_CORRECTION. A reader refuses
     * NONE here, and a value it does not know.
     */
    KIND(): pcfDensityCorrection;
    /**
     * CID of the $DCL whose nodes the two vectors copy, as $OCM
     * PERTURBATIONS.DENSITY_CORRECTION_CID; required. Provenance: not compared
     * at flight.
     */
    CID(): string | null;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * That $DCL's CORRECTION.NODE_TIMES_MS over the span of SPACE_WEATHER: UTC
     * Unix milliseconds, strictly increasing. $OCM
     * PERTURBATIONS.DENSITY_CORRECTION_NODE_TIMES_MS.
     */
    NODE_TIMES_MS(index: number): bigint | null;
    nodeTimesMsLength(): number;
    /**
     * One finite s = ln(rho / rho_NRLMSISE00) per NODE_TIMES_MS entry,
     * dimensionless, as that $DCL's
     * CORRECTION.NODE_LOG_DENSITY_SCALE_DIMENSIONLESS: linear between nodes,
     * held at the end values outside them. $OCM
     * PERTURBATIONS.DENSITY_CORRECTION_LOG_DENSITY_SCALE_DIMENSIONLESS.
     */
    NODE_LOG_DENSITY_SCALE_DIMENSIONLESS(index: number): number | null;
    nodeLogDensityScaleDimensionlessLength(): number;
    nodeLogDensityScaleDimensionlessArray(): Float64Array | null;
    static startDPMDensityCorrection(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, ID: number): void;
    static addKind(builder: flatbuffers.Builder, KIND: pcfDensityCorrection): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addNodeTimesMs(builder: flatbuffers.Builder, NODE_TIMES_MSOffset: flatbuffers.Offset): void;
    static createNodeTimesMsVector(builder: flatbuffers.Builder, data: bigint[]): flatbuffers.Offset;
    static startNodeTimesMsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNodeLogDensityScaleDimensionless(builder: flatbuffers.Builder, NODE_LOG_DENSITY_SCALE_DIMENSIONLESSOffset: flatbuffers.Offset): void;
    static createNodeLogDensityScaleDimensionlessVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createNodeLogDensityScaleDimensionlessVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startNodeLogDensityScaleDimensionlessVector(builder: flatbuffers.Builder, numElems: number): void;
    static endDPMDensityCorrection(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDPMDensityCorrection(builder: flatbuffers.Builder, ID: number, KIND: pcfDensityCorrection, CIDOffset: flatbuffers.Offset, NODE_TIMES_MSOffset: flatbuffers.Offset, NODE_LOG_DENSITY_SCALE_DIMENSIONLESSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): DPMDensityCorrectionT;
    unpackTo(_o: DPMDensityCorrectionT): void;
}
export declare class DPMDensityCorrectionT implements flatbuffers.IGeneratedObject {
    ID: number;
    KIND: pcfDensityCorrection;
    CID: string | Uint8Array | null;
    NODE_TIMES_MS: (bigint)[];
    NODE_LOG_DENSITY_SCALE_DIMENSIONLESS: (number)[];
    constructor(ID?: number, KIND?: pcfDensityCorrection, CID?: string | Uint8Array | null, NODE_TIMES_MS?: (bigint)[], NODE_LOG_DENSITY_SCALE_DIMENSIONLESS?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DPMDensityCorrection.d.ts.map