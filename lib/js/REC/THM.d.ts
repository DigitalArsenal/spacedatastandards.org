import * as flatbuffers from 'flatbuffers';
import { THMConductiveLink, THMConductiveLinkT } from './THMConductiveLink.js';
import { THMNodeSeries, THMNodeSeriesT } from './THMNodeSeries.js';
import { THMNodeSpec, THMNodeSpecT } from './THMNodeSpec.js';
import { THMSurfaceFace, THMSurfaceFaceT } from './THMSurfaceFace.js';
import { thmEnvelopeKind } from './thmEnvelopeKind.js';
import { thmResultState } from './thmResultState.js';
/**
 * Conductive and Radiative Spacecraft Thermal Network record.
 */
export declare class THM implements flatbuffers.IUnpackableObject<THMT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): THM;
    static getRootAsTHM(bb: flatbuffers.ByteBuffer, obj?: THM): THM;
    static getSizePrefixedRootAsTHM(bb: flatbuffers.ByteBuffer, obj?: THM): THM;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    NETWORK_ID(): string | null;
    NETWORK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ENVELOPE_KIND(): thmEnvelopeKind;
    RESULT_STATE(): thmResultState;
    CENTRAL_BODY_NAIF_ID(): number;
    LOAD_NODE_ID(): string | null;
    LOAD_NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LOSS_NODE_ID(): string | null;
    LOSS_NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOLAR_IRRADIANCE_W_M2(): number;
    PLANET_ALBEDO(): number;
    PLANET_IR_W_M2(): number;
    EARTH_QUADRATURE_ORDER(): number;
    MAX_STEP_S(): number;
    NODE_COUNT(): number;
    SAMPLE_COUNT(): number;
    AGGREGATE_MIN_TEMP_K(): number;
    AGGREGATE_MAX_TEMP_K(): number;
    MAX_ENERGY_RESIDUAL_W(): number;
    ERROR_CODE(): string | null;
    ERROR_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_MESSAGE(): string | null;
    ERROR_MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    NODES(index: number, obj?: THMNodeSpec): THMNodeSpec | null;
    nodesLength(): number;
    LINKS(index: number, obj?: THMConductiveLink): THMConductiveLink | null;
    linksLength(): number;
    SURFACES(index: number, obj?: THMSurfaceFace): THMSurfaceFace | null;
    surfacesLength(): number;
    ELAPSED_S(index: number): number | null;
    elapsedSLength(): number;
    elapsedSArray(): Float64Array | null;
    AGGREGATE_TEMPERATURE_K(index: number): number | null;
    aggregateTemperatureKLength(): number;
    aggregateTemperatureKArray(): Float64Array | null;
    BALANCE_RESIDUAL_W(index: number): number | null;
    balanceResidualWLength(): number;
    balanceResidualWArray(): Float64Array | null;
    NODE_SERIES(index: number, obj?: THMNodeSeries): THMNodeSeries | null;
    nodeSeriesLength(): number;
    /**
     * Area of the radiators once deployed, m^2.
     */
    DEPLOYABLE_RADIATOR_AREA_M2(): number;
    /**
     * Highest temperature at which the radiators reject heat, K.
     */
    PEAK_REJECTION_TEMP_K(): number;
    /**
     * How long the load runs in each duty cycle, s.
     */
    ACTIVE_DUTY_CYCLE_S(): number;
    /**
     * How long the network cools in each duty cycle, s.
     */
    COOLDOWN_CYCLE_S(): number;
    static startTHM(builder: flatbuffers.Builder): void;
    static addNetworkId(builder: flatbuffers.Builder, NETWORK_IDOffset: flatbuffers.Offset): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addEnvelopeKind(builder: flatbuffers.Builder, ENVELOPE_KIND: thmEnvelopeKind): void;
    static addResultState(builder: flatbuffers.Builder, RESULT_STATE: thmResultState): void;
    static addCentralBodyNaifId(builder: flatbuffers.Builder, CENTRAL_BODY_NAIF_ID: number): void;
    static addLoadNodeId(builder: flatbuffers.Builder, LOAD_NODE_IDOffset: flatbuffers.Offset): void;
    static addLossNodeId(builder: flatbuffers.Builder, LOSS_NODE_IDOffset: flatbuffers.Offset): void;
    static addSolarIrradianceWM2(builder: flatbuffers.Builder, SOLAR_IRRADIANCE_W_M2: number): void;
    static addPlanetAlbedo(builder: flatbuffers.Builder, PLANET_ALBEDO: number): void;
    static addPlanetIrWM2(builder: flatbuffers.Builder, PLANET_IR_W_M2: number): void;
    static addEarthQuadratureOrder(builder: flatbuffers.Builder, EARTH_QUADRATURE_ORDER: number): void;
    static addMaxStepS(builder: flatbuffers.Builder, MAX_STEP_S: number): void;
    static addNodeCount(builder: flatbuffers.Builder, NODE_COUNT: number): void;
    static addSampleCount(builder: flatbuffers.Builder, SAMPLE_COUNT: number): void;
    static addAggregateMinTempK(builder: flatbuffers.Builder, AGGREGATE_MIN_TEMP_K: number): void;
    static addAggregateMaxTempK(builder: flatbuffers.Builder, AGGREGATE_MAX_TEMP_K: number): void;
    static addMaxEnergyResidualW(builder: flatbuffers.Builder, MAX_ENERGY_RESIDUAL_W: number): void;
    static addErrorCode(builder: flatbuffers.Builder, ERROR_CODEOffset: flatbuffers.Offset): void;
    static addErrorMessage(builder: flatbuffers.Builder, ERROR_MESSAGEOffset: flatbuffers.Offset): void;
    static addNodes(builder: flatbuffers.Builder, NODESOffset: flatbuffers.Offset): void;
    static createNodesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startNodesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLinks(builder: flatbuffers.Builder, LINKSOffset: flatbuffers.Offset): void;
    static createLinksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLinksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSurfaces(builder: flatbuffers.Builder, SURFACESOffset: flatbuffers.Offset): void;
    static createSurfacesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSurfacesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addElapsedS(builder: flatbuffers.Builder, ELAPSED_SOffset: flatbuffers.Offset): void;
    static createElapsedSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createElapsedSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startElapsedSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAggregateTemperatureK(builder: flatbuffers.Builder, AGGREGATE_TEMPERATURE_KOffset: flatbuffers.Offset): void;
    static createAggregateTemperatureKVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAggregateTemperatureKVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAggregateTemperatureKVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBalanceResidualW(builder: flatbuffers.Builder, BALANCE_RESIDUAL_WOffset: flatbuffers.Offset): void;
    static createBalanceResidualWVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createBalanceResidualWVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startBalanceResidualWVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNodeSeries(builder: flatbuffers.Builder, NODE_SERIESOffset: flatbuffers.Offset): void;
    static createNodeSeriesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startNodeSeriesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDeployableRadiatorAreaM2(builder: flatbuffers.Builder, DEPLOYABLE_RADIATOR_AREA_M2: number): void;
    static addPeakRejectionTempK(builder: flatbuffers.Builder, PEAK_REJECTION_TEMP_K: number): void;
    static addActiveDutyCycleS(builder: flatbuffers.Builder, ACTIVE_DUTY_CYCLE_S: number): void;
    static addCooldownCycleS(builder: flatbuffers.Builder, COOLDOWN_CYCLE_S: number): void;
    static endTHM(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishTHMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedTHMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createTHM(builder: flatbuffers.Builder, NETWORK_IDOffset: flatbuffers.Offset, OBJECT_IDOffset: flatbuffers.Offset, ENVELOPE_KIND: thmEnvelopeKind, RESULT_STATE: thmResultState, CENTRAL_BODY_NAIF_ID: number, LOAD_NODE_IDOffset: flatbuffers.Offset, LOSS_NODE_IDOffset: flatbuffers.Offset, SOLAR_IRRADIANCE_W_M2: number, PLANET_ALBEDO: number, PLANET_IR_W_M2: number, EARTH_QUADRATURE_ORDER: number, MAX_STEP_S: number, NODE_COUNT: number, SAMPLE_COUNT: number, AGGREGATE_MIN_TEMP_K: number, AGGREGATE_MAX_TEMP_K: number, MAX_ENERGY_RESIDUAL_W: number, ERROR_CODEOffset: flatbuffers.Offset, ERROR_MESSAGEOffset: flatbuffers.Offset, NODESOffset: flatbuffers.Offset, LINKSOffset: flatbuffers.Offset, SURFACESOffset: flatbuffers.Offset, ELAPSED_SOffset: flatbuffers.Offset, AGGREGATE_TEMPERATURE_KOffset: flatbuffers.Offset, BALANCE_RESIDUAL_WOffset: flatbuffers.Offset, NODE_SERIESOffset: flatbuffers.Offset, DEPLOYABLE_RADIATOR_AREA_M2: number, PEAK_REJECTION_TEMP_K: number, ACTIVE_DUTY_CYCLE_S: number, COOLDOWN_CYCLE_S: number): flatbuffers.Offset;
    unpack(): THMT;
    unpackTo(_o: THMT): void;
}
export declare class THMT implements flatbuffers.IGeneratedObject {
    NETWORK_ID: string | Uint8Array | null;
    OBJECT_ID: string | Uint8Array | null;
    ENVELOPE_KIND: thmEnvelopeKind;
    RESULT_STATE: thmResultState;
    CENTRAL_BODY_NAIF_ID: number;
    LOAD_NODE_ID: string | Uint8Array | null;
    LOSS_NODE_ID: string | Uint8Array | null;
    SOLAR_IRRADIANCE_W_M2: number;
    PLANET_ALBEDO: number;
    PLANET_IR_W_M2: number;
    EARTH_QUADRATURE_ORDER: number;
    MAX_STEP_S: number;
    NODE_COUNT: number;
    SAMPLE_COUNT: number;
    AGGREGATE_MIN_TEMP_K: number;
    AGGREGATE_MAX_TEMP_K: number;
    MAX_ENERGY_RESIDUAL_W: number;
    ERROR_CODE: string | Uint8Array | null;
    ERROR_MESSAGE: string | Uint8Array | null;
    NODES: (THMNodeSpecT)[];
    LINKS: (THMConductiveLinkT)[];
    SURFACES: (THMSurfaceFaceT)[];
    ELAPSED_S: (number)[];
    AGGREGATE_TEMPERATURE_K: (number)[];
    BALANCE_RESIDUAL_W: (number)[];
    NODE_SERIES: (THMNodeSeriesT)[];
    DEPLOYABLE_RADIATOR_AREA_M2: number;
    PEAK_REJECTION_TEMP_K: number;
    ACTIVE_DUTY_CYCLE_S: number;
    COOLDOWN_CYCLE_S: number;
    constructor(NETWORK_ID?: string | Uint8Array | null, OBJECT_ID?: string | Uint8Array | null, ENVELOPE_KIND?: thmEnvelopeKind, RESULT_STATE?: thmResultState, CENTRAL_BODY_NAIF_ID?: number, LOAD_NODE_ID?: string | Uint8Array | null, LOSS_NODE_ID?: string | Uint8Array | null, SOLAR_IRRADIANCE_W_M2?: number, PLANET_ALBEDO?: number, PLANET_IR_W_M2?: number, EARTH_QUADRATURE_ORDER?: number, MAX_STEP_S?: number, NODE_COUNT?: number, SAMPLE_COUNT?: number, AGGREGATE_MIN_TEMP_K?: number, AGGREGATE_MAX_TEMP_K?: number, MAX_ENERGY_RESIDUAL_W?: number, ERROR_CODE?: string | Uint8Array | null, ERROR_MESSAGE?: string | Uint8Array | null, NODES?: (THMNodeSpecT)[], LINKS?: (THMConductiveLinkT)[], SURFACES?: (THMSurfaceFaceT)[], ELAPSED_S?: (number)[], AGGREGATE_TEMPERATURE_K?: (number)[], BALANCE_RESIDUAL_W?: (number)[], NODE_SERIES?: (THMNodeSeriesT)[], DEPLOYABLE_RADIATOR_AREA_M2?: number, PEAK_REJECTION_TEMP_K?: number, ACTIVE_DUTY_CYCLE_S?: number, COOLDOWN_CYCLE_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=THM.d.ts.map