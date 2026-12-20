import * as flatbuffers from 'flatbuffers';
import { GJNGeometry, GJNGeometryT } from './GJNGeometry.js';
import { plnMeasureKind } from './plnMeasureKind.js';
import { plnSide } from './plnSide.js';
/**
 * One space task with its measure of performance (MOP) and measure of effectiveness (MOE).
 */
export declare class PLNTask implements flatbuffers.IUnpackableObject<PLNTaskT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLNTask;
    static getRootAsPLNTask(bb: flatbuffers.ByteBuffer, obj?: PLNTask): PLNTask;
    static getSizePrefixedRootAsPLNTask(bb: flatbuffers.ByteBuffer, obj?: PLNTask): PLNTask;
    /**
     * Unique within the plan; $MSR.TASK_ID refers to it.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * The objective the task supports.
     */
    OBJECTIVE(): string | null;
    OBJECTIVE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The task as the plan states it, such as "Provide uninterrupted military satellite
     * communications".
     */
    TASK_TEXT(): string | null;
    TASK_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The set the measure is taken over: these catalog objects and the members of these $EGP groups.
     * A group ID resolves in the scenario of the case measured (the plan's or the variant's), so one
     * task can measure each variant's own satellites.
     */
    NORAD_CAT_IDS(index: number): number | null;
    noradCatIdsLength(): number;
    noradCatIdsArray(): Uint32Array | null;
    GROUP_IDS(index: number): string;
    GROUP_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    groupIdsLength(): number;
    /**
     * Where the measure is taken.
     */
    AREA(obj?: GJNGeometry): GJNGeometry | null;
    /**
     * The measure of performance as the planner words it.
     */
    MOP_TEXT(): string | null;
    MOP_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MOP_KIND(): plnMeasureKind;
    /**
     * Length of each block the measure is computed over, in seconds (86400 for each 24 hours).
     * Blocks are laid end to end from the plan's START_TIME.
     */
    MOP_BLOCK_S(): number;
    /**
     * At least this many members of the set. -1: not stated.
     */
    MOP_MIN_COUNT(): number;
    /**
     * Elevation mask, in degrees.
     */
    MOP_MASK_DEG(): number;
    /**
     * Required value of the measure in every block, in the units MOP_KIND states.
     */
    MOP_REQUIRED(): number;
    /**
     * The measure of effectiveness as the planner words it.
     */
    MOE_TEXT(): string | null;
    MOE_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Thresholds of PERCENT_USABLE_ACCESS_TIME and PERCENT_PATH_AVAILABILITY. NaN: not stated, not
     * applied. Never zero for unknown; MOP_REQUIRED stays the required value of the measure itself.
     * Largest cloud fraction, 0 to 1, over the footprint for an access to be usable.
     */
    MOP_MAX_CLOUD_FRACTION(): number;
    /**
     * Smallest link margin, in dB, for the path to close.
     */
    MOP_MIN_LINK_MARGIN_DB(): number;
    /**
     * Smallest sun elevation at AREA, in degrees, for an optical access to be usable.
     */
    MOP_MIN_SUN_ELEVATION_DEG(): number;
    /**
     * Largest off-nadir angle, in degrees, for an optical access to be usable.
     */
    MOP_MAX_OFF_NADIR_DEG(): number;
    /**
     * Threshold of PERCENT_TIME_DOP_UNDER_LIMIT: the largest position dilution of precision (a ratio,
     * no unit) for the fix to count. NaN: not stated, not applied.
     */
    MOP_MAX_PDOP(): number;
    /**
     * Whose satellites the set is. Only the set of a task with no side stated (the plan's own) is
     * tasked, so a $TLN lists no other; a reader states the measure of a FRIENDLY, ADVERSARY or
     * NEUTRAL set apart from the plan's own capability, never as it.
     */
    SET_SIDE(): plnSide;
    /**
     * Gaps of the measure at least this long, in seconds, are counted in its $MSR rows'
     * GAP_COUNT_OVER_THRESHOLD. NaN: not stated, not counted.
     */
    MOP_GAP_THRESHOLD_S(): number;
    static startPLNTask(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addObjective(builder: flatbuffers.Builder, OBJECTIVEOffset: flatbuffers.Offset): void;
    static addTaskText(builder: flatbuffers.Builder, TASK_TEXTOffset: flatbuffers.Offset): void;
    static addNoradCatIds(builder: flatbuffers.Builder, NORAD_CAT_IDSOffset: flatbuffers.Offset): void;
    static createNoradCatIdsVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createNoradCatIdsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startNoradCatIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGroupIds(builder: flatbuffers.Builder, GROUP_IDSOffset: flatbuffers.Offset): void;
    static createGroupIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startGroupIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addArea(builder: flatbuffers.Builder, AREAOffset: flatbuffers.Offset): void;
    static addMopText(builder: flatbuffers.Builder, MOP_TEXTOffset: flatbuffers.Offset): void;
    static addMopKind(builder: flatbuffers.Builder, MOP_KIND: plnMeasureKind): void;
    static addMopBlockS(builder: flatbuffers.Builder, MOP_BLOCK_S: number): void;
    static addMopMinCount(builder: flatbuffers.Builder, MOP_MIN_COUNT: number): void;
    static addMopMaskDeg(builder: flatbuffers.Builder, MOP_MASK_DEG: number): void;
    static addMopRequired(builder: flatbuffers.Builder, MOP_REQUIRED: number): void;
    static addMoeText(builder: flatbuffers.Builder, MOE_TEXTOffset: flatbuffers.Offset): void;
    static addMopMaxCloudFraction(builder: flatbuffers.Builder, MOP_MAX_CLOUD_FRACTION: number): void;
    static addMopMinLinkMarginDb(builder: flatbuffers.Builder, MOP_MIN_LINK_MARGIN_DB: number): void;
    static addMopMinSunElevationDeg(builder: flatbuffers.Builder, MOP_MIN_SUN_ELEVATION_DEG: number): void;
    static addMopMaxOffNadirDeg(builder: flatbuffers.Builder, MOP_MAX_OFF_NADIR_DEG: number): void;
    static addMopMaxPdop(builder: flatbuffers.Builder, MOP_MAX_PDOP: number): void;
    static addSetSide(builder: flatbuffers.Builder, SET_SIDE: plnSide): void;
    static addMopGapThresholdS(builder: flatbuffers.Builder, MOP_GAP_THRESHOLD_S: number): void;
    static endPLNTask(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PLNTaskT;
    unpackTo(_o: PLNTaskT): void;
}
export declare class PLNTaskT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    OBJECTIVE: string | Uint8Array | null;
    TASK_TEXT: string | Uint8Array | null;
    NORAD_CAT_IDS: (number)[];
    GROUP_IDS: (string)[];
    AREA: GJNGeometryT | null;
    MOP_TEXT: string | Uint8Array | null;
    MOP_KIND: plnMeasureKind;
    MOP_BLOCK_S: number;
    MOP_MIN_COUNT: number;
    MOP_MASK_DEG: number;
    MOP_REQUIRED: number;
    MOE_TEXT: string | Uint8Array | null;
    MOP_MAX_CLOUD_FRACTION: number;
    MOP_MIN_LINK_MARGIN_DB: number;
    MOP_MIN_SUN_ELEVATION_DEG: number;
    MOP_MAX_OFF_NADIR_DEG: number;
    MOP_MAX_PDOP: number;
    SET_SIDE: plnSide;
    MOP_GAP_THRESHOLD_S: number;
    constructor(ID?: string | Uint8Array | null, OBJECTIVE?: string | Uint8Array | null, TASK_TEXT?: string | Uint8Array | null, NORAD_CAT_IDS?: (number)[], GROUP_IDS?: (string)[], AREA?: GJNGeometryT | null, MOP_TEXT?: string | Uint8Array | null, MOP_KIND?: plnMeasureKind, MOP_BLOCK_S?: number, MOP_MIN_COUNT?: number, MOP_MASK_DEG?: number, MOP_REQUIRED?: number, MOE_TEXT?: string | Uint8Array | null, MOP_MAX_CLOUD_FRACTION?: number, MOP_MIN_LINK_MARGIN_DB?: number, MOP_MIN_SUN_ELEVATION_DEG?: number, MOP_MAX_OFF_NADIR_DEG?: number, MOP_MAX_PDOP?: number, SET_SIDE?: plnSide, MOP_GAP_THRESHOLD_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLNTask.d.ts.map