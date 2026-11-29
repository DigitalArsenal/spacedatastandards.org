import * as flatbuffers from 'flatbuffers';
/**
 * Return detail: the release solved, or the flight of a release. The release
 * itself is BURNS[0] (PURPOSE = DEORBIT, AXES = RIC); the passes weighed are
 * OPTIONS (NAME the release's offset in seconds, TOTAL_DELTA_V_KM_S the
 * impulse each needs, WITHIN_BUDGET, SELECTED); a flight's atmospheric phase
 * is TRAJECTORY (AXES = EarthFixed) and its entry figures a $REM.
 */
export declare class mplReturnSolution implements flatbuffers.IUnpackableObject<mplReturnSolutionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplReturnSolution;
    static getRootAsmplReturnSolution(bb: flatbuffers.ByteBuffer, obj?: mplReturnSolution): mplReturnSolution;
    static getSizePrefixedRootAsmplReturnSolution(bb: flatbuffers.ByteBuffer, obj?: mplReturnSolution): mplReturnSolution;
    /**
     * Where the plan aimed: the chosen point moved by the corrections, deg.
     */
    AIM_LATITUDE_DEG(): number;
    AIM_LONGITUDE_DEG(): number;
    /**
     * The released body's state just after the impulse, AXES = EarthFixed,
     * 6 values (km, km/s).
     */
    RELEASE_STATE(index: number): number | null;
    releaseStateLength(): number;
    releaseStateArray(): Float64Array | null;
    /**
     * From the release to the hand-over to the atmospheric phase, s.
     */
    HANDOVER_OFFSET_S(): number;
    /**
     * The hand-over state, AXES = EarthFixed, 6 values (km, km/s).
     */
    HANDOVER_STATE(index: number): number | null;
    handoverStateLength(): number;
    handoverStateArray(): Float64Array | null;
    /**
     * From the release to the end of the simulated phase, s.
     */
    END_OFFSET_S(): number;
    /**
     * Where the simulated phase ends, geodetic (WGS 84), deg.
     */
    END_LATITUDE_DEG(): number;
    END_LONGITUDE_DEG(): number;
    /**
     * The end point's great-circle distance from the chosen point (a plan:
     * from its aim), km.
     */
    MISS_KM(): number;
    /**
     * The cross-track distance from the ground track the impulse limit can
     * reach, km.
     */
    CROSS_TRACK_REACH_KM(): number;
    /**
     * The entry guidance flown: "predictor-corrector" or "ballistic".
     */
    GUIDANCE(): string | null;
    GUIDANCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bank reversals the steered flight made.
     */
    BANK_REVERSALS(): number;
    static startmplReturnSolution(builder: flatbuffers.Builder): void;
    static addAimLatitudeDeg(builder: flatbuffers.Builder, AIM_LATITUDE_DEG: number): void;
    static addAimLongitudeDeg(builder: flatbuffers.Builder, AIM_LONGITUDE_DEG: number): void;
    static addReleaseState(builder: flatbuffers.Builder, RELEASE_STATEOffset: flatbuffers.Offset): void;
    static createReleaseStateVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createReleaseStateVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startReleaseStateVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHandoverOffsetS(builder: flatbuffers.Builder, HANDOVER_OFFSET_S: number): void;
    static addHandoverState(builder: flatbuffers.Builder, HANDOVER_STATEOffset: flatbuffers.Offset): void;
    static createHandoverStateVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createHandoverStateVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startHandoverStateVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEndOffsetS(builder: flatbuffers.Builder, END_OFFSET_S: number): void;
    static addEndLatitudeDeg(builder: flatbuffers.Builder, END_LATITUDE_DEG: number): void;
    static addEndLongitudeDeg(builder: flatbuffers.Builder, END_LONGITUDE_DEG: number): void;
    static addMissKm(builder: flatbuffers.Builder, MISS_KM: number): void;
    static addCrossTrackReachKm(builder: flatbuffers.Builder, CROSS_TRACK_REACH_KM: number): void;
    static addGuidance(builder: flatbuffers.Builder, GUIDANCEOffset: flatbuffers.Offset): void;
    static addBankReversals(builder: flatbuffers.Builder, BANK_REVERSALS: number): void;
    static endmplReturnSolution(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplReturnSolution(builder: flatbuffers.Builder, AIM_LATITUDE_DEG: number, AIM_LONGITUDE_DEG: number, RELEASE_STATEOffset: flatbuffers.Offset, HANDOVER_OFFSET_S: number, HANDOVER_STATEOffset: flatbuffers.Offset, END_OFFSET_S: number, END_LATITUDE_DEG: number, END_LONGITUDE_DEG: number, MISS_KM: number, CROSS_TRACK_REACH_KM: number, GUIDANCEOffset: flatbuffers.Offset, BANK_REVERSALS: number): flatbuffers.Offset;
    unpack(): mplReturnSolutionT;
    unpackTo(_o: mplReturnSolutionT): void;
}
export declare class mplReturnSolutionT implements flatbuffers.IGeneratedObject {
    AIM_LATITUDE_DEG: number;
    AIM_LONGITUDE_DEG: number;
    RELEASE_STATE: (number)[];
    HANDOVER_OFFSET_S: number;
    HANDOVER_STATE: (number)[];
    END_OFFSET_S: number;
    END_LATITUDE_DEG: number;
    END_LONGITUDE_DEG: number;
    MISS_KM: number;
    CROSS_TRACK_REACH_KM: number;
    GUIDANCE: string | Uint8Array | null;
    BANK_REVERSALS: number;
    constructor(AIM_LATITUDE_DEG?: number, AIM_LONGITUDE_DEG?: number, RELEASE_STATE?: (number)[], HANDOVER_OFFSET_S?: number, HANDOVER_STATE?: (number)[], END_OFFSET_S?: number, END_LATITUDE_DEG?: number, END_LONGITUDE_DEG?: number, MISS_KM?: number, CROSS_TRACK_REACH_KM?: number, GUIDANCE?: string | Uint8Array | null, BANK_REVERSALS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplReturnSolution.d.ts.map