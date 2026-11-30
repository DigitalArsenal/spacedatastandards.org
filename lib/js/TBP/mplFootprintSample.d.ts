import * as flatbuffers from 'flatbuffers';
/**
 * One flight of a footprint: its draws and where it ended.
 */
export declare class mplFootprintSample implements flatbuffers.IUnpackableObject<mplFootprintSampleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplFootprintSample;
    static getRootAsmplFootprintSample(bb: flatbuffers.ByteBuffer, obj?: mplFootprintSample): mplFootprintSample;
    static getSizePrefixedRootAsmplFootprintSample(bb: flatbuffers.ByteBuffer, obj?: mplFootprintSample): mplFootprintSample;
    /**
     * The flight's index, 0 first: its draws depend only on SEED and it.
     */
    INDEX(): number;
    /**
     * True when it came down to END_ALTITUDE_KM; otherwise ERROR_CODE says
     * why not ("skip-out", "no-end").
     */
    LANDED(): boolean;
    ERROR_CODE(): string | null;
    ERROR_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where it ended, geodetic (WGS 84), deg, and when, s from the plan's
     * start.
     */
    END_LATITUDE_DEG(): number;
    END_LONGITUDE_DEG(): number;
    END_OFFSET_S(): number;
    /**
     * Its end less the chosen point: the great-circle distance, and along
     * and across the great circle from the nominal flight's hand-over point
     * through the chosen point (positive: beyond the point, right of it), km.
     */
    MISS_KM(): number;
    DOWNRANGE_MISS_KM(): number;
    CROSSRANGE_MISS_KM(): number;
    /**
     * The draws: the burn's error (RIC at the burn's middle, m/s); the state's
     * error (RIC, m and m/s, 6 values); the density scale; the F10.7 and Ap
     * factors; the ballistic coefficient's and the L/D's factors; the bank's
     * bias, deg. The altitude profiles of the density and wind errors are
     * drawn from the same streams and not listed.
     */
    BURN_ERROR_RIC_M_S(index: number): number | null;
    burnErrorRicMSLength(): number;
    burnErrorRicMSArray(): Float64Array | null;
    STATE_ERROR_RIC(index: number): number | null;
    stateErrorRicLength(): number;
    stateErrorRicArray(): Float64Array | null;
    DENSITY_SCALE(): number;
    F107_SCALE(): number;
    AP_SCALE(): number;
    BALLISTIC_COEFFICIENT_SCALE(): number;
    LIFT_TO_DRAG_SCALE(): number;
    BANK_ERROR_DEG(): number;
    static startmplFootprintSample(builder: flatbuffers.Builder): void;
    static addIndex(builder: flatbuffers.Builder, INDEX: number): void;
    static addLanded(builder: flatbuffers.Builder, LANDED: boolean): void;
    static addErrorCode(builder: flatbuffers.Builder, ERROR_CODEOffset: flatbuffers.Offset): void;
    static addEndLatitudeDeg(builder: flatbuffers.Builder, END_LATITUDE_DEG: number): void;
    static addEndLongitudeDeg(builder: flatbuffers.Builder, END_LONGITUDE_DEG: number): void;
    static addEndOffsetS(builder: flatbuffers.Builder, END_OFFSET_S: number): void;
    static addMissKm(builder: flatbuffers.Builder, MISS_KM: number): void;
    static addDownrangeMissKm(builder: flatbuffers.Builder, DOWNRANGE_MISS_KM: number): void;
    static addCrossrangeMissKm(builder: flatbuffers.Builder, CROSSRANGE_MISS_KM: number): void;
    static addBurnErrorRicMS(builder: flatbuffers.Builder, BURN_ERROR_RIC_M_SOffset: flatbuffers.Offset): void;
    static createBurnErrorRicMSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createBurnErrorRicMSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startBurnErrorRicMSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStateErrorRic(builder: flatbuffers.Builder, STATE_ERROR_RICOffset: flatbuffers.Offset): void;
    static createStateErrorRicVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createStateErrorRicVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startStateErrorRicVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDensityScale(builder: flatbuffers.Builder, DENSITY_SCALE: number): void;
    static addF107Scale(builder: flatbuffers.Builder, F107_SCALE: number): void;
    static addApScale(builder: flatbuffers.Builder, AP_SCALE: number): void;
    static addBallisticCoefficientScale(builder: flatbuffers.Builder, BALLISTIC_COEFFICIENT_SCALE: number): void;
    static addLiftToDragScale(builder: flatbuffers.Builder, LIFT_TO_DRAG_SCALE: number): void;
    static addBankErrorDeg(builder: flatbuffers.Builder, BANK_ERROR_DEG: number): void;
    static endmplFootprintSample(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplFootprintSample(builder: flatbuffers.Builder, INDEX: number, LANDED: boolean, ERROR_CODEOffset: flatbuffers.Offset, END_LATITUDE_DEG: number, END_LONGITUDE_DEG: number, END_OFFSET_S: number, MISS_KM: number, DOWNRANGE_MISS_KM: number, CROSSRANGE_MISS_KM: number, BURN_ERROR_RIC_M_SOffset: flatbuffers.Offset, STATE_ERROR_RICOffset: flatbuffers.Offset, DENSITY_SCALE: number, F107_SCALE: number, AP_SCALE: number, BALLISTIC_COEFFICIENT_SCALE: number, LIFT_TO_DRAG_SCALE: number, BANK_ERROR_DEG: number): flatbuffers.Offset;
    unpack(): mplFootprintSampleT;
    unpackTo(_o: mplFootprintSampleT): void;
}
export declare class mplFootprintSampleT implements flatbuffers.IGeneratedObject {
    INDEX: number;
    LANDED: boolean;
    ERROR_CODE: string | Uint8Array | null;
    END_LATITUDE_DEG: number;
    END_LONGITUDE_DEG: number;
    END_OFFSET_S: number;
    MISS_KM: number;
    DOWNRANGE_MISS_KM: number;
    CROSSRANGE_MISS_KM: number;
    BURN_ERROR_RIC_M_S: (number)[];
    STATE_ERROR_RIC: (number)[];
    DENSITY_SCALE: number;
    F107_SCALE: number;
    AP_SCALE: number;
    BALLISTIC_COEFFICIENT_SCALE: number;
    LIFT_TO_DRAG_SCALE: number;
    BANK_ERROR_DEG: number;
    constructor(INDEX?: number, LANDED?: boolean, ERROR_CODE?: string | Uint8Array | null, END_LATITUDE_DEG?: number, END_LONGITUDE_DEG?: number, END_OFFSET_S?: number, MISS_KM?: number, DOWNRANGE_MISS_KM?: number, CROSSRANGE_MISS_KM?: number, BURN_ERROR_RIC_M_S?: (number)[], STATE_ERROR_RIC?: (number)[], DENSITY_SCALE?: number, F107_SCALE?: number, AP_SCALE?: number, BALLISTIC_COEFFICIENT_SCALE?: number, LIFT_TO_DRAG_SCALE?: number, BANK_ERROR_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplFootprintSample.d.ts.map