import * as flatbuffers from 'flatbuffers';
import { mplFootprintEllipse, mplFootprintEllipseT } from './mplFootprintEllipse.js';
import { mplFootprintSample, mplFootprintSampleT } from './mplFootprintSample.js';
/**
 * A deorbit flight's footprint by dispersion (mplDispersion): every flight
 * and the ellipses of the ones that landed.
 */
export declare class mplFootprint implements flatbuffers.IUnpackableObject<mplFootprintT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplFootprint;
    static getRootAsmplFootprint(bb: flatbuffers.ByteBuffer, obj?: mplFootprint): mplFootprint;
    static getSizePrefixedRootAsmplFootprint(bb: flatbuffers.ByteBuffer, obj?: mplFootprint): mplFootprint;
    /**
     * Flights flown (besides the nominal one) and how many came down to
     * END_ALTITUDE_KM.
     */
    SAMPLES(): number;
    LANDED(): number;
    /**
     * The seed the flights were drawn from.
     */
    SEED(): bigint;
    /**
     * The landed flights' mean point and covariance, east and north of the
     * chosen point in its local axes (azimuthal equidistant), km and km^2.
     */
    MEAN_EAST_KM(): number;
    MEAN_NORTH_KM(): number;
    EAST_EAST_KM2(): number;
    EAST_NORTH_KM2(): number;
    NORTH_NORTH_KM2(): number;
    /**
     * The landed flights' 1-sigma spread along and across that great circle
     * (mplFootprintSample), km.
     */
    DOWNRANGE_SIGMA_KM(): number;
    CROSSRANGE_SIGMA_KM(): number;
    /**
     * One ellipse per confidence level, in the request's order.
     */
    ELLIPSES(index: number, obj?: mplFootprintEllipse): mplFootprintEllipse | null;
    ellipsesLength(): number;
    /**
     * Every flight, in index order.
     */
    FLIGHTS(index: number, obj?: mplFootprintSample): mplFootprintSample | null;
    flightsLength(): number;
    /**
     * How the flights were flown and the ellipses drawn.
     */
    METHOD(): string | null;
    METHOD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startmplFootprint(builder: flatbuffers.Builder): void;
    static addSamples(builder: flatbuffers.Builder, SAMPLES: number): void;
    static addLanded(builder: flatbuffers.Builder, LANDED: number): void;
    static addSeed(builder: flatbuffers.Builder, SEED: bigint): void;
    static addMeanEastKm(builder: flatbuffers.Builder, MEAN_EAST_KM: number): void;
    static addMeanNorthKm(builder: flatbuffers.Builder, MEAN_NORTH_KM: number): void;
    static addEastEastKm2(builder: flatbuffers.Builder, EAST_EAST_KM2: number): void;
    static addEastNorthKm2(builder: flatbuffers.Builder, EAST_NORTH_KM2: number): void;
    static addNorthNorthKm2(builder: flatbuffers.Builder, NORTH_NORTH_KM2: number): void;
    static addDownrangeSigmaKm(builder: flatbuffers.Builder, DOWNRANGE_SIGMA_KM: number): void;
    static addCrossrangeSigmaKm(builder: flatbuffers.Builder, CROSSRANGE_SIGMA_KM: number): void;
    static addEllipses(builder: flatbuffers.Builder, ELLIPSESOffset: flatbuffers.Offset): void;
    static createEllipsesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEllipsesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFlights(builder: flatbuffers.Builder, FLIGHTSOffset: flatbuffers.Offset): void;
    static createFlightsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFlightsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMethod(builder: flatbuffers.Builder, METHODOffset: flatbuffers.Offset): void;
    static endmplFootprint(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplFootprint(builder: flatbuffers.Builder, SAMPLES: number, LANDED: number, SEED: bigint, MEAN_EAST_KM: number, MEAN_NORTH_KM: number, EAST_EAST_KM2: number, EAST_NORTH_KM2: number, NORTH_NORTH_KM2: number, DOWNRANGE_SIGMA_KM: number, CROSSRANGE_SIGMA_KM: number, ELLIPSESOffset: flatbuffers.Offset, FLIGHTSOffset: flatbuffers.Offset, METHODOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): mplFootprintT;
    unpackTo(_o: mplFootprintT): void;
}
export declare class mplFootprintT implements flatbuffers.IGeneratedObject {
    SAMPLES: number;
    LANDED: number;
    SEED: bigint;
    MEAN_EAST_KM: number;
    MEAN_NORTH_KM: number;
    EAST_EAST_KM2: number;
    EAST_NORTH_KM2: number;
    NORTH_NORTH_KM2: number;
    DOWNRANGE_SIGMA_KM: number;
    CROSSRANGE_SIGMA_KM: number;
    ELLIPSES: (mplFootprintEllipseT)[];
    FLIGHTS: (mplFootprintSampleT)[];
    METHOD: string | Uint8Array | null;
    constructor(SAMPLES?: number, LANDED?: number, SEED?: bigint, MEAN_EAST_KM?: number, MEAN_NORTH_KM?: number, EAST_EAST_KM2?: number, EAST_NORTH_KM2?: number, NORTH_NORTH_KM2?: number, DOWNRANGE_SIGMA_KM?: number, CROSSRANGE_SIGMA_KM?: number, ELLIPSES?: (mplFootprintEllipseT)[], FLIGHTS?: (mplFootprintSampleT)[], METHOD?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplFootprint.d.ts.map