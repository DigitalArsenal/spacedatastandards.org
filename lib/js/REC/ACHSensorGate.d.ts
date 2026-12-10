import * as flatbuffers from 'flatbuffers';
import { achSensorGateKind } from './achSensorGateKind.js';
/**
 * Optional surface visibility gate attached to the source spacecraft.
 */
export declare class ACHSensorGate implements flatbuffers.IUnpackableObject<ACHSensorGateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHSensorGate;
    static getRootAsACHSensorGate(bb: flatbuffers.ByteBuffer, obj?: ACHSensorGate): ACHSensorGate;
    static getSizePrefixedRootAsACHSensorGate(bb: flatbuffers.ByteBuffer, obj?: ACHSensorGate): ACHSensorGate;
    GATE_KIND(): achSensorGateKind;
    COVERAGE_ANALYSIS_ID(): string | null;
    COVERAGE_ANALYSIS_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    HEALPIX_ORDER(): number;
    HEALPIX_CELL_INDEX(): bigint;
    LATITUDE_DEG(): number;
    LONGITUDE_DEG(): number;
    ALTITUDE_M(): number;
    static startACHSensorGate(builder: flatbuffers.Builder): void;
    static addGateKind(builder: flatbuffers.Builder, GATE_KIND: achSensorGateKind): void;
    static addCoverageAnalysisId(builder: flatbuffers.Builder, COVERAGE_ANALYSIS_IDOffset: flatbuffers.Offset): void;
    static addHealpixOrder(builder: flatbuffers.Builder, HEALPIX_ORDER: number): void;
    static addHealpixCellIndex(builder: flatbuffers.Builder, HEALPIX_CELL_INDEX: bigint): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_M: number): void;
    static endACHSensorGate(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHSensorGate(builder: flatbuffers.Builder, GATE_KIND: achSensorGateKind, COVERAGE_ANALYSIS_IDOffset: flatbuffers.Offset, HEALPIX_ORDER: number, HEALPIX_CELL_INDEX: bigint, LATITUDE_DEG: number, LONGITUDE_DEG: number, ALTITUDE_M: number): flatbuffers.Offset;
    unpack(): ACHSensorGateT;
    unpackTo(_o: ACHSensorGateT): void;
}
export declare class ACHSensorGateT implements flatbuffers.IGeneratedObject {
    GATE_KIND: achSensorGateKind;
    COVERAGE_ANALYSIS_ID: string | Uint8Array | null;
    HEALPIX_ORDER: number;
    HEALPIX_CELL_INDEX: bigint;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    ALTITUDE_M: number;
    constructor(GATE_KIND?: achSensorGateKind, COVERAGE_ANALYSIS_ID?: string | Uint8Array | null, HEALPIX_ORDER?: number, HEALPIX_CELL_INDEX?: bigint, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, ALTITUDE_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHSensorGate.d.ts.map