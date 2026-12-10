import * as flatbuffers from 'flatbuffers';
/**
 * Operator belief snapshot for one spacecraft at a given epoch.
 */
export declare class GSDObjectKnowledge implements flatbuffers.IUnpackableObject<GSDObjectKnowledgeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GSDObjectKnowledge;
    static getRootAsGSDObjectKnowledge(bb: flatbuffers.ByteBuffer, obj?: GSDObjectKnowledge): GSDObjectKnowledge;
    static getSizePrefixedRootAsGSDObjectKnowledge(bb: flatbuffers.ByteBuffer, obj?: GSDObjectKnowledge): GSDObjectKnowledge;
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PREDICTION_EPOCH_S(): number;
    POSTERIOR_EPOCH_S(): number;
    HAS_ORBIT_PRIOR(): boolean;
    ORBIT_AGE_S(): number;
    ORBIT_STALE(): boolean;
    TELEMETRY_AGE_S(): number;
    TELEMETRY_STALE(): boolean;
    LAST_STATION_ID(): string | null;
    LAST_STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STATE_ECI_M_MPS(index: number): number | null;
    stateEciMMpsLength(): number;
    stateEciMMpsArray(): Float64Array | null;
    COVARIANCE_6X6(index: number): number | null;
    covariance6X6Length(): number;
    covariance6X6Array(): Float64Array | null;
    HELD_TEMPERATURE_K(): number;
    HELD_BATTERY_SOC(): number;
    static startGSDObjectKnowledge(builder: flatbuffers.Builder): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addPredictionEpochS(builder: flatbuffers.Builder, PREDICTION_EPOCH_S: number): void;
    static addPosteriorEpochS(builder: flatbuffers.Builder, POSTERIOR_EPOCH_S: number): void;
    static addHasOrbitPrior(builder: flatbuffers.Builder, HAS_ORBIT_PRIOR: boolean): void;
    static addOrbitAgeS(builder: flatbuffers.Builder, ORBIT_AGE_S: number): void;
    static addOrbitStale(builder: flatbuffers.Builder, ORBIT_STALE: boolean): void;
    static addTelemetryAgeS(builder: flatbuffers.Builder, TELEMETRY_AGE_S: number): void;
    static addTelemetryStale(builder: flatbuffers.Builder, TELEMETRY_STALE: boolean): void;
    static addLastStationId(builder: flatbuffers.Builder, LAST_STATION_IDOffset: flatbuffers.Offset): void;
    static addStateEciMMps(builder: flatbuffers.Builder, STATE_ECI_M_MPSOffset: flatbuffers.Offset): void;
    static createStateEciMMpsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createStateEciMMpsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startStateEciMMpsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCovariance6X6(builder: flatbuffers.Builder, COVARIANCE_6X6Offset: flatbuffers.Offset): void;
    static createCovariance6X6Vector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCovariance6X6Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCovariance6X6Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addHeldTemperatureK(builder: flatbuffers.Builder, HELD_TEMPERATURE_K: number): void;
    static addHeldBatterySoc(builder: flatbuffers.Builder, HELD_BATTERY_SOC: number): void;
    static endGSDObjectKnowledge(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGSDObjectKnowledge(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset, PREDICTION_EPOCH_S: number, POSTERIOR_EPOCH_S: number, HAS_ORBIT_PRIOR: boolean, ORBIT_AGE_S: number, ORBIT_STALE: boolean, TELEMETRY_AGE_S: number, TELEMETRY_STALE: boolean, LAST_STATION_IDOffset: flatbuffers.Offset, STATE_ECI_M_MPSOffset: flatbuffers.Offset, COVARIANCE_6X6Offset: flatbuffers.Offset, HELD_TEMPERATURE_K: number, HELD_BATTERY_SOC: number): flatbuffers.Offset;
    unpack(): GSDObjectKnowledgeT;
    unpackTo(_o: GSDObjectKnowledgeT): void;
}
export declare class GSDObjectKnowledgeT implements flatbuffers.IGeneratedObject {
    OBJECT_ID: string | Uint8Array | null;
    PREDICTION_EPOCH_S: number;
    POSTERIOR_EPOCH_S: number;
    HAS_ORBIT_PRIOR: boolean;
    ORBIT_AGE_S: number;
    ORBIT_STALE: boolean;
    TELEMETRY_AGE_S: number;
    TELEMETRY_STALE: boolean;
    LAST_STATION_ID: string | Uint8Array | null;
    STATE_ECI_M_MPS: (number)[];
    COVARIANCE_6X6: (number)[];
    HELD_TEMPERATURE_K: number;
    HELD_BATTERY_SOC: number;
    constructor(OBJECT_ID?: string | Uint8Array | null, PREDICTION_EPOCH_S?: number, POSTERIOR_EPOCH_S?: number, HAS_ORBIT_PRIOR?: boolean, ORBIT_AGE_S?: number, ORBIT_STALE?: boolean, TELEMETRY_AGE_S?: number, TELEMETRY_STALE?: boolean, LAST_STATION_ID?: string | Uint8Array | null, STATE_ECI_M_MPS?: (number)[], COVARIANCE_6X6?: (number)[], HELD_TEMPERATURE_K?: number, HELD_BATTERY_SOC?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GSDObjectKnowledge.d.ts.map