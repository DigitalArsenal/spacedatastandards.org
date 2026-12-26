import * as flatbuffers from 'flatbuffers';
import { linkCategory } from './linkCategory.js';
import { linkCondition } from './linkCondition.js';
import { linkServiceClass } from './linkServiceClass.js';
import { linkSignalContent } from './linkSignalContent.js';
/**
 * Link Status
 */
export declare class LKS implements flatbuffers.IUnpackableObject<LKST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LKS;
    static getRootAsLKS(bb: flatbuffers.ByteBuffer, obj?: LKS): LKS;
    static getSizePrefixedRootAsLKS(bb: flatbuffers.ByteBuffer, obj?: LKS): LKS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First endpoint on-orbit identifier
     */
    ID_ON_ORBIT1(): string | null;
    ID_ON_ORBIT1(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First endpoint satellite catalog number
     */
    SAT_NO1(): number;
    /**
     * Second endpoint on-orbit identifier
     */
    ID_ON_ORBIT2(): string | null;
    ID_ON_ORBIT2(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Second endpoint satellite catalog number
     */
    SAT_NO2(): number;
    /**
     * Constellation name
     */
    CONSTELLATION(): string | null;
    CONSTELLATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Link name or identifier
     */
    LINK_NAME(): string | null;
    LINK_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Link type
     */
    LINK_TYPE(): linkCategory;
    /**
     * Link state
     */
    LINK_STATE(): linkCondition;
    /**
     * RF band
     */
    BAND(): string | null;
    BAND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Link start time (ISO 8601)
     */
    LINK_START_TIME(): string | null;
    LINK_START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Link stop time (ISO 8601)
     */
    LINK_STOP_TIME(): string | null;
    LINK_STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First endpoint beam identifier
     */
    ID_BEAM1(): string | null;
    ID_BEAM1(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First endpoint name
     */
    END_POINT1_NAME(): string | null;
    END_POINT1_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First endpoint latitude (degrees)
     */
    END_POINT1_LAT(): number;
    /**
     * First endpoint longitude (degrees)
     */
    END_POINT1_LON(): number;
    /**
     * Second endpoint beam identifier
     */
    ID_BEAM2(): string | null;
    ID_BEAM2(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Second endpoint name
     */
    END_POINT2_NAME(): string | null;
    END_POINT2_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Second endpoint latitude (degrees)
     */
    END_POINT2_LAT(): number;
    /**
     * Second endpoint longitude (degrees)
     */
    END_POINT2_LON(): number;
    /**
     * Data rate from endpoint 1 to 2 (Mbps)
     */
    DATA_RATE1_TO2(): number;
    /**
     * Data rate from endpoint 2 to 1 (Mbps)
     */
    DATA_RATE2_TO1(): number;
    /**
     * System capability status
     */
    SYS_CAP(): string | null;
    SYS_CAP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Operational capability status
     */
    OPS_CAP(): string | null;
    OPS_CAP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What the signal from endpoint 1 to 2 carries. For a ground link endpoint 1
     * is the ground antenna, so this is the uplink.
     */
    SIGNAL_TYPE1_TO2(): linkSignalContent;
    /**
     * What the signal from endpoint 2 to 1 carries (the downlink of a ground link)
     */
    SIGNAL_TYPE2_TO1(): linkSignalContent;
    /**
     * Carrier frequency from endpoint 1 to 2 (Hz); NaN when not stated
     */
    FREQUENCY1_TO2_HZ(): number;
    /**
     * Carrier frequency from endpoint 2 to 1 (Hz); NaN when not stated
     */
    FREQUENCY2_TO1_HZ(): number;
    /**
     * Power endpoint 1 transmits toward endpoint 2 (kW; DSN Now uplink power);
     * NaN when not stated
     */
    TRANSMIT_POWER1_TO2_KW(): number;
    /**
     * Power of the endpoint 2 signal as received at endpoint 1 (dBm; DSN Now
     * downlink power); NaN when not stated
     */
    RECEIVED_POWER2_TO1_DBM(): number;
    /**
     * Time at which LINK_STATE and the per-direction values of this record were
     * observed or reported (ISO 8601 UTC); for DSN Now, the dsn.xml snapshot
     * timestamp, the same value as $SEN.STATUS_TIME
     */
    STATUS_TIME(): string | null;
    STATUS_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Service whose traffic the link carries
     */
    SERVICE_CLASS(): linkServiceClass;
    /**
     * Catalog number of the satellite whose backhaul traffic this link takes over.
     * 0 means none, or not stated
     */
    OFFLOAD_SOURCE_NORAD_ID(): number;
    /**
     * Number of satellites that relay the traffic between its source and the gateway.
     * 0 means none, or not stated
     */
    RELAY_HOP_COUNT(): number;
    /**
     * Capacity of this link set aside for SERVICE_CLASS (bits per second); NaN when not stated
     */
    ALLOCATED_CAPACITY_BPS(): number;
    /**
     * Capacity of this link that nothing uses (bits per second); NaN when not stated
     */
    SPARE_CAPACITY_BPS(): number;
    /**
     * Which traffic yields first when capacity runs short: 1 is the highest priority and
     * yields last. 0 means not stated
     */
    PREEMPTION_PRIORITY(): number;
    /**
     * Power that a WPT_ENERGY_TRANSFER link transmits (W); NaN when not stated
     */
    WPT_BEAM_POWER_W(): number;
    /**
     * Direct-current power recovered at the receiver (W); NaN when not stated
     */
    WPT_RECOVERED_DC_W(): number;
    /**
     * True when the beam is locked onto the receiver's pilot signal. False means it is not,
     * or not stated
     */
    WPT_RETRODIRECTIVE_LOCKED(): boolean;
    /**
     * Stable entity key of the first endpoint when it is no spacecraft: an aircraft, ship or
     * vehicle. ID_ON_ORBIT1 and SAT_NO1 are then unset
     */
    ENTITY_ID1(): string | null;
    ENTITY_ID1(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable entity key of the second endpoint when it is no spacecraft
     */
    ENTITY_ID2(): string | null;
    ENTITY_ID2(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Wavelength of an optical link (nm); NaN when not stated
     */
    OPTICAL_WAVELENGTH_NM(): number;
    /**
     * Photons detected per second at the receiver; NaN when not stated
     */
    PHOTON_RATE_CPS(): number;
    /**
     * Quantum bit error rate, a fraction from 0 to 1; NaN when not stated
     */
    QBER(): number;
    /**
     * Rate of secret key after error correction and privacy amplification (bits per second);
     * NaN when not stated
     */
    SECRET_KEY_RATE_BPS(): number;
    /**
     * Diameter of the receiving telescope (m); NaN when not stated
     */
    OPTICAL_APERTURE_M(): number;
    static startLKS(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addIdOnOrbit1(builder: flatbuffers.Builder, ID_ON_ORBIT1Offset: flatbuffers.Offset): void;
    static addSatNo1(builder: flatbuffers.Builder, SAT_NO1: number): void;
    static addIdOnOrbit2(builder: flatbuffers.Builder, ID_ON_ORBIT2Offset: flatbuffers.Offset): void;
    static addSatNo2(builder: flatbuffers.Builder, SAT_NO2: number): void;
    static addConstellation(builder: flatbuffers.Builder, CONSTELLATIONOffset: flatbuffers.Offset): void;
    static addLinkName(builder: flatbuffers.Builder, LINK_NAMEOffset: flatbuffers.Offset): void;
    static addLinkType(builder: flatbuffers.Builder, LINK_TYPE: linkCategory): void;
    static addLinkState(builder: flatbuffers.Builder, LINK_STATE: linkCondition): void;
    static addBand(builder: flatbuffers.Builder, BANDOffset: flatbuffers.Offset): void;
    static addLinkStartTime(builder: flatbuffers.Builder, LINK_START_TIMEOffset: flatbuffers.Offset): void;
    static addLinkStopTime(builder: flatbuffers.Builder, LINK_STOP_TIMEOffset: flatbuffers.Offset): void;
    static addIdBeam1(builder: flatbuffers.Builder, ID_BEAM1Offset: flatbuffers.Offset): void;
    static addEndPoint1Name(builder: flatbuffers.Builder, END_POINT1_NAMEOffset: flatbuffers.Offset): void;
    static addEndPoint1Lat(builder: flatbuffers.Builder, END_POINT1_LAT: number): void;
    static addEndPoint1Lon(builder: flatbuffers.Builder, END_POINT1_LON: number): void;
    static addIdBeam2(builder: flatbuffers.Builder, ID_BEAM2Offset: flatbuffers.Offset): void;
    static addEndPoint2Name(builder: flatbuffers.Builder, END_POINT2_NAMEOffset: flatbuffers.Offset): void;
    static addEndPoint2Lat(builder: flatbuffers.Builder, END_POINT2_LAT: number): void;
    static addEndPoint2Lon(builder: flatbuffers.Builder, END_POINT2_LON: number): void;
    static addDataRate1To2(builder: flatbuffers.Builder, DATA_RATE1_TO2: number): void;
    static addDataRate2To1(builder: flatbuffers.Builder, DATA_RATE2_TO1: number): void;
    static addSysCap(builder: flatbuffers.Builder, SYS_CAPOffset: flatbuffers.Offset): void;
    static addOpsCap(builder: flatbuffers.Builder, OPS_CAPOffset: flatbuffers.Offset): void;
    static addSignalType1To2(builder: flatbuffers.Builder, SIGNAL_TYPE1_TO2: linkSignalContent): void;
    static addSignalType2To1(builder: flatbuffers.Builder, SIGNAL_TYPE2_TO1: linkSignalContent): void;
    static addFrequency1To2Hz(builder: flatbuffers.Builder, FREQUENCY1_TO2_HZ: number): void;
    static addFrequency2To1Hz(builder: flatbuffers.Builder, FREQUENCY2_TO1_HZ: number): void;
    static addTransmitPower1To2Kw(builder: flatbuffers.Builder, TRANSMIT_POWER1_TO2_KW: number): void;
    static addReceivedPower2To1Dbm(builder: flatbuffers.Builder, RECEIVED_POWER2_TO1_DBM: number): void;
    static addStatusTime(builder: flatbuffers.Builder, STATUS_TIMEOffset: flatbuffers.Offset): void;
    static addServiceClass(builder: flatbuffers.Builder, SERVICE_CLASS: linkServiceClass): void;
    static addOffloadSourceNoradId(builder: flatbuffers.Builder, OFFLOAD_SOURCE_NORAD_ID: number): void;
    static addRelayHopCount(builder: flatbuffers.Builder, RELAY_HOP_COUNT: number): void;
    static addAllocatedCapacityBps(builder: flatbuffers.Builder, ALLOCATED_CAPACITY_BPS: number): void;
    static addSpareCapacityBps(builder: flatbuffers.Builder, SPARE_CAPACITY_BPS: number): void;
    static addPreemptionPriority(builder: flatbuffers.Builder, PREEMPTION_PRIORITY: number): void;
    static addWptBeamPowerW(builder: flatbuffers.Builder, WPT_BEAM_POWER_W: number): void;
    static addWptRecoveredDcW(builder: flatbuffers.Builder, WPT_RECOVERED_DC_W: number): void;
    static addWptRetrodirectiveLocked(builder: flatbuffers.Builder, WPT_RETRODIRECTIVE_LOCKED: boolean): void;
    static addEntityId1(builder: flatbuffers.Builder, ENTITY_ID1Offset: flatbuffers.Offset): void;
    static addEntityId2(builder: flatbuffers.Builder, ENTITY_ID2Offset: flatbuffers.Offset): void;
    static addOpticalWavelengthNm(builder: flatbuffers.Builder, OPTICAL_WAVELENGTH_NM: number): void;
    static addPhotonRateCps(builder: flatbuffers.Builder, PHOTON_RATE_CPS: number): void;
    static addQber(builder: flatbuffers.Builder, QBER: number): void;
    static addSecretKeyRateBps(builder: flatbuffers.Builder, SECRET_KEY_RATE_BPS: number): void;
    static addOpticalApertureM(builder: flatbuffers.Builder, OPTICAL_APERTURE_M: number): void;
    static endLKS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishLKSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedLKSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createLKS(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, ID_ON_ORBIT1Offset: flatbuffers.Offset, SAT_NO1: number, ID_ON_ORBIT2Offset: flatbuffers.Offset, SAT_NO2: number, CONSTELLATIONOffset: flatbuffers.Offset, LINK_NAMEOffset: flatbuffers.Offset, LINK_TYPE: linkCategory, LINK_STATE: linkCondition, BANDOffset: flatbuffers.Offset, LINK_START_TIMEOffset: flatbuffers.Offset, LINK_STOP_TIMEOffset: flatbuffers.Offset, ID_BEAM1Offset: flatbuffers.Offset, END_POINT1_NAMEOffset: flatbuffers.Offset, END_POINT1_LAT: number, END_POINT1_LON: number, ID_BEAM2Offset: flatbuffers.Offset, END_POINT2_NAMEOffset: flatbuffers.Offset, END_POINT2_LAT: number, END_POINT2_LON: number, DATA_RATE1_TO2: number, DATA_RATE2_TO1: number, SYS_CAPOffset: flatbuffers.Offset, OPS_CAPOffset: flatbuffers.Offset, SIGNAL_TYPE1_TO2: linkSignalContent, SIGNAL_TYPE2_TO1: linkSignalContent, FREQUENCY1_TO2_HZ: number, FREQUENCY2_TO1_HZ: number, TRANSMIT_POWER1_TO2_KW: number, RECEIVED_POWER2_TO1_DBM: number, STATUS_TIMEOffset: flatbuffers.Offset, SERVICE_CLASS: linkServiceClass, OFFLOAD_SOURCE_NORAD_ID: number, RELAY_HOP_COUNT: number, ALLOCATED_CAPACITY_BPS: number, SPARE_CAPACITY_BPS: number, PREEMPTION_PRIORITY: number, WPT_BEAM_POWER_W: number, WPT_RECOVERED_DC_W: number, WPT_RETRODIRECTIVE_LOCKED: boolean, ENTITY_ID1Offset: flatbuffers.Offset, ENTITY_ID2Offset: flatbuffers.Offset, OPTICAL_WAVELENGTH_NM: number, PHOTON_RATE_CPS: number, QBER: number, SECRET_KEY_RATE_BPS: number, OPTICAL_APERTURE_M: number): flatbuffers.Offset;
    unpack(): LKST;
    unpackTo(_o: LKST): void;
}
export declare class LKST implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    ID_ON_ORBIT1: string | Uint8Array | null;
    SAT_NO1: number;
    ID_ON_ORBIT2: string | Uint8Array | null;
    SAT_NO2: number;
    CONSTELLATION: string | Uint8Array | null;
    LINK_NAME: string | Uint8Array | null;
    LINK_TYPE: linkCategory;
    LINK_STATE: linkCondition;
    BAND: string | Uint8Array | null;
    LINK_START_TIME: string | Uint8Array | null;
    LINK_STOP_TIME: string | Uint8Array | null;
    ID_BEAM1: string | Uint8Array | null;
    END_POINT1_NAME: string | Uint8Array | null;
    END_POINT1_LAT: number;
    END_POINT1_LON: number;
    ID_BEAM2: string | Uint8Array | null;
    END_POINT2_NAME: string | Uint8Array | null;
    END_POINT2_LAT: number;
    END_POINT2_LON: number;
    DATA_RATE1_TO2: number;
    DATA_RATE2_TO1: number;
    SYS_CAP: string | Uint8Array | null;
    OPS_CAP: string | Uint8Array | null;
    SIGNAL_TYPE1_TO2: linkSignalContent;
    SIGNAL_TYPE2_TO1: linkSignalContent;
    FREQUENCY1_TO2_HZ: number;
    FREQUENCY2_TO1_HZ: number;
    TRANSMIT_POWER1_TO2_KW: number;
    RECEIVED_POWER2_TO1_DBM: number;
    STATUS_TIME: string | Uint8Array | null;
    SERVICE_CLASS: linkServiceClass;
    OFFLOAD_SOURCE_NORAD_ID: number;
    RELAY_HOP_COUNT: number;
    ALLOCATED_CAPACITY_BPS: number;
    SPARE_CAPACITY_BPS: number;
    PREEMPTION_PRIORITY: number;
    WPT_BEAM_POWER_W: number;
    WPT_RECOVERED_DC_W: number;
    WPT_RETRODIRECTIVE_LOCKED: boolean;
    ENTITY_ID1: string | Uint8Array | null;
    ENTITY_ID2: string | Uint8Array | null;
    OPTICAL_WAVELENGTH_NM: number;
    PHOTON_RATE_CPS: number;
    QBER: number;
    SECRET_KEY_RATE_BPS: number;
    OPTICAL_APERTURE_M: number;
    constructor(ID?: string | Uint8Array | null, ID_ON_ORBIT1?: string | Uint8Array | null, SAT_NO1?: number, ID_ON_ORBIT2?: string | Uint8Array | null, SAT_NO2?: number, CONSTELLATION?: string | Uint8Array | null, LINK_NAME?: string | Uint8Array | null, LINK_TYPE?: linkCategory, LINK_STATE?: linkCondition, BAND?: string | Uint8Array | null, LINK_START_TIME?: string | Uint8Array | null, LINK_STOP_TIME?: string | Uint8Array | null, ID_BEAM1?: string | Uint8Array | null, END_POINT1_NAME?: string | Uint8Array | null, END_POINT1_LAT?: number, END_POINT1_LON?: number, ID_BEAM2?: string | Uint8Array | null, END_POINT2_NAME?: string | Uint8Array | null, END_POINT2_LAT?: number, END_POINT2_LON?: number, DATA_RATE1_TO2?: number, DATA_RATE2_TO1?: number, SYS_CAP?: string | Uint8Array | null, OPS_CAP?: string | Uint8Array | null, SIGNAL_TYPE1_TO2?: linkSignalContent, SIGNAL_TYPE2_TO1?: linkSignalContent, FREQUENCY1_TO2_HZ?: number, FREQUENCY2_TO1_HZ?: number, TRANSMIT_POWER1_TO2_KW?: number, RECEIVED_POWER2_TO1_DBM?: number, STATUS_TIME?: string | Uint8Array | null, SERVICE_CLASS?: linkServiceClass, OFFLOAD_SOURCE_NORAD_ID?: number, RELAY_HOP_COUNT?: number, ALLOCATED_CAPACITY_BPS?: number, SPARE_CAPACITY_BPS?: number, PREEMPTION_PRIORITY?: number, WPT_BEAM_POWER_W?: number, WPT_RECOVERED_DC_W?: number, WPT_RETRODIRECTIVE_LOCKED?: boolean, ENTITY_ID1?: string | Uint8Array | null, ENTITY_ID2?: string | Uint8Array | null, OPTICAL_WAVELENGTH_NM?: number, PHOTON_RATE_CPS?: number, QBER?: number, SECRET_KEY_RATE_BPS?: number, OPTICAL_APERTURE_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LKS.d.ts.map