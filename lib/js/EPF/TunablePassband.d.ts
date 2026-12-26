import * as flatbuffers from 'flatbuffers';
/**
 * The range a receiver can be tuned over and the part it takes in at once.
 * FREQ_MIN, FREQ_MAX and BANDWIDTH stay the band in use. NaN means not stated.
 */
export declare class TunablePassband implements flatbuffers.IUnpackableObject<TunablePassbandT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): TunablePassband;
    static getRootAsTunablePassband(bb: flatbuffers.ByteBuffer, obj?: TunablePassband): TunablePassband;
    static getSizePrefixedRootAsTunablePassband(bb: flatbuffers.ByteBuffer, obj?: TunablePassband): TunablePassband;
    /**
     * Lowest frequency it can be tuned to (MHz)
     */
    TUNABLE_MIN_MHZ(): number;
    /**
     * Highest frequency it can be tuned to (MHz)
     */
    TUNABLE_MAX_MHZ(): number;
    /**
     * Bandwidth digitized at once, over all tunings (MHz)
     */
    INSTANTANEOUS_BW_MHZ(): number;
    /**
     * Center frequency of each tuning now set (MHz)
     */
    LO_CENTER_FREQS_MHZ(index: number): number | null;
    loCenterFreqsMhzLength(): number;
    loCenterFreqsMhzArray(): Float64Array | null;
    /**
     * Polarization channels, e.g. "X" and "Y"
     */
    POLARIZATION_CHANNELS(index: number): string;
    POLARIZATION_CHANNELS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    polarizationChannelsLength(): number;
    static startTunablePassband(builder: flatbuffers.Builder): void;
    static addTunableMinMhz(builder: flatbuffers.Builder, TUNABLE_MIN_MHZ: number): void;
    static addTunableMaxMhz(builder: flatbuffers.Builder, TUNABLE_MAX_MHZ: number): void;
    static addInstantaneousBwMhz(builder: flatbuffers.Builder, INSTANTANEOUS_BW_MHZ: number): void;
    static addLoCenterFreqsMhz(builder: flatbuffers.Builder, LO_CENTER_FREQS_MHZOffset: flatbuffers.Offset): void;
    static createLoCenterFreqsMhzVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLoCenterFreqsMhzVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLoCenterFreqsMhzVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPolarizationChannels(builder: flatbuffers.Builder, POLARIZATION_CHANNELSOffset: flatbuffers.Offset): void;
    static createPolarizationChannelsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPolarizationChannelsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endTunablePassband(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTunablePassband(builder: flatbuffers.Builder, TUNABLE_MIN_MHZ: number, TUNABLE_MAX_MHZ: number, INSTANTANEOUS_BW_MHZ: number, LO_CENTER_FREQS_MHZOffset: flatbuffers.Offset, POLARIZATION_CHANNELSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): TunablePassbandT;
    unpackTo(_o: TunablePassbandT): void;
}
export declare class TunablePassbandT implements flatbuffers.IGeneratedObject {
    TUNABLE_MIN_MHZ: number;
    TUNABLE_MAX_MHZ: number;
    INSTANTANEOUS_BW_MHZ: number;
    LO_CENTER_FREQS_MHZ: (number)[];
    POLARIZATION_CHANNELS: (string)[];
    constructor(TUNABLE_MIN_MHZ?: number, TUNABLE_MAX_MHZ?: number, INSTANTANEOUS_BW_MHZ?: number, LO_CENTER_FREQS_MHZ?: (number)[], POLARIZATION_CHANNELS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=TunablePassband.d.ts.map