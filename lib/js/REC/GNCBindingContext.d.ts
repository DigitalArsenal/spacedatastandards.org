import * as flatbuffers from 'flatbuffers';
import { GNCBinding, GNCBindingT } from './GNCBinding.js';
import { GNCBindingLoad, GNCBindingLoadT } from './GNCBindingLoad.js';
import { GNCBindingLog, GNCBindingLogT } from './GNCBindingLog.js';
import { GNCBindingPlot, GNCBindingPlotT } from './GNCBindingPlot.js';
import { gncBindingPhase } from './gncBindingPhase.js';
/**
 * Bindings belong to GNC.OBJECT_ID. Private function memory is scoped to
 * (RUN_ID, OBJECT_ID, BINDING_ID) and resets for each run. Live interpreter
 * objects do not cross this boundary. Named scalar, vector and matrix histories
 * are $PCE samples shared by the bindings of this spacecraft in this run.
 */
export declare class GNCBindingContext implements flatbuffers.IUnpackableObject<GNCBindingContextT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCBindingContext;
    static getRootAsGNCBindingContext(bb: flatbuffers.ByteBuffer, obj?: GNCBindingContext): GNCBindingContext;
    static getSizePrefixedRootAsGNCBindingContext(bb: flatbuffers.ByteBuffer, obj?: GNCBindingContext): GNCBindingContext;
    /**
     * Required on execution records. A saved CONFIG may omit run identity.
     */
    RUN_ID(): string | null;
    RUN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PHASE(): gncBindingPhase;
    /**
     * Configured integration interval in seconds, positive even for a
     * zero-duration invocation at the initial or final state.
     */
    STEP_S(): number;
    /**
     * Configured total simulation duration in seconds.
     */
    DURATION_S(): number;
    /**
     * Number of accepted integration steps since the initial state.
     */
    STEP_INDEX(): bigint;
    /**
     * Ordered assignments. Disabled entries retain their settings.
     */
    BINDINGS(index: number, obj?: GNCBinding): GNCBinding | null;
    bindingsLength(): number;
    LOADS(index: number, obj?: GNCBindingLoad): GNCBindingLoad | null;
    loadsLength(): number;
    /**
     * Output events in emission order for this invocation. Only accepted
     * states produce records, log entries or figures.
     */
    LOG_ENTRIES(index: number, obj?: GNCBindingLog): GNCBindingLog | null;
    logEntriesLength(): number;
    PLOTS(index: number, obj?: GNCBindingPlot): GNCBindingPlot | null;
    plotsLength(): number;
    static startGNCBindingContext(builder: flatbuffers.Builder): void;
    static addRunId(builder: flatbuffers.Builder, RUN_IDOffset: flatbuffers.Offset): void;
    static addPhase(builder: flatbuffers.Builder, PHASE: gncBindingPhase): void;
    static addStepS(builder: flatbuffers.Builder, STEP_S: number): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static addStepIndex(builder: flatbuffers.Builder, STEP_INDEX: bigint): void;
    static addBindings(builder: flatbuffers.Builder, BINDINGSOffset: flatbuffers.Offset): void;
    static createBindingsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBindingsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLoads(builder: flatbuffers.Builder, LOADSOffset: flatbuffers.Offset): void;
    static createLoadsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLoadsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLogEntries(builder: flatbuffers.Builder, LOG_ENTRIESOffset: flatbuffers.Offset): void;
    static createLogEntriesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLogEntriesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPlots(builder: flatbuffers.Builder, PLOTSOffset: flatbuffers.Offset): void;
    static createPlotsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPlotsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endGNCBindingContext(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCBindingContext(builder: flatbuffers.Builder, RUN_IDOffset: flatbuffers.Offset, PHASE: gncBindingPhase, STEP_S: number, DURATION_S: number, STEP_INDEX: bigint, BINDINGSOffset: flatbuffers.Offset, LOADSOffset: flatbuffers.Offset, LOG_ENTRIESOffset: flatbuffers.Offset, PLOTSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GNCBindingContextT;
    unpackTo(_o: GNCBindingContextT): void;
}
export declare class GNCBindingContextT implements flatbuffers.IGeneratedObject {
    RUN_ID: string | Uint8Array | null;
    PHASE: gncBindingPhase;
    STEP_S: number;
    DURATION_S: number;
    STEP_INDEX: bigint;
    BINDINGS: (GNCBindingT)[];
    LOADS: (GNCBindingLoadT)[];
    LOG_ENTRIES: (GNCBindingLogT)[];
    PLOTS: (GNCBindingPlotT)[];
    constructor(RUN_ID?: string | Uint8Array | null, PHASE?: gncBindingPhase, STEP_S?: number, DURATION_S?: number, STEP_INDEX?: bigint, BINDINGS?: (GNCBindingT)[], LOADS?: (GNCBindingLoadT)[], LOG_ENTRIES?: (GNCBindingLogT)[], PLOTS?: (GNCBindingPlotT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCBindingContext.d.ts.map