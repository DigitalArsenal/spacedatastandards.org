import * as flatbuffers from 'flatbuffers';
import { agpGainKind } from './agpGainKind.js';
import { agpSense } from './agpSense.js';
import { rfPolarization } from './rfPolarization.js';
/**
 * The gains of one antenna at one frequency over a grid of directions.
 *
 * The grid is the outer product of CONE_ANGLES_DEG and CLOCK_ANGLES_DEG.
 * Every per-direction vector is dense and row-major by cone angle: the value
 * for cone index i and clock index j is at i * (number of clock angles) + j,
 * and its length is the number of cone angles times the number of clock
 * angles. A vector that is absent or empty was not produced; any other has
 * that full length.
 *
 * Gains are in dB against an isotropic radiator (dBi). Where a direction has
 * no field, the gain carries NEC's printed floor, -999.99; a reader treats a
 * gain at or below -999 as no radiation.
 *
 * No field of this table has a NaN default. A scalar that reads 0 where the
 * field's comment says "0 = not stated" was not written.
 */
export declare class AGPGrid implements flatbuffers.IUnpackableObject<AGPGridT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): AGPGrid;
    static getRootAsAGPGrid(bb: flatbuffers.ByteBuffer, obj?: AGPGrid): AGPGrid;
    static getSizePrefixedRootAsAGPGrid(bb: flatbuffers.ByteBuffer, obj?: AGPGrid): AGPGrid;
    /**
     * Frequency of this grid, MHz. Always greater than 0.
     */
    FREQUENCY_MHZ(): number;
    /**
     * Cone angles of the grid, degrees from +Z, ascending, each from 0 to 180.
     * A producer whose table runs through negative cone angles writes the
     * direction (-cone, clock) as (cone, clock + 180).
     */
    CONE_ANGLES_DEG(index: number): number | null;
    coneAnglesDegLength(): number;
    coneAnglesDegArray(): Float64Array;
    /**
     * Clock angles of the grid, degrees about +Z from +X toward +Y, ascending,
     * each from 0 up to but not including 360.
     */
    CLOCK_ANGLES_DEG(index: number): number | null;
    clockAnglesDegLength(): number;
    clockAnglesDegArray(): Float64Array;
    /**
     * What the gains of this grid are referenced to.
     */
    GAIN_KIND(): agpGainKind;
    /**
     * Total gain in each direction, both polarizations together, dBi.
     */
    TOTAL_GAIN_DBI(index: number): number | null;
    totalGainDbiLength(): number;
    totalGainDbiArray(): Float64Array;
    /**
     * Gain of the vertical component, dBi: the field along increasing cone
     * angle (NEC's E(THETA), printed under "VERT.").
     */
    VERTICAL_GAIN_DBI(index: number): number | null;
    verticalGainDbiLength(): number;
    verticalGainDbiArray(): Float64Array | null;
    /**
     * Gain of the horizontal component, dBi: the field along increasing clock
     * angle (NEC's E(PHI), printed under "HOR.").
     */
    HORIZONTAL_GAIN_DBI(index: number): number | null;
    horizontalGainDbiLength(): number;
    horizontalGainDbiArray(): Float64Array | null;
    /**
     * Gain along the major axis of the polarization ellipse, dBi (NEC's
     * "MAJOR AXIS").
     */
    MAJOR_AXIS_GAIN_DBI(index: number): number | null;
    majorAxisGainDbiLength(): number;
    majorAxisGainDbiArray(): Float64Array | null;
    /**
     * Gain along the minor axis of the polarization ellipse, dBi (NEC's
     * "MINOR AXIS").
     */
    MINOR_AXIS_GAIN_DBI(index: number): number | null;
    minorAxisGainDbiLength(): number;
    minorAxisGainDbiArray(): Float64Array | null;
    /**
     * Gain in the polarization named by CO_POLARIZATION, dBi.
     */
    CO_POLAR_GAIN_DBI(index: number): number | null;
    coPolarGainDbiLength(): number;
    coPolarGainDbiArray(): Float64Array | null;
    /**
     * Gain in the polarization orthogonal to CO_POLARIZATION, dBi.
     */
    CROSS_POLAR_GAIN_DBI(index: number): number | null;
    crossPolarGainDbiLength(): number;
    crossPolarGainDbiArray(): Float64Array | null;
    /**
     * The polarization CO_POLAR_GAIN_DBI is resolved against. UNKNOWN when the
     * co- and cross-polar vectors are absent.
     */
    CO_POLARIZATION(): rfPolarization;
    /**
     * Axial ratio of the polarization ellipse in each direction, as NEC prints
     * it: minor axis over major axis of the field, a ratio and not dB. 0 is
     * linear and 1 is circular.
     */
    AXIAL_RATIO(index: number): number | null;
    axialRatioLength(): number;
    axialRatioArray(): Float64Array | null;
    /**
     * Tilt of the polarization ellipse in each direction, degrees: the angle of
     * the major axis from the vertical (increasing cone angle) direction toward
     * the horizontal (increasing clock angle) direction, as NEC prints it.
     */
    TILT_DEG(index: number): number | null;
    tiltDegLength(): number;
    tiltDegArray(): Float64Array | null;
    /**
     * Sense of the polarization ellipse in each direction.
     */
    SENSE(index: number): agpSense | null;
    senseLength(): number;
    senseArray(): Int8Array | null;
    /**
     * Largest value of TOTAL_GAIN_DBI on this grid, dBi. A producer always
     * writes it; 0 is a gain of 0 dBi, never "not stated".
     */
    PEAK_GAIN_DBI(): number;
    /**
     * Cone angle of the direction of PEAK_GAIN_DBI, degrees.
     */
    PEAK_CONE_DEG(): number;
    /**
     * Clock angle of the direction of PEAK_GAIN_DBI, degrees.
     */
    PEAK_CLOCK_DEG(): number;
    /**
     * Power gain averaged over AVERAGE_SOLID_ANGLE_SR, a ratio and not dB, as
     * NEC prints "AVERAGE POWER GAIN": 1 for a lossless antenna in free space
     * over the whole sphere, 2 over the half space above a perfect ground.
     * 0 = not stated.
     */
    AVERAGE_POWER_GAIN(): number;
    /**
     * Solid angle the average was taken over, steradians. 0 = not stated.
     */
    AVERAGE_SOLID_ANGLE_SR(): number;
    /**
     * Radiated power over the power accepted at the feed, from 0 to 1.
     * 0 = not stated.
     */
    RADIATION_EFFICIENCY(): number;
    /**
     * Radiated power over the power available from a source of
     * REFERENCE_IMPEDANCE_OHM, from 0 to 1: RADIATION_EFFICIENCY lowered by the
     * mismatch at the feed. 0 = not stated.
     */
    TOTAL_EFFICIENCY(): number;
    /**
     * Resistance of the input impedance at the feed, ohms. Not stated when it
     * and INPUT_REACTANCE_OHM are both 0.
     */
    INPUT_RESISTANCE_OHM(): number;
    /**
     * Reactance of the input impedance at the feed, ohms.
     */
    INPUT_REACTANCE_OHM(): number;
    /**
     * Impedance the feed is matched against for TOTAL_EFFICIENCY and realized
     * gain, ohms. 0 = not stated.
     */
    REFERENCE_IMPEDANCE_OHM(): number;
    static startAGPGrid(builder: flatbuffers.Builder): void;
    static addFrequencyMhz(builder: flatbuffers.Builder, FREQUENCY_MHZ: number): void;
    static addConeAnglesDeg(builder: flatbuffers.Builder, CONE_ANGLES_DEGOffset: flatbuffers.Offset): void;
    static createConeAnglesDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createConeAnglesDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startConeAnglesDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addClockAnglesDeg(builder: flatbuffers.Builder, CLOCK_ANGLES_DEGOffset: flatbuffers.Offset): void;
    static createClockAnglesDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createClockAnglesDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startClockAnglesDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGainKind(builder: flatbuffers.Builder, GAIN_KIND: agpGainKind): void;
    static addTotalGainDbi(builder: flatbuffers.Builder, TOTAL_GAIN_DBIOffset: flatbuffers.Offset): void;
    static createTotalGainDbiVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTotalGainDbiVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTotalGainDbiVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVerticalGainDbi(builder: flatbuffers.Builder, VERTICAL_GAIN_DBIOffset: flatbuffers.Offset): void;
    static createVerticalGainDbiVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createVerticalGainDbiVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startVerticalGainDbiVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHorizontalGainDbi(builder: flatbuffers.Builder, HORIZONTAL_GAIN_DBIOffset: flatbuffers.Offset): void;
    static createHorizontalGainDbiVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createHorizontalGainDbiVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startHorizontalGainDbiVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMajorAxisGainDbi(builder: flatbuffers.Builder, MAJOR_AXIS_GAIN_DBIOffset: flatbuffers.Offset): void;
    static createMajorAxisGainDbiVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createMajorAxisGainDbiVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startMajorAxisGainDbiVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMinorAxisGainDbi(builder: flatbuffers.Builder, MINOR_AXIS_GAIN_DBIOffset: flatbuffers.Offset): void;
    static createMinorAxisGainDbiVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createMinorAxisGainDbiVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startMinorAxisGainDbiVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCoPolarGainDbi(builder: flatbuffers.Builder, CO_POLAR_GAIN_DBIOffset: flatbuffers.Offset): void;
    static createCoPolarGainDbiVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCoPolarGainDbiVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCoPolarGainDbiVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCrossPolarGainDbi(builder: flatbuffers.Builder, CROSS_POLAR_GAIN_DBIOffset: flatbuffers.Offset): void;
    static createCrossPolarGainDbiVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCrossPolarGainDbiVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCrossPolarGainDbiVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCoPolarization(builder: flatbuffers.Builder, CO_POLARIZATION: rfPolarization): void;
    static addAxialRatio(builder: flatbuffers.Builder, AXIAL_RATIOOffset: flatbuffers.Offset): void;
    static createAxialRatioVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAxialRatioVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAxialRatioVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTiltDeg(builder: flatbuffers.Builder, TILT_DEGOffset: flatbuffers.Offset): void;
    static createTiltDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTiltDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTiltDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSense(builder: flatbuffers.Builder, SENSEOffset: flatbuffers.Offset): void;
    static createSenseVector(builder: flatbuffers.Builder, data: agpSense[]): flatbuffers.Offset;
    static startSenseVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPeakGainDbi(builder: flatbuffers.Builder, PEAK_GAIN_DBI: number): void;
    static addPeakConeDeg(builder: flatbuffers.Builder, PEAK_CONE_DEG: number): void;
    static addPeakClockDeg(builder: flatbuffers.Builder, PEAK_CLOCK_DEG: number): void;
    static addAveragePowerGain(builder: flatbuffers.Builder, AVERAGE_POWER_GAIN: number): void;
    static addAverageSolidAngleSr(builder: flatbuffers.Builder, AVERAGE_SOLID_ANGLE_SR: number): void;
    static addRadiationEfficiency(builder: flatbuffers.Builder, RADIATION_EFFICIENCY: number): void;
    static addTotalEfficiency(builder: flatbuffers.Builder, TOTAL_EFFICIENCY: number): void;
    static addInputResistanceOhm(builder: flatbuffers.Builder, INPUT_RESISTANCE_OHM: number): void;
    static addInputReactanceOhm(builder: flatbuffers.Builder, INPUT_REACTANCE_OHM: number): void;
    static addReferenceImpedanceOhm(builder: flatbuffers.Builder, REFERENCE_IMPEDANCE_OHM: number): void;
    static endAGPGrid(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createAGPGrid(builder: flatbuffers.Builder, FREQUENCY_MHZ: number, CONE_ANGLES_DEGOffset: flatbuffers.Offset, CLOCK_ANGLES_DEGOffset: flatbuffers.Offset, GAIN_KIND: agpGainKind, TOTAL_GAIN_DBIOffset: flatbuffers.Offset, VERTICAL_GAIN_DBIOffset: flatbuffers.Offset, HORIZONTAL_GAIN_DBIOffset: flatbuffers.Offset, MAJOR_AXIS_GAIN_DBIOffset: flatbuffers.Offset, MINOR_AXIS_GAIN_DBIOffset: flatbuffers.Offset, CO_POLAR_GAIN_DBIOffset: flatbuffers.Offset, CROSS_POLAR_GAIN_DBIOffset: flatbuffers.Offset, CO_POLARIZATION: rfPolarization, AXIAL_RATIOOffset: flatbuffers.Offset, TILT_DEGOffset: flatbuffers.Offset, SENSEOffset: flatbuffers.Offset, PEAK_GAIN_DBI: number, PEAK_CONE_DEG: number, PEAK_CLOCK_DEG: number, AVERAGE_POWER_GAIN: number, AVERAGE_SOLID_ANGLE_SR: number, RADIATION_EFFICIENCY: number, TOTAL_EFFICIENCY: number, INPUT_RESISTANCE_OHM: number, INPUT_REACTANCE_OHM: number, REFERENCE_IMPEDANCE_OHM: number): flatbuffers.Offset;
    unpack(): AGPGridT;
    unpackTo(_o: AGPGridT): void;
}
export declare class AGPGridT implements flatbuffers.IGeneratedObject {
    FREQUENCY_MHZ: number;
    CONE_ANGLES_DEG: (number)[];
    CLOCK_ANGLES_DEG: (number)[];
    GAIN_KIND: agpGainKind;
    TOTAL_GAIN_DBI: (number)[];
    VERTICAL_GAIN_DBI: (number)[];
    HORIZONTAL_GAIN_DBI: (number)[];
    MAJOR_AXIS_GAIN_DBI: (number)[];
    MINOR_AXIS_GAIN_DBI: (number)[];
    CO_POLAR_GAIN_DBI: (number)[];
    CROSS_POLAR_GAIN_DBI: (number)[];
    CO_POLARIZATION: rfPolarization;
    AXIAL_RATIO: (number)[];
    TILT_DEG: (number)[];
    SENSE: (agpSense)[];
    PEAK_GAIN_DBI: number;
    PEAK_CONE_DEG: number;
    PEAK_CLOCK_DEG: number;
    AVERAGE_POWER_GAIN: number;
    AVERAGE_SOLID_ANGLE_SR: number;
    RADIATION_EFFICIENCY: number;
    TOTAL_EFFICIENCY: number;
    INPUT_RESISTANCE_OHM: number;
    INPUT_REACTANCE_OHM: number;
    REFERENCE_IMPEDANCE_OHM: number;
    constructor(FREQUENCY_MHZ?: number, CONE_ANGLES_DEG?: (number)[], CLOCK_ANGLES_DEG?: (number)[], GAIN_KIND?: agpGainKind, TOTAL_GAIN_DBI?: (number)[], VERTICAL_GAIN_DBI?: (number)[], HORIZONTAL_GAIN_DBI?: (number)[], MAJOR_AXIS_GAIN_DBI?: (number)[], MINOR_AXIS_GAIN_DBI?: (number)[], CO_POLAR_GAIN_DBI?: (number)[], CROSS_POLAR_GAIN_DBI?: (number)[], CO_POLARIZATION?: rfPolarization, AXIAL_RATIO?: (number)[], TILT_DEG?: (number)[], SENSE?: (agpSense)[], PEAK_GAIN_DBI?: number, PEAK_CONE_DEG?: number, PEAK_CLOCK_DEG?: number, AVERAGE_POWER_GAIN?: number, AVERAGE_SOLID_ANGLE_SR?: number, RADIATION_EFFICIENCY?: number, TOTAL_EFFICIENCY?: number, INPUT_RESISTANCE_OHM?: number, INPUT_REACTANCE_OHM?: number, REFERENCE_IMPEDANCE_OHM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=AGPGrid.d.ts.map