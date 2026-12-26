import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { vwkKind } from './vwkKind.js';
/**
 * One straight piece of the trace. A curved path is several segments.
 */
export declare class VWKSegment implements flatbuffers.IUnpackableObject<VWKSegmentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VWKSegment;
    static getRootAsVWKSegment(bb: flatbuffers.ByteBuffer, obj?: VWKSegment): VWKSegment;
    static getSizePrefixedRootAsVWKSegment(bb: flatbuffers.ByteBuffer, obj?: VWKSegment): VWKSegment;
    KIND(): vwkKind;
    /**
     * When the vehicle was at the start and at the end of the segment, TAI seconds
     * after 2000-01-01T12:00:00 TAI. The end is not before the start.
     */
    START_EPOCH_TAI_S(): number;
    END_EPOCH_TAI_S(): number;
    /**
     * The vehicle's body origin at those times, in the center's fixed axes, m, as
     * PVSOutput.POSITION_FIXED_M.
     */
    START_POSITION_FIXED_M(obj?: PVSVector): PVSVector | null;
    END_POSITION_FIXED_M(obj?: PVSVector): PVSVector | null;
    /**
     * Axis of the disturbance along fixed axes, of length 1. Absent: from the start
     * to the end.
     */
    DIRECTION_FIXED(obj?: PVSVector): PVSVector | null;
    /**
     * Height of those two positions above the ground or the water below them, m.
     */
    START_ALTITUDE_AGL_M(): number;
    END_ALTITUDE_AGL_M(): number;
    /**
     * Mean speed of the vehicle over the segment, relative to the turning center,
     * m/s, never negative.
     */
    SPEED_M_S(): number;
    /**
     * Radius of the tunnel or of one vortex at age 0, m; for a wake on water, half
     * its width.
     */
    RADIUS_M(): number;
    /**
     * Kinetic energy the vehicle gave to the air or the water over the segment, J.
     */
    ENERGY_J(): number;
    /**
     * Largest load factor in the segment, as PVSInstruments.LOAD_FACTOR_G.
     */
    LOAD_FACTOR_G(): number;
    /**
     * Largest Mach number in the segment.
     */
    MACH(): number;
    /**
     * Time in which the strength falls to 1/e, s, above 0. Infinite: it stays.
     */
    DECAY_S(): number;
    static startVWKSegment(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: vwkKind): void;
    static addStartEpochTaiS(builder: flatbuffers.Builder, START_EPOCH_TAI_S: number): void;
    static addEndEpochTaiS(builder: flatbuffers.Builder, END_EPOCH_TAI_S: number): void;
    static addStartPositionFixedM(builder: flatbuffers.Builder, START_POSITION_FIXED_MOffset: flatbuffers.Offset): void;
    static addEndPositionFixedM(builder: flatbuffers.Builder, END_POSITION_FIXED_MOffset: flatbuffers.Offset): void;
    static addDirectionFixed(builder: flatbuffers.Builder, DIRECTION_FIXEDOffset: flatbuffers.Offset): void;
    static addStartAltitudeAglM(builder: flatbuffers.Builder, START_ALTITUDE_AGL_M: number): void;
    static addEndAltitudeAglM(builder: flatbuffers.Builder, END_ALTITUDE_AGL_M: number): void;
    static addSpeedMS(builder: flatbuffers.Builder, SPEED_M_S: number): void;
    static addRadiusM(builder: flatbuffers.Builder, RADIUS_M: number): void;
    static addEnergyJ(builder: flatbuffers.Builder, ENERGY_J: number): void;
    static addLoadFactorG(builder: flatbuffers.Builder, LOAD_FACTOR_G: number): void;
    static addMach(builder: flatbuffers.Builder, MACH: number): void;
    static addDecayS(builder: flatbuffers.Builder, DECAY_S: number): void;
    static endVWKSegment(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VWKSegmentT;
    unpackTo(_o: VWKSegmentT): void;
}
export declare class VWKSegmentT implements flatbuffers.IGeneratedObject {
    KIND: vwkKind;
    START_EPOCH_TAI_S: number;
    END_EPOCH_TAI_S: number;
    START_POSITION_FIXED_M: PVSVectorT | null;
    END_POSITION_FIXED_M: PVSVectorT | null;
    DIRECTION_FIXED: PVSVectorT | null;
    START_ALTITUDE_AGL_M: number;
    END_ALTITUDE_AGL_M: number;
    SPEED_M_S: number;
    RADIUS_M: number;
    ENERGY_J: number;
    LOAD_FACTOR_G: number;
    MACH: number;
    DECAY_S: number;
    constructor(KIND?: vwkKind, START_EPOCH_TAI_S?: number, END_EPOCH_TAI_S?: number, START_POSITION_FIXED_M?: PVSVectorT | null, END_POSITION_FIXED_M?: PVSVectorT | null, DIRECTION_FIXED?: PVSVectorT | null, START_ALTITUDE_AGL_M?: number, END_ALTITUDE_AGL_M?: number, SPEED_M_S?: number, RADIUS_M?: number, ENERGY_J?: number, LOAD_FACTOR_G?: number, MACH?: number, DECAY_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VWKSegment.d.ts.map