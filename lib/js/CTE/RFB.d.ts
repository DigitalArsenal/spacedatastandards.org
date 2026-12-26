import * as flatbuffers from 'flatbuffers';
import { MicrowaveWptBeam, MicrowaveWptBeamT } from './MicrowaveWptBeam.js';
import { TunablePassband, TunablePassbandT } from './TunablePassband.js';
import { linkCategory } from './linkCategory.js';
import { rfBandDesignation } from './rfBandDesignation.js';
import { rfPolarization } from './rfPolarization.js';
import { rfSpectrumRegime } from './rfSpectrumRegime.js';
import { rfTransmitterState } from './rfTransmitterState.js';
/**
 * RF Band Specification
 *
 * UNITS ARE NORMATIVE. Every frequency field in this table is MHz. Sources
 * that publish Hz (as open transmitter databases commonly do) MUST divide by
 * 1e6 before encoding; sources
 * that publish kHz MUST divide by 1e3. BAUD is baud (symbols per second),
 * never kilobaud. Encoding a Hz value into a MHz field is a defect, not a
 * convention.
 *
 * One RFB record carries exactly one LINK_DIRECTION. A transceiver or
 * transponder is therefore represented as TWO RFB records — one UPLINK and
 * one DOWNLINK — sharing ID_TRANSMITTER, each carrying its own MODE,
 * FREQ_MIN, FREQ_MAX and CENTER_FREQ.
 *
 * Records with NORAD_CAT_ID 0 are a DEFINITION: one radio configuration,
 * published once, that any number of hosts carry. The definition is every
 * unbound record sharing one ID_TRANSMITTER. A $SLO (Sensor Loadout) binds it to a
 * host or to a set of hosts by CONFIG_STANDARD "$RFB" and CONFIG_ID =
 * ID_TRANSMITTER, and carries what differs per host (dates, count, position,
 * serial number, mounting, status).
 */
