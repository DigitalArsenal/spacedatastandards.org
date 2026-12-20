import * as flatbuffers from 'flatbuffers';
import { PLNDecisionPoint, PLNDecisionPointT } from './PLNDecisionPoint.js';
import { PLNDegradation, PLNDegradationT } from './PLNDegradation.js';
import { PLNPhase, PLNPhaseT } from './PLNPhase.js';
import { PLNTask, PLNTaskT } from './PLNTask.js';
import { PLNVariant, PLNVariantT } from './PLNVariant.js';
/**
 * Space Plan
 */
export declare class PLN implements flatbuffers.IUnpackableObject<PLNT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLN;
    static getRootAsPLN(bb: flatbuffers.ByteBuffer, obj?: PLN): PLN;
    static getSizePrefixedRootAsPLN(bb: flatbuffers.ByteBuffer, obj?: PLN): PLN;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable across revisions.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True unless the writer states the plan is not an exercise.
     */
    NOTIONAL(): boolean;
    OBJECTIVE(): string | null;
    OBJECTIVE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The period the plan covers.
     */
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The plan's $SCN: ID and exact revision.
     */
    SCENARIO_ID(): string | null;
    SCENARIO_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SCENARIO_CID(): string | null;
    SCENARIO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PHASES(index: number, obj?: PLNPhase): PLNPhase | null;
    phasesLength(): number;
    TASKS(index: number, obj?: PLNTask): PLNTask | null;
    tasksLength(): number;
    VARIANTS(index: number, obj?: PLNVariant): PLNVariant | null;
    variantsLength(): number;
    DEGRADATIONS(index: number, obj?: PLNDegradation): PLNDegradation | null;
    degradationsLength(): number;
    /**
     * Decision points of the plan's own course of action. A variant's are in its DECISION_POINTS.
     */
    DECISION_POINTS(index: number, obj?: PLNDecisionPoint): PLNDecisionPoint | null;
    decisionPointsLength(): number;
    static startPLN(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addObjective(builder: flatbuffers.Builder, OBJECTIVEOffset: flatbuffers.Offset): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addScenarioId(builder: flatbuffers.Builder, SCENARIO_IDOffset: flatbuffers.Offset): void;
    static addScenarioCid(builder: flatbuffers.Builder, SCENARIO_CIDOffset: flatbuffers.Offset): void;
    static addPhases(builder: flatbuffers.Builder, PHASESOffset: flatbuffers.Offset): void;
    static createPhasesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPhasesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTasks(builder: flatbuffers.Builder, TASKSOffset: flatbuffers.Offset): void;
    static createTasksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTasksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVariants(builder: flatbuffers.Builder, VARIANTSOffset: flatbuffers.Offset): void;
    static createVariantsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startVariantsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDegradations(builder: flatbuffers.Builder, DEGRADATIONSOffset: flatbuffers.Offset): void;
    static createDegradationsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDegradationsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDecisionPoints(builder: flatbuffers.Builder, DECISION_POINTSOffset: flatbuffers.Offset): void;
    static createDecisionPointsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDecisionPointsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPLN(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPLNBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPLNBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createPLN(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, NAMEOffset: flatbuffers.Offset, NOTIONAL: boolean, OBJECTIVEOffset: flatbuffers.Offset, START_TIMEOffset: flatbuffers.Offset, STOP_TIMEOffset: flatbuffers.Offset, SCENARIO_IDOffset: flatbuffers.Offset, SCENARIO_CIDOffset: flatbuffers.Offset, PHASESOffset: flatbuffers.Offset, TASKSOffset: flatbuffers.Offset, VARIANTSOffset: flatbuffers.Offset, DEGRADATIONSOffset: flatbuffers.Offset, DECISION_POINTSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PLNT;
    unpackTo(_o: PLNT): void;
}
export declare class PLNT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    NOTIONAL: boolean;
    OBJECTIVE: string | Uint8Array | null;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    SCENARIO_ID: string | Uint8Array | null;
    SCENARIO_CID: string | Uint8Array | null;
    PHASES: (PLNPhaseT)[];
    TASKS: (PLNTaskT)[];
    VARIANTS: (PLNVariantT)[];
    DEGRADATIONS: (PLNDegradationT)[];
    DECISION_POINTS: (PLNDecisionPointT)[];
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, NOTIONAL?: boolean, OBJECTIVE?: string | Uint8Array | null, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, SCENARIO_ID?: string | Uint8Array | null, SCENARIO_CID?: string | Uint8Array | null, PHASES?: (PLNPhaseT)[], TASKS?: (PLNTaskT)[], VARIANTS?: (PLNVariantT)[], DEGRADATIONS?: (PLNDegradationT)[], DECISION_POINTS?: (PLNDecisionPointT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLN.d.ts.map