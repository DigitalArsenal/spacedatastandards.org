import * as flatbuffers from 'flatbuffers';
import { MVWBurnNode, MVWBurnNodeT } from './MVWBurnNode.js';
/**
 * One recovery or guidance trade candidate verified through a propagator port.
 */
export declare class MVWTradeCandidate implements flatbuffers.IUnpackableObject<MVWTradeCandidateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MVWTradeCandidate;
    static getRootAsMVWTradeCandidate(bb: flatbuffers.ByteBuffer, obj?: MVWTradeCandidate): MVWTradeCandidate;
    static getSizePrefixedRootAsMVWTradeCandidate(bb: flatbuffers.ByteBuffer, obj?: MVWTradeCandidate): MVWTradeCandidate;
    CANDIDATE_ID(): string | null;
    CANDIDATE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    GOAL(): string | null;
    GOAL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TOTAL_DELTA_V_M_S(): number;
    RECOVERY_TIME_S(): number;
    PROPELLANT_KG(): number;
    SLOT_ERROR_RAD(): number;
    SMA_ERROR_M(): number;
    ECC_ERROR(): number;
    FEASIBLE(): boolean;
    REPROPAGATED(): boolean;
    BURNS(index: number, obj?: MVWBurnNode): MVWBurnNode | null;
    burnsLength(): number;
    static startMVWTradeCandidate(builder: flatbuffers.Builder): void;
    static addCandidateId(builder: flatbuffers.Builder, CANDIDATE_IDOffset: flatbuffers.Offset): void;
    static addGoal(builder: flatbuffers.Builder, GOALOffset: flatbuffers.Offset): void;
    static addTotalDeltaVMS(builder: flatbuffers.Builder, TOTAL_DELTA_V_M_S: number): void;
    static addRecoveryTimeS(builder: flatbuffers.Builder, RECOVERY_TIME_S: number): void;
    static addPropellantKg(builder: flatbuffers.Builder, PROPELLANT_KG: number): void;
    static addSlotErrorRad(builder: flatbuffers.Builder, SLOT_ERROR_RAD: number): void;
    static addSmaErrorM(builder: flatbuffers.Builder, SMA_ERROR_M: number): void;
    static addEccError(builder: flatbuffers.Builder, ECC_ERROR: number): void;
    static addFeasible(builder: flatbuffers.Builder, FEASIBLE: boolean): void;
    static addRepropagated(builder: flatbuffers.Builder, REPROPAGATED: boolean): void;
    static addBurns(builder: flatbuffers.Builder, BURNSOffset: flatbuffers.Offset): void;
    static createBurnsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBurnsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endMVWTradeCandidate(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMVWTradeCandidate(builder: flatbuffers.Builder, CANDIDATE_IDOffset: flatbuffers.Offset, GOALOffset: flatbuffers.Offset, TOTAL_DELTA_V_M_S: number, RECOVERY_TIME_S: number, PROPELLANT_KG: number, SLOT_ERROR_RAD: number, SMA_ERROR_M: number, ECC_ERROR: number, FEASIBLE: boolean, REPROPAGATED: boolean, BURNSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MVWTradeCandidateT;
    unpackTo(_o: MVWTradeCandidateT): void;
}
export declare class MVWTradeCandidateT implements flatbuffers.IGeneratedObject {
    CANDIDATE_ID: string | Uint8Array | null;
    GOAL: string | Uint8Array | null;
    TOTAL_DELTA_V_M_S: number;
    RECOVERY_TIME_S: number;
    PROPELLANT_KG: number;
    SLOT_ERROR_RAD: number;
    SMA_ERROR_M: number;
    ECC_ERROR: number;
    FEASIBLE: boolean;
    REPROPAGATED: boolean;
    BURNS: (MVWBurnNodeT)[];
    constructor(CANDIDATE_ID?: string | Uint8Array | null, GOAL?: string | Uint8Array | null, TOTAL_DELTA_V_M_S?: number, RECOVERY_TIME_S?: number, PROPELLANT_KG?: number, SLOT_ERROR_RAD?: number, SMA_ERROR_M?: number, ECC_ERROR?: number, FEASIBLE?: boolean, REPROPAGATED?: boolean, BURNS?: (MVWBurnNodeT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MVWTradeCandidate.d.ts.map