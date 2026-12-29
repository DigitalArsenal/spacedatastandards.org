import * as flatbuffers from 'flatbuffers';
/**
 * Live ocean splashdown buoyancy and uprighting state.
 */
export declare class PVSBuoyancyState implements flatbuffers.IUnpackableObject<PVSBuoyancyStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSBuoyancyState;
    static getRootAsPVSBuoyancyState(bb: flatbuffers.ByteBuffer, obj?: PVSBuoyancyState): PVSBuoyancyState;
    static getSizePrefixedRootAsPVSBuoyancyState(bb: flatbuffers.ByteBuffer, obj?: PVSBuoyancyState): PVSBuoyancyState;
    SUBMERGED_VOLUME_M3(): number;
    DRAFT_M(): number;
    BUOYANCY_FORCE_N(): number;
    UPRIGHTING_BAGS_INFLATION(): number;
    STABLE_UPRIGHT(): boolean;
    static startPVSBuoyancyState(builder: flatbuffers.Builder): void;
    static addSubmergedVolumeM3(builder: flatbuffers.Builder, SUBMERGED_VOLUME_M3: number): void;
    static addDraftM(builder: flatbuffers.Builder, DRAFT_M: number): void;
    static addBuoyancyForceN(builder: flatbuffers.Builder, BUOYANCY_FORCE_N: number): void;
    static addUprightingBagsInflation(builder: flatbuffers.Builder, UPRIGHTING_BAGS_INFLATION: number): void;
    static addStableUpright(builder: flatbuffers.Builder, STABLE_UPRIGHT: boolean): void;
    static endPVSBuoyancyState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVSBuoyancyState(builder: flatbuffers.Builder, SUBMERGED_VOLUME_M3: number, DRAFT_M: number, BUOYANCY_FORCE_N: number, UPRIGHTING_BAGS_INFLATION: number, STABLE_UPRIGHT: boolean): flatbuffers.Offset;
    unpack(): PVSBuoyancyStateT;
    unpackTo(_o: PVSBuoyancyStateT): void;
}
export declare class PVSBuoyancyStateT implements flatbuffers.IGeneratedObject {
    SUBMERGED_VOLUME_M3: number;
    DRAFT_M: number;
    BUOYANCY_FORCE_N: number;
    UPRIGHTING_BAGS_INFLATION: number;
    STABLE_UPRIGHT: boolean;
    constructor(SUBMERGED_VOLUME_M3?: number, DRAFT_M?: number, BUOYANCY_FORCE_N?: number, UPRIGHTING_BAGS_INFLATION?: number, STABLE_UPRIGHT?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSBuoyancyState.d.ts.map