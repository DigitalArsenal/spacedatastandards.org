import * as flatbuffers from 'flatbuffers';
import { sitDryDockKind } from './sitDryDockKind.js';
/**
 * Size of one dry dock. NaN means not stated.
 */
export declare class SITDryDockSpec implements flatbuffers.IUnpackableObject<SITDryDockSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SITDryDockSpec;
    static getRootAsSITDryDockSpec(bb: flatbuffers.ByteBuffer, obj?: SITDryDockSpec): SITDryDockSpec;
    static getSizePrefixedRootAsSITDryDockSpec(bb: flatbuffers.ByteBuffer, obj?: SITDryDockSpec): SITDryDockSpec;
    /**
     * How the dock lifts or dries the ship
     */
    DOCK_KIND(): sitDryDockKind;
    /**
     * Usable length of the basin or platform, m
     */
    BASIN_LENGTH_M(): number;
    /**
     * Usable width of the basin or platform, m
     */
    BASIN_BEAM_M(): number;
    /**
     * Depth of water over the sill or blocks, the deepest draft the dock takes, m
     */
    BASIN_DRAFT_M(): number;
    /**
     * Largest single lift of the dock's cranes, metric tonnes
     */
    CRANE_CAPACITY_TONNES(): number;
    static startSITDryDockSpec(builder: flatbuffers.Builder): void;
    static addDockKind(builder: flatbuffers.Builder, DOCK_KIND: sitDryDockKind): void;
    static addBasinLengthM(builder: flatbuffers.Builder, BASIN_LENGTH_M: number): void;
    static addBasinBeamM(builder: flatbuffers.Builder, BASIN_BEAM_M: number): void;
    static addBasinDraftM(builder: flatbuffers.Builder, BASIN_DRAFT_M: number): void;
    static addCraneCapacityTonnes(builder: flatbuffers.Builder, CRANE_CAPACITY_TONNES: number): void;
    static endSITDryDockSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSITDryDockSpec(builder: flatbuffers.Builder, DOCK_KIND: sitDryDockKind, BASIN_LENGTH_M: number, BASIN_BEAM_M: number, BASIN_DRAFT_M: number, CRANE_CAPACITY_TONNES: number): flatbuffers.Offset;
    unpack(): SITDryDockSpecT;
    unpackTo(_o: SITDryDockSpecT): void;
}
export declare class SITDryDockSpecT implements flatbuffers.IGeneratedObject {
    DOCK_KIND: sitDryDockKind;
    BASIN_LENGTH_M: number;
    BASIN_BEAM_M: number;
    BASIN_DRAFT_M: number;
    CRANE_CAPACITY_TONNES: number;
    constructor(DOCK_KIND?: sitDryDockKind, BASIN_LENGTH_M?: number, BASIN_BEAM_M?: number, BASIN_DRAFT_M?: number, CRANE_CAPACITY_TONNES?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SITDryDockSpec.d.ts.map