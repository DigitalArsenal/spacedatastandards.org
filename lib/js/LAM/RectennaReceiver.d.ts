import * as flatbuffers from 'flatbuffers';
/**
 * An antenna that turns a microwave power beam into direct current. NaN, and 0 in
 * the count, mean not stated.
 */
export declare class RectennaReceiver implements flatbuffers.IUnpackableObject<RectennaReceiverT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): RectennaReceiver;
    static getRootAsRectennaReceiver(bb: flatbuffers.ByteBuffer, obj?: RectennaReceiver): RectennaReceiver;
    static getSizePrefixedRootAsRectennaReceiver(bb: flatbuffers.ByteBuffer, obj?: RectennaReceiver): RectennaReceiver;
    /**
     * Area that collects the beam, m^2
     */
    APERTURE_AREA_M2(): number;
    /**
     * Number of rectifying elements
     */
    ELEMENT_COUNT(): number;
    /**
     * Direct-current power recovered, W
     */
    RECOVERED_DC_POWER_W(): number;
    /**
     * Share of the received power that becomes direct current, from 0 to 1
     */
    CONVERSION_EFFICIENCY(): number;
    /**
     * Frequency of the power beam, GHz
     */
    OPERATING_FREQ_GHZ(): number;
    /**
     * Frequency of the pilot beacon that steers the beam, GHz
     */
    PILOT_BEACON_FREQ_GHZ(): number;
    static startRectennaReceiver(builder: flatbuffers.Builder): void;
    static addApertureAreaM2(builder: flatbuffers.Builder, APERTURE_AREA_M2: number): void;
    static addElementCount(builder: flatbuffers.Builder, ELEMENT_COUNT: number): void;
    static addRecoveredDcPowerW(builder: flatbuffers.Builder, RECOVERED_DC_POWER_W: number): void;
    static addConversionEfficiency(builder: flatbuffers.Builder, CONVERSION_EFFICIENCY: number): void;
    static addOperatingFreqGhz(builder: flatbuffers.Builder, OPERATING_FREQ_GHZ: number): void;
    static addPilotBeaconFreqGhz(builder: flatbuffers.Builder, PILOT_BEACON_FREQ_GHZ: number): void;
    static endRectennaReceiver(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createRectennaReceiver(builder: flatbuffers.Builder, APERTURE_AREA_M2: number, ELEMENT_COUNT: number, RECOVERED_DC_POWER_W: number, CONVERSION_EFFICIENCY: number, OPERATING_FREQ_GHZ: number, PILOT_BEACON_FREQ_GHZ: number): flatbuffers.Offset;
    unpack(): RectennaReceiverT;
    unpackTo(_o: RectennaReceiverT): void;
}
export declare class RectennaReceiverT implements flatbuffers.IGeneratedObject {
    APERTURE_AREA_M2: number;
    ELEMENT_COUNT: number;
    RECOVERED_DC_POWER_W: number;
    CONVERSION_EFFICIENCY: number;
    OPERATING_FREQ_GHZ: number;
    PILOT_BEACON_FREQ_GHZ: number;
    constructor(APERTURE_AREA_M2?: number, ELEMENT_COUNT?: number, RECOVERED_DC_POWER_W?: number, CONVERSION_EFFICIENCY?: number, OPERATING_FREQ_GHZ?: number, PILOT_BEACON_FREQ_GHZ?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=RectennaReceiver.d.ts.map