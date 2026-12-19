import * as flatbuffers from 'flatbuffers';
/**
 * Radio ratings. Frequencies in MHz.
 */
export declare class SPCRadio implements flatbuffers.IUnpackableObject<SPCRadioT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCRadio;
    static getRootAsSPCRadio(bb: flatbuffers.ByteBuffer, obj?: SPCRadio): SPCRadio;
    static getSizePrefixedRootAsSPCRadio(bb: flatbuffers.ByteBuffer, obj?: SPCRadio): SPCRadio;
    RX_MIN_MHZ(): number;
    RX_MAX_MHZ(): number;
    TX_MIN_MHZ(): number;
    TX_MAX_MHZ(): number;
    BAND_MIN_MHZ(): number;
    BAND_MAX_MHZ(): number;
    BAND2_MIN_MHZ(): number;
    BAND2_MAX_MHZ(): number;
    RF_OUTPUT_W(): number;
    RF_OUTPUT_MIN_DBM(): number;
    RF_OUTPUT_MAX_DBM(): number;
    RF_HANDLING_W(): number;
    RX_W(): number;
    TX_W(): number;
    RX_MAX_W(): number;
    TX_MAX_W(): number;
    GAIN_DBI(): number;
    GAIN_MIN_DBI(): number;
    DATA_RATE_KBPS(): number;
    /**
     * LHCP, RHCP, circular, linear.
     */
    POLARIZATION(index: number): string;
    POLARIZATION(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    polarizationLength(): number;
    static startSPCRadio(builder: flatbuffers.Builder): void;
    static addRxMinMhz(builder: flatbuffers.Builder, RX_MIN_MHZ: number): void;
    static addRxMaxMhz(builder: flatbuffers.Builder, RX_MAX_MHZ: number): void;
    static addTxMinMhz(builder: flatbuffers.Builder, TX_MIN_MHZ: number): void;
    static addTxMaxMhz(builder: flatbuffers.Builder, TX_MAX_MHZ: number): void;
    static addBandMinMhz(builder: flatbuffers.Builder, BAND_MIN_MHZ: number): void;
    static addBandMaxMhz(builder: flatbuffers.Builder, BAND_MAX_MHZ: number): void;
    static addBand2MinMhz(builder: flatbuffers.Builder, BAND2_MIN_MHZ: number): void;
    static addBand2MaxMhz(builder: flatbuffers.Builder, BAND2_MAX_MHZ: number): void;
    static addRfOutputW(builder: flatbuffers.Builder, RF_OUTPUT_W: number): void;
    static addRfOutputMinDbm(builder: flatbuffers.Builder, RF_OUTPUT_MIN_DBM: number): void;
    static addRfOutputMaxDbm(builder: flatbuffers.Builder, RF_OUTPUT_MAX_DBM: number): void;
    static addRfHandlingW(builder: flatbuffers.Builder, RF_HANDLING_W: number): void;
    static addRxW(builder: flatbuffers.Builder, RX_W: number): void;
    static addTxW(builder: flatbuffers.Builder, TX_W: number): void;
    static addRxMaxW(builder: flatbuffers.Builder, RX_MAX_W: number): void;
    static addTxMaxW(builder: flatbuffers.Builder, TX_MAX_W: number): void;
    static addGainDbi(builder: flatbuffers.Builder, GAIN_DBI: number): void;
    static addGainMinDbi(builder: flatbuffers.Builder, GAIN_MIN_DBI: number): void;
    static addDataRateKbps(builder: flatbuffers.Builder, DATA_RATE_KBPS: number): void;
    static addPolarization(builder: flatbuffers.Builder, POLARIZATIONOffset: flatbuffers.Offset): void;
    static createPolarizationVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPolarizationVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSPCRadio(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCRadio(builder: flatbuffers.Builder, RX_MIN_MHZ: number, RX_MAX_MHZ: number, TX_MIN_MHZ: number, TX_MAX_MHZ: number, BAND_MIN_MHZ: number, BAND_MAX_MHZ: number, BAND2_MIN_MHZ: number, BAND2_MAX_MHZ: number, RF_OUTPUT_W: number, RF_OUTPUT_MIN_DBM: number, RF_OUTPUT_MAX_DBM: number, RF_HANDLING_W: number, RX_W: number, TX_W: number, RX_MAX_W: number, TX_MAX_W: number, GAIN_DBI: number, GAIN_MIN_DBI: number, DATA_RATE_KBPS: number, POLARIZATIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SPCRadioT;
    unpackTo(_o: SPCRadioT): void;
}
export declare class SPCRadioT implements flatbuffers.IGeneratedObject {
    RX_MIN_MHZ: number;
    RX_MAX_MHZ: number;
    TX_MIN_MHZ: number;
    TX_MAX_MHZ: number;
    BAND_MIN_MHZ: number;
    BAND_MAX_MHZ: number;
    BAND2_MIN_MHZ: number;
    BAND2_MAX_MHZ: number;
    RF_OUTPUT_W: number;
    RF_OUTPUT_MIN_DBM: number;
    RF_OUTPUT_MAX_DBM: number;
    RF_HANDLING_W: number;
    RX_W: number;
    TX_W: number;
    RX_MAX_W: number;
    TX_MAX_W: number;
    GAIN_DBI: number;
    GAIN_MIN_DBI: number;
    DATA_RATE_KBPS: number;
    POLARIZATION: (string)[];
    constructor(RX_MIN_MHZ?: number, RX_MAX_MHZ?: number, TX_MIN_MHZ?: number, TX_MAX_MHZ?: number, BAND_MIN_MHZ?: number, BAND_MAX_MHZ?: number, BAND2_MIN_MHZ?: number, BAND2_MAX_MHZ?: number, RF_OUTPUT_W?: number, RF_OUTPUT_MIN_DBM?: number, RF_OUTPUT_MAX_DBM?: number, RF_HANDLING_W?: number, RX_W?: number, TX_W?: number, RX_MAX_W?: number, TX_MAX_W?: number, GAIN_DBI?: number, GAIN_MIN_DBI?: number, DATA_RATE_KBPS?: number, POLARIZATION?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCRadio.d.ts.map