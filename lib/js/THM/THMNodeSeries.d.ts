import * as flatbuffers from 'flatbuffers';
/**
 * Column-major time series for one thermal node parallel to ELAPSED_S.
 */
export declare class THMNodeSeries implements flatbuffers.IUnpackableObject<THMNodeSeriesT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): THMNodeSeries;
    static getRootAsTHMNodeSeries(bb: flatbuffers.ByteBuffer, obj?: THMNodeSeries): THMNodeSeries;
    static getSizePrefixedRootAsTHMNodeSeries(bb: flatbuffers.ByteBuffer, obj?: THMNodeSeries): THMNodeSeries;
    NODE_ID(): string | null;
    NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MIN_TEMPERATURE_K(): number;
    MAX_TEMPERATURE_K(): number;
    FIRST_LIMIT_CROSSING_S(): number;
    TEMPERATURE_K(index: number): number | null;
    temperatureKLength(): number;
    temperatureKArray(): Float64Array | null;
    CONDUCTED_HEAT_W(index: number): number | null;
    conductedHeatWLength(): number;
    conductedHeatWArray(): Float64Array | null;
    ABSORBED_HEAT_W(index: number): number | null;
    absorbedHeatWLength(): number;
    absorbedHeatWArray(): Float64Array | null;
    INTERNAL_HEAT_W(index: number): number | null;
    internalHeatWLength(): number;
    internalHeatWArray(): Float64Array | null;
    RADIATED_HEAT_W(index: number): number | null;
    radiatedHeatWLength(): number;
    radiatedHeatWArray(): Float64Array | null;
    static startTHMNodeSeries(builder: flatbuffers.Builder): void;
    static addNodeId(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset): void;
    static addMinTemperatureK(builder: flatbuffers.Builder, MIN_TEMPERATURE_K: number): void;
    static addMaxTemperatureK(builder: flatbuffers.Builder, MAX_TEMPERATURE_K: number): void;
    static addFirstLimitCrossingS(builder: flatbuffers.Builder, FIRST_LIMIT_CROSSING_S: number): void;
    static addTemperatureK(builder: flatbuffers.Builder, TEMPERATURE_KOffset: flatbuffers.Offset): void;
    static createTemperatureKVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTemperatureKVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTemperatureKVector(builder: flatbuffers.Builder, numElems: number): void;
    static addConductedHeatW(builder: flatbuffers.Builder, CONDUCTED_HEAT_WOffset: flatbuffers.Offset): void;
    static createConductedHeatWVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createConductedHeatWVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startConductedHeatWVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAbsorbedHeatW(builder: flatbuffers.Builder, ABSORBED_HEAT_WOffset: flatbuffers.Offset): void;
    static createAbsorbedHeatWVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAbsorbedHeatWVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAbsorbedHeatWVector(builder: flatbuffers.Builder, numElems: number): void;
    static addInternalHeatW(builder: flatbuffers.Builder, INTERNAL_HEAT_WOffset: flatbuffers.Offset): void;
    static createInternalHeatWVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createInternalHeatWVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startInternalHeatWVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRadiatedHeatW(builder: flatbuffers.Builder, RADIATED_HEAT_WOffset: flatbuffers.Offset): void;
    static createRadiatedHeatWVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRadiatedHeatWVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRadiatedHeatWVector(builder: flatbuffers.Builder, numElems: number): void;
    static endTHMNodeSeries(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTHMNodeSeries(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset, MIN_TEMPERATURE_K: number, MAX_TEMPERATURE_K: number, FIRST_LIMIT_CROSSING_S: number, TEMPERATURE_KOffset: flatbuffers.Offset, CONDUCTED_HEAT_WOffset: flatbuffers.Offset, ABSORBED_HEAT_WOffset: flatbuffers.Offset, INTERNAL_HEAT_WOffset: flatbuffers.Offset, RADIATED_HEAT_WOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): THMNodeSeriesT;
    unpackTo(_o: THMNodeSeriesT): void;
}
export declare class THMNodeSeriesT implements flatbuffers.IGeneratedObject {
    NODE_ID: string | Uint8Array | null;
    MIN_TEMPERATURE_K: number;
    MAX_TEMPERATURE_K: number;
    FIRST_LIMIT_CROSSING_S: number;
    TEMPERATURE_K: (number)[];
    CONDUCTED_HEAT_W: (number)[];
    ABSORBED_HEAT_W: (number)[];
    INTERNAL_HEAT_W: (number)[];
    RADIATED_HEAT_W: (number)[];
    constructor(NODE_ID?: string | Uint8Array | null, MIN_TEMPERATURE_K?: number, MAX_TEMPERATURE_K?: number, FIRST_LIMIT_CROSSING_S?: number, TEMPERATURE_K?: (number)[], CONDUCTED_HEAT_W?: (number)[], ABSORBED_HEAT_W?: (number)[], INTERNAL_HEAT_W?: (number)[], RADIATED_HEAT_W?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=THMNodeSeries.d.ts.map