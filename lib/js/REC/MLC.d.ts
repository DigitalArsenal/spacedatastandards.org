import * as flatbuffers from 'flatbuffers';
import { MLCFigure, MLCFigureT } from './MLCFigure.js';
/**
 * Maneuver Life Cost
 */
export declare class MLC implements flatbuffers.IUnpackableObject<MLCT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MLC;
    static getRootAsMLC(bb: flatbuffers.ByteBuffer, obj?: MLC): MLC;
    static getSizePrefixedRootAsMLC(bb: flatbuffers.ByteBuffer, obj?: MLC): MLC;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * $MPL.ID of the maneuver plan.
     */
    MPL_ID(): string;
    MPL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Entity ID the run used for the spacecraft, and its NORAD catalog number (0: none).
     */
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    NORAD_CAT_ID(): number;
    /**
     * $PLN.ID and PLNTask.ID the figures serve, when they serve a plan. Empty otherwise.
     */
    PLAN_ID(): string | null;
    PLAN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TASK_ID(): string | null;
    TASK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Period the power line covers.
     */
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Request: propellant remaining before the plan, kg.
     */
    PROPELLANT_REMAINING_BEFORE_KG(): number;
    /**
     * Request: design life and what remains of it, s.
     */
    DESIGN_LIFE_S(): number;
    REMAINING_DESIGN_LIFE_S(): number;
    /**
     * Request: station-keeping delta-V rate, m/s per year.
     */
    STATION_KEEPING_DELTA_V_M_S_PER_YEAR(): number;
    /**
     * Request: drag area, m^2, and drag coefficient, for the decay lifetime.
     */
    DRAG_AREA_M2(): number;
    DRAG_COEFFICIENT(): number;
    /**
     * Request: $PPS.ID of the power schedule behind the power line. Empty: no power line.
     */
    PPS_ID(): string | null;
    PPS_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FIGURES(index: number, obj?: MLCFigure): MLCFigure | null;
    figuresLength(): number;
    /**
     * When the figures were computed.
     */
    COMPUTED_AT(): string | null;
    COMPUTED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMLC(builder: flatbuffers.Builder): void;
    static addMplId(builder: flatbuffers.Builder, MPL_IDOffset: flatbuffers.Offset): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addPlanId(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset): void;
    static addTaskId(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addPropellantRemainingBeforeKg(builder: flatbuffers.Builder, PROPELLANT_REMAINING_BEFORE_KG: number): void;
    static addDesignLifeS(builder: flatbuffers.Builder, DESIGN_LIFE_S: number): void;
    static addRemainingDesignLifeS(builder: flatbuffers.Builder, REMAINING_DESIGN_LIFE_S: number): void;
    static addStationKeepingDeltaVMSPerYear(builder: flatbuffers.Builder, STATION_KEEPING_DELTA_V_M_S_PER_YEAR: number): void;
    static addDragAreaM2(builder: flatbuffers.Builder, DRAG_AREA_M2: number): void;
    static addDragCoefficient(builder: flatbuffers.Builder, DRAG_COEFFICIENT: number): void;
    static addPpsId(builder: flatbuffers.Builder, PPS_IDOffset: flatbuffers.Offset): void;
    static addFigures(builder: flatbuffers.Builder, FIGURESOffset: flatbuffers.Offset): void;
    static createFiguresVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFiguresVector(builder: flatbuffers.Builder, numElems: number): void;
    static addComputedAt(builder: flatbuffers.Builder, COMPUTED_ATOffset: flatbuffers.Offset): void;
    static endMLC(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishMLCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedMLCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createMLC(builder: flatbuffers.Builder, MPL_IDOffset: flatbuffers.Offset, OBJECT_IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, PLAN_IDOffset: flatbuffers.Offset, TASK_IDOffset: flatbuffers.Offset, START_TIMEOffset: flatbuffers.Offset, STOP_TIMEOffset: flatbuffers.Offset, PROPELLANT_REMAINING_BEFORE_KG: number, DESIGN_LIFE_S: number, REMAINING_DESIGN_LIFE_S: number, STATION_KEEPING_DELTA_V_M_S_PER_YEAR: number, DRAG_AREA_M2: number, DRAG_COEFFICIENT: number, PPS_IDOffset: flatbuffers.Offset, FIGURESOffset: flatbuffers.Offset, COMPUTED_ATOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MLCT;
    unpackTo(_o: MLCT): void;
}
export declare class MLCT implements flatbuffers.IGeneratedObject {
    MPL_ID: string | Uint8Array | null;
    OBJECT_ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    PLAN_ID: string | Uint8Array | null;
    TASK_ID: string | Uint8Array | null;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    PROPELLANT_REMAINING_BEFORE_KG: number;
    DESIGN_LIFE_S: number;
    REMAINING_DESIGN_LIFE_S: number;
    STATION_KEEPING_DELTA_V_M_S_PER_YEAR: number;
    DRAG_AREA_M2: number;
    DRAG_COEFFICIENT: number;
    PPS_ID: string | Uint8Array | null;
    FIGURES: (MLCFigureT)[];
    COMPUTED_AT: string | Uint8Array | null;
    constructor(MPL_ID?: string | Uint8Array | null, OBJECT_ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, PLAN_ID?: string | Uint8Array | null, TASK_ID?: string | Uint8Array | null, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, PROPELLANT_REMAINING_BEFORE_KG?: number, DESIGN_LIFE_S?: number, REMAINING_DESIGN_LIFE_S?: number, STATION_KEEPING_DELTA_V_M_S_PER_YEAR?: number, DRAG_AREA_M2?: number, DRAG_COEFFICIENT?: number, PPS_ID?: string | Uint8Array | null, FIGURES?: (MLCFigureT)[], COMPUTED_AT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MLC.d.ts.map