export declare class RFB implements flatbuffers.IUnpackableObject<RFBT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): RFB;
    static getRootAsRFB(bb: flatbuffers.ByteBuffer, obj?: RFB): RFB;
    static getSizePrefixedRootAsRFB(bb: flatbuffers.ByteBuffer, obj?: RFB): RFB;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Parent entity identifier
     */
    ID_ENTITY(): string | null;
    ID_ENTITY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Band name or designation
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * RF band designation
     */
    BAND(): rfBandDesignation;
    /**
     * Operating mode
     */
    MODE(): string | null;
    MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Band purpose (e.g., TT&C, PAYLOAD, BEACON)
     */
    PURPOSE(): string | null;
    PURPOSE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Minimum frequency (MHz)
     */
    FREQ_MIN(): number;
    /**
     * Maximum frequency (MHz)
     */
    FREQ_MAX(): number;
    /**
     * Center frequency (MHz)
     */
    CENTER_FREQ(): number;
    /**
     * Bandwidth (MHz)
     */
    BANDWIDTH(): number;
    /**
     * Peak antenna gain (dBi)
     */
    PEAK_GAIN(): number;
    /**
     * Edge-of-coverage gain (dBi)
     */
    EDGE_GAIN(): number;
    /**
     * Antenna beamwidth (degrees)
     */
    BEAMWIDTH(): number;
    /**
     * Polarization
     */
    POLARIZATION(): rfPolarization;
    /**
     * Effective radiated power (dBW)
     */
    ERP(): number;
    /**
     * Effective isotropic radiated power (dBW)
     */
    EIRP(): number;
    /**
     * NORAD catalog number of the spacecraft carrying this emitter. Joins to
     * CAT.NORAD_CAT_ID. 0 when unbound.
     */
    NORAD_CAT_ID(): number;
    /**
     * Identifier of the physical transmitter, transceiver or transponder this
     * record describes (e.g. an upstream transmitter database's UUID). Uplink
     * and downlink
     * records of the same device share this value.
     */
    ID_TRANSMITTER(): string | null;
    ID_TRANSMITTER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Direction of this emission relative to the spacecraft.
     */
    LINK_DIRECTION(): linkCategory;
    /**
     * Symbol rate in baud (symbols per second), NOT kilobaud.
     */
    BAUD(): number;
    /**
     * Regulatory/ITU service designation (e.g. Amateur, Earth Exploration).
     */
    SERVICE(): string | null;
    SERVICE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Operational state of this emitter.
     */
    XMT_STATUS(): rfTransmitterState;
    /**
     * True when the modulation sideband is inverted.
     */
    INVERT(): boolean;
    /**
     * IARU frequency-coordination state (e.g. IARU Coordinated, Uncoordinated).
     */
    IARU_COORDINATION(): string | null;
    IARU_COORDINATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Attribution/citation string the source license requires this record to
     * carry downstream.
     */
    CITATION(): string | null;
    CITATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Guaranteed minimum user-received power at the output of the reference
     * user receiving antenna under the stated reference conditions (dBW).
     * 0.0 when not stated.
     */
    RX_POWER_MIN(): number;
    /**
     * Expected maximum user-received power at the output of the reference
     * user receiving antenna under the stated reference conditions (dBW).
     * 0.0 when not stated.
     */
    RX_POWER_MAX(): number;
    /**
     * Reference user receiving antenna gain for RX_POWER_MIN and
     * RX_POWER_MAX (dBi).
     */
    RX_REF_ANTENNA_GAIN(): number;
    /**
     * Reference user receiving antenna polarization for RX_POWER_MIN and
     * RX_POWER_MAX. Defaulted to UNKNOWN explicitly because rfPolarization
     * ordinal 0 is LHCP.
     */
    RX_REF_POLARIZATION(): rfPolarization;
    /**
     * Minimum space-vehicle elevation angle above the user horizon for which
     * RX_POWER_MIN and RX_POWER_MAX apply (degrees).
     */
    RX_MIN_ELEVATION(): number;
    /**
     * Reference receiver passband bandwidth over which RX_POWER_MIN and
     * RX_POWER_MAX are stated (MHz).
     */
    RX_REF_BANDWIDTH(): number;
    /**
     * Free-text reference conditions under which RX_POWER_MIN and
     * RX_POWER_MAX are stated (e.g., "near ground, worst normal
     * orientation"). CITATION carries the governing interface specification
     * document and section.
     */
    RX_REF_CONDITIONS(): string | null;
    RX_REF_CONDITIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The power beam, for an emitter that sends power rather than data. Appended 1.389.0.
     */
    WPT_BEAM(obj?: MicrowaveWptBeam): MicrowaveWptBeam | null;
    /**
     * Tuning range of a receiver whose band can be moved.
     */
    TUNABLE_PASSBAND(obj?: TunablePassband): TunablePassband | null;
    /**
     * Under which rules the band is used.
     */
    SPECTRUM_REGIME(): rfSpectrumRegime;
    /**
     * Widest single channel (MHz). NaN when not stated.
     */
    MAX_CHANNEL_BANDWIDTH_MHZ(): number;
    /**
     * Area one spot beam covers on the ground (km^2). NaN when not stated.
     */
    SPOT_BEAM_FOOTPRINT_AREA_KM2(): number;
    /**
     * Protocol by which ordinary, unmodified devices use the band, e.g.
     * "IEEE 802.11ax" or "3GPP NTN". Empty when none, or not stated.
     */
    UNMODIFIED_DEVICE_PROTOCOL(): string | null;
    UNMODIFIED_DEVICE_PROTOCOL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startRFB(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addIdEntity(builder: flatbuffers.Builder, ID_ENTITYOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addBand(builder: flatbuffers.Builder, BAND: rfBandDesignation): void;
    static addMode(builder: flatbuffers.Builder, MODEOffset: flatbuffers.Offset): void;
    static addPurpose(builder: flatbuffers.Builder, PURPOSEOffset: flatbuffers.Offset): void;
    static addFreqMin(builder: flatbuffers.Builder, FREQ_MIN: number): void;
    static addFreqMax(builder: flatbuffers.Builder, FREQ_MAX: number): void;
    static addCenterFreq(builder: flatbuffers.Builder, CENTER_FREQ: number): void;
    static addBandwidth(builder: flatbuffers.Builder, BANDWIDTH: number): void;
    static addPeakGain(builder: flatbuffers.Builder, PEAK_GAIN: number): void;
    static addEdgeGain(builder: flatbuffers.Builder, EDGE_GAIN: number): void;
    static addBeamwidth(builder: flatbuffers.Builder, BEAMWIDTH: number): void;
    static addPolarization(builder: flatbuffers.Builder, POLARIZATION: rfPolarization): void;
    static addErp(builder: flatbuffers.Builder, ERP: number): void;
    static addEirp(builder: flatbuffers.Builder, EIRP: number): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addIdTransmitter(builder: flatbuffers.Builder, ID_TRANSMITTEROffset: flatbuffers.Offset): void;
    static addLinkDirection(builder: flatbuffers.Builder, LINK_DIRECTION: linkCategory): void;
    static addBaud(builder: flatbuffers.Builder, BAUD: number): void;
    static addService(builder: flatbuffers.Builder, SERVICEOffset: flatbuffers.Offset): void;
    static addXmtStatus(builder: flatbuffers.Builder, XMT_STATUS: rfTransmitterState): void;
    static addInvert(builder: flatbuffers.Builder, INVERT: boolean): void;
    static addIaruCoordination(builder: flatbuffers.Builder, IARU_COORDINATIONOffset: flatbuffers.Offset): void;
    static addCitation(builder: flatbuffers.Builder, CITATIONOffset: flatbuffers.Offset): void;
    static addRxPowerMin(builder: flatbuffers.Builder, RX_POWER_MIN: number): void;
    static addRxPowerMax(builder: flatbuffers.Builder, RX_POWER_MAX: number): void;
    static addRxRefAntennaGain(builder: flatbuffers.Builder, RX_REF_ANTENNA_GAIN: number): void;
    static addRxRefPolarization(builder: flatbuffers.Builder, RX_REF_POLARIZATION: rfPolarization): void;
    static addRxMinElevation(builder: flatbuffers.Builder, RX_MIN_ELEVATION: number): void;
    static addRxRefBandwidth(builder: flatbuffers.Builder, RX_REF_BANDWIDTH: number): void;
    static addRxRefConditions(builder: flatbuffers.Builder, RX_REF_CONDITIONSOffset: flatbuffers.Offset): void;
    static addWptBeam(builder: flatbuffers.Builder, WPT_BEAMOffset: flatbuffers.Offset): void;
    static addTunablePassband(builder: flatbuffers.Builder, TUNABLE_PASSBANDOffset: flatbuffers.Offset): void;
    static addSpectrumRegime(builder: flatbuffers.Builder, SPECTRUM_REGIME: rfSpectrumRegime): void;
    static addMaxChannelBandwidthMhz(builder: flatbuffers.Builder, MAX_CHANNEL_BANDWIDTH_MHZ: number): void;
    static addSpotBeamFootprintAreaKm2(builder: flatbuffers.Builder, SPOT_BEAM_FOOTPRINT_AREA_KM2: number): void;
    static addUnmodifiedDeviceProtocol(builder: flatbuffers.Builder, UNMODIFIED_DEVICE_PROTOCOLOffset: flatbuffers.Offset): void;
    static endRFB(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishRFBBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedRFBBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): RFBT;
    unpackTo(_o: RFBT): void;
}
export declare class RFBT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    ID_ENTITY: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    BAND: rfBandDesignation;
    MODE: string | Uint8Array | null;
    PURPOSE: string | Uint8Array | null;
    FREQ_MIN: number;
    FREQ_MAX: number;
    CENTER_FREQ: number;
    BANDWIDTH: number;
    PEAK_GAIN: number;
    EDGE_GAIN: number;
    BEAMWIDTH: number;
    POLARIZATION: rfPolarization;
    ERP: number;
    EIRP: number;
    NORAD_CAT_ID: number;
    ID_TRANSMITTER: string | Uint8Array | null;
    LINK_DIRECTION: linkCategory;
    BAUD: number;
    SERVICE: string | Uint8Array | null;
    XMT_STATUS: rfTransmitterState;
    INVERT: boolean;
    IARU_COORDINATION: string | Uint8Array | null;
    CITATION: string | Uint8Array | null;
    RX_POWER_MIN: number;
    RX_POWER_MAX: number;
    RX_REF_ANTENNA_GAIN: number;
    RX_REF_POLARIZATION: rfPolarization;
    RX_MIN_ELEVATION: number;
    RX_REF_BANDWIDTH: number;
    RX_REF_CONDITIONS: string | Uint8Array | null;
    WPT_BEAM: MicrowaveWptBeamT | null;
    TUNABLE_PASSBAND: TunablePassbandT | null;
    SPECTRUM_REGIME: rfSpectrumRegime;
    MAX_CHANNEL_BANDWIDTH_MHZ: number;
    SPOT_BEAM_FOOTPRINT_AREA_KM2: number;
    UNMODIFIED_DEVICE_PROTOCOL: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, ID_ENTITY?: string | Uint8Array | null, NAME?: string | Uint8Array | null, BAND?: rfBandDesignation, MODE?: string | Uint8Array | null, PURPOSE?: string | Uint8Array | null, FREQ_MIN?: number, FREQ_MAX?: number, CENTER_FREQ?: number, BANDWIDTH?: number, PEAK_GAIN?: number, EDGE_GAIN?: number, BEAMWIDTH?: number, POLARIZATION?: rfPolarization, ERP?: number, EIRP?: number, NORAD_CAT_ID?: number, ID_TRANSMITTER?: string | Uint8Array | null, LINK_DIRECTION?: linkCategory, BAUD?: number, SERVICE?: string | Uint8Array | null, XMT_STATUS?: rfTransmitterState, INVERT?: boolean, IARU_COORDINATION?: string | Uint8Array | null, CITATION?: string | Uint8Array | null, RX_POWER_MIN?: number, RX_POWER_MAX?: number, RX_REF_ANTENNA_GAIN?: number, RX_REF_POLARIZATION?: rfPolarization, RX_MIN_ELEVATION?: number, RX_REF_BANDWIDTH?: number, RX_REF_CONDITIONS?: string | Uint8Array | null, WPT_BEAM?: MicrowaveWptBeamT | null, TUNABLE_PASSBAND?: TunablePassbandT | null, SPECTRUM_REGIME?: rfSpectrumRegime, MAX_CHANNEL_BANDWIDTH_MHZ?: number, SPOT_BEAM_FOOTPRINT_AREA_KM2?: number, UNMODIFIED_DEVICE_PROTOCOL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=RFB.d.ts.map