import * as flatbuffers from 'flatbuffers';
/**
 * A microwave beam that carries power to the ground (wireless power
 * transmission). Its frequencies are GHz, as their names say, unlike the MHz
 * fields of table RFB. NaN means not stated.
 */
export declare class MicrowaveWptBeam implements flatbuffers.IUnpackableObject<MicrowaveWptBeamT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MicrowaveWptBeam;
    static getRootAsMicrowaveWptBeam(bb: flatbuffers.ByteBuffer, obj?: MicrowaveWptBeam): MicrowaveWptBeam;
    static getSizePrefixedRootAsMicrowaveWptBeam(bb: flatbuffers.ByteBuffer, obj?: MicrowaveWptBeam): MicrowaveWptBeam;
    /**
     * Radio-frequency power transmitted (W)
     */
    TX_POWER_W(): number;
    /**
     * Frequency of the power beam (GHz)
     */
    CARRIER_FREQ_GHZ(): number;
    /**
     * Diameter of the transmitting array (m)
     */
    ARRAY_APERTURE_DIAMETER_M(): number;
    /**
     * Frequency of the pilot signal the receiver sends up (GHz)
     */
    PILOT_SIGNAL_FREQ_GHZ(): number;
    /**
     * True when the beam is locked onto the pilot signal
     */
    RETRODIRECTIVE_LOCKED(): boolean;
    /**
     * Error of the beam's direction, one sigma (mrad)
     */
    POINTING_ACCURACY_MRAD(): number;
    /**
     * Highest power flux density on the ground (W/m^2)
     */
    PEAK_GROUND_FLUX_W_M2(): number;
    /**
     * Mean power flux density over the receiver (W/m^2)
     */
    AVG_GROUND_FLUX_W_M2(): number;
    /**
     * Share of the received power that becomes direct current, from 0 to 1
     */
    RF_TO_DC_EFFICIENCY(): number;
    /**
     * Power flux density above which people are kept out (W/m^2)
     */
    SAFETY_ZONE_THRESHOLD_W_M2(): number;
    static startMicrowaveWptBeam(builder: flatbuffers.Builder): void;
    static addTxPowerW(builder: flatbuffers.Builder, TX_POWER_W: number): void;
    static addCarrierFreqGhz(builder: flatbuffers.Builder, CARRIER_FREQ_GHZ: number): void;
    static addArrayApertureDiameterM(builder: flatbuffers.Builder, ARRAY_APERTURE_DIAMETER_M: number): void;
    static addPilotSignalFreqGhz(builder: flatbuffers.Builder, PILOT_SIGNAL_FREQ_GHZ: number): void;
    static addRetrodirectiveLocked(builder: flatbuffers.Builder, RETRODIRECTIVE_LOCKED: boolean): void;
    static addPointingAccuracyMrad(builder: flatbuffers.Builder, POINTING_ACCURACY_MRAD: number): void;
    static addPeakGroundFluxWM2(builder: flatbuffers.Builder, PEAK_GROUND_FLUX_W_M2: number): void;
    static addAvgGroundFluxWM2(builder: flatbuffers.Builder, AVG_GROUND_FLUX_W_M2: number): void;
    static addRfToDcEfficiency(builder: flatbuffers.Builder, RF_TO_DC_EFFICIENCY: number): void;
    static addSafetyZoneThresholdWM2(builder: flatbuffers.Builder, SAFETY_ZONE_THRESHOLD_W_M2: number): void;
    static endMicrowaveWptBeam(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMicrowaveWptBeam(builder: flatbuffers.Builder, TX_POWER_W: number, CARRIER_FREQ_GHZ: number, ARRAY_APERTURE_DIAMETER_M: number, PILOT_SIGNAL_FREQ_GHZ: number, RETRODIRECTIVE_LOCKED: boolean, POINTING_ACCURACY_MRAD: number, PEAK_GROUND_FLUX_W_M2: number, AVG_GROUND_FLUX_W_M2: number, RF_TO_DC_EFFICIENCY: number, SAFETY_ZONE_THRESHOLD_W_M2: number): flatbuffers.Offset;
    unpack(): MicrowaveWptBeamT;
    unpackTo(_o: MicrowaveWptBeamT): void;
}
export declare class MicrowaveWptBeamT implements flatbuffers.IGeneratedObject {
    TX_POWER_W: number;
    CARRIER_FREQ_GHZ: number;
    ARRAY_APERTURE_DIAMETER_M: number;
    PILOT_SIGNAL_FREQ_GHZ: number;
    RETRODIRECTIVE_LOCKED: boolean;
    POINTING_ACCURACY_MRAD: number;
    PEAK_GROUND_FLUX_W_M2: number;
    AVG_GROUND_FLUX_W_M2: number;
    RF_TO_DC_EFFICIENCY: number;
    SAFETY_ZONE_THRESHOLD_W_M2: number;
    constructor(TX_POWER_W?: number, CARRIER_FREQ_GHZ?: number, ARRAY_APERTURE_DIAMETER_M?: number, PILOT_SIGNAL_FREQ_GHZ?: number, RETRODIRECTIVE_LOCKED?: boolean, POINTING_ACCURACY_MRAD?: number, PEAK_GROUND_FLUX_W_M2?: number, AVG_GROUND_FLUX_W_M2?: number, RF_TO_DC_EFFICIENCY?: number, SAFETY_ZONE_THRESHOLD_W_M2?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MicrowaveWptBeam.d.ts.map