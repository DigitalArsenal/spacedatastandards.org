import * as flatbuffers from 'flatbuffers';
import { PVSQuaternion, PVSQuaternionT } from './PVSQuaternion.js';
import { PVSSoil, PVSSoilT } from './PVSSoil.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsGroundKind } from './pvsGroundKind.js';
/**
 * Heights of the ground on a regular grid around the vehicle.
 *
 * Sample (column i, row j) is HEIGHTS_M[j * COLUMNS + i], and lies at
 * X = i * SPACING_X_M, Y = j * SPACING_Y_M, Z = its height in patch axes. The
 * ground between samples is two flat triangles for each cell, split from (i, j)
 * to (i + 1, j + 1). For a patch laid level, +X is east, +Y north and +Z up.
 * A new patch replaces the last one as a whole.
 */
export declare class PVSGround implements flatbuffers.IUnpackableObject<PVSGroundT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSGround;
    static getRootAsPVSGround(bb: flatbuffers.ByteBuffer, obj?: PVSGround): PVSGround;
    static getSizePrefixedRootAsPVSGround(bb: flatbuffers.ByteBuffer, obj?: PVSGround): PVSGround;
    /**
     * The caller's number for this patch, above 0. PVSOutput repeats the one in
     * use.
     */
    PATCH_ID(): number;
    /**
     * The body whose fixed axes the patch is laid in; 0 is the center.
     */
    BODY_NAIF_ID(): number;
    /**
     * Patch axes' origin, sample (0, 0) at height 0, in fixed axes, m.
     */
    ORIGIN_FIXED_M(obj?: PVSVector): PVSVector | null;
    PATCH_TO_FIXED(obj?: PVSQuaternion): PVSQuaternion | null;
    SPACING_X_M(): number;
    SPACING_Y_M(): number;
    COLUMNS(): number;
    ROWS(): number;
    /**
     * COLUMNS * ROWS heights along patch +Z, m. NaN: not known there, and a
     * cell with such a corner is no ground.
     */
    HEIGHTS_M(index: number): number | null;
    heightsMLength(): number;
    heightsMArray(): Float32Array | null;
    KIND(): pvsGroundKind;
    SOIL(obj?: PVSSoil): PVSSoil | null;
    static startPVSGround(builder: flatbuffers.Builder): void;
    static addPatchId(builder: flatbuffers.Builder, PATCH_ID: number): void;
    static addBodyNaifId(builder: flatbuffers.Builder, BODY_NAIF_ID: number): void;
    static addOriginFixedM(builder: flatbuffers.Builder, ORIGIN_FIXED_MOffset: flatbuffers.Offset): void;
    static addPatchToFixed(builder: flatbuffers.Builder, PATCH_TO_FIXEDOffset: flatbuffers.Offset): void;
    static addSpacingXM(builder: flatbuffers.Builder, SPACING_X_M: number): void;
    static addSpacingYM(builder: flatbuffers.Builder, SPACING_Y_M: number): void;
    static addColumns(builder: flatbuffers.Builder, COLUMNS: number): void;
    static addRows(builder: flatbuffers.Builder, ROWS: number): void;
    static addHeightsM(builder: flatbuffers.Builder, HEIGHTS_MOffset: flatbuffers.Offset): void;
    static createHeightsMVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createHeightsMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startHeightsMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addKind(builder: flatbuffers.Builder, KIND: pvsGroundKind): void;
    static addSoil(builder: flatbuffers.Builder, SOILOffset: flatbuffers.Offset): void;
    static endPVSGround(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSGroundT;
    unpackTo(_o: PVSGroundT): void;
}
export declare class PVSGroundT implements flatbuffers.IGeneratedObject {
    PATCH_ID: number;
    BODY_NAIF_ID: number;
    ORIGIN_FIXED_M: PVSVectorT | null;
    PATCH_TO_FIXED: PVSQuaternionT | null;
    SPACING_X_M: number;
    SPACING_Y_M: number;
    COLUMNS: number;
    ROWS: number;
    HEIGHTS_M: (number)[];
    KIND: pvsGroundKind;
    SOIL: PVSSoilT | null;
    constructor(PATCH_ID?: number, BODY_NAIF_ID?: number, ORIGIN_FIXED_M?: PVSVectorT | null, PATCH_TO_FIXED?: PVSQuaternionT | null, SPACING_X_M?: number, SPACING_Y_M?: number, COLUMNS?: number, ROWS?: number, HEIGHTS_M?: (number)[], KIND?: pvsGroundKind, SOIL?: PVSSoilT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSGround.d.ts.map