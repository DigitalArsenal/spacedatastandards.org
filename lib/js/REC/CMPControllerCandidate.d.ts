import * as flatbuffers from 'flatbuffers';
/**
 * One candidate controller stack evaluated in a Controller Bench campaign.
 */
export declare class CMPControllerCandidate implements flatbuffers.IUnpackableObject<CMPControllerCandidateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CMPControllerCandidate;
    static getRootAsCMPControllerCandidate(bb: flatbuffers.ByteBuffer, obj?: CMPControllerCandidate): CMPControllerCandidate;
    static getSizePrefixedRootAsCMPControllerCandidate(bb: flatbuffers.ByteBuffer, obj?: CMPControllerCandidate): CMPControllerCandidate;
    CANDIDATE_ID(): string | null;
    CANDIDATE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MODULE_ID(): string | null;
    MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LAW_NAME(): string | null;
    LAW_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SCORE(): number;
    SETTLING_TIME_S(): number;
    OVERSHOOT_DEG(): number;
    DELTA_V_M_S(): number;
    ENERGY_WH(): number;
    VIOLATIONS(): number;
    PASSED(): boolean;
    GAINS(index: number): number | null;
    gainsLength(): number;
    gainsArray(): Float64Array | null;
    static startCMPControllerCandidate(builder: flatbuffers.Builder): void;
    static addCandidateId(builder: flatbuffers.Builder, CANDIDATE_IDOffset: flatbuffers.Offset): void;
    static addModuleId(builder: flatbuffers.Builder, MODULE_IDOffset: flatbuffers.Offset): void;
    static addLawName(builder: flatbuffers.Builder, LAW_NAMEOffset: flatbuffers.Offset): void;
    static addScore(builder: flatbuffers.Builder, SCORE: number): void;
    static addSettlingTimeS(builder: flatbuffers.Builder, SETTLING_TIME_S: number): void;
    static addOvershootDeg(builder: flatbuffers.Builder, OVERSHOOT_DEG: number): void;
    static addDeltaVMS(builder: flatbuffers.Builder, DELTA_V_M_S: number): void;
    static addEnergyWh(builder: flatbuffers.Builder, ENERGY_WH: number): void;
    static addViolations(builder: flatbuffers.Builder, VIOLATIONS: number): void;
    static addPassed(builder: flatbuffers.Builder, PASSED: boolean): void;
    static addGains(builder: flatbuffers.Builder, GAINSOffset: flatbuffers.Offset): void;
    static createGainsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createGainsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startGainsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCMPControllerCandidate(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCMPControllerCandidate(builder: flatbuffers.Builder, CANDIDATE_IDOffset: flatbuffers.Offset, MODULE_IDOffset: flatbuffers.Offset, LAW_NAMEOffset: flatbuffers.Offset, SCORE: number, SETTLING_TIME_S: number, OVERSHOOT_DEG: number, DELTA_V_M_S: number, ENERGY_WH: number, VIOLATIONS: number, PASSED: boolean, GAINSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CMPControllerCandidateT;
    unpackTo(_o: CMPControllerCandidateT): void;
}
export declare class CMPControllerCandidateT implements flatbuffers.IGeneratedObject {
    CANDIDATE_ID: string | Uint8Array | null;
    MODULE_ID: string | Uint8Array | null;
    LAW_NAME: string | Uint8Array | null;
    SCORE: number;
    SETTLING_TIME_S: number;
    OVERSHOOT_DEG: number;
    DELTA_V_M_S: number;
    ENERGY_WH: number;
    VIOLATIONS: number;
    PASSED: boolean;
    GAINS: (number)[];
    constructor(CANDIDATE_ID?: string | Uint8Array | null, MODULE_ID?: string | Uint8Array | null, LAW_NAME?: string | Uint8Array | null, SCORE?: number, SETTLING_TIME_S?: number, OVERSHOOT_DEG?: number, DELTA_V_M_S?: number, ENERGY_WH?: number, VIOLATIONS?: number, PASSED?: boolean, GAINS?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CMPControllerCandidate.d.ts.map