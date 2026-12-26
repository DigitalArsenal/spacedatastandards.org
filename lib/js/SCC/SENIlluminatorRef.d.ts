import * as flatbuffers from 'flatbuffers';
import { senIlluminatorKind } from './senIlluminatorKind.js';
/**
 * A transmitter the sensor does not control, whose signal lights its targets.
 */
export declare class SENIlluminatorRef implements flatbuffers.IUnpackableObject<SENIlluminatorRefT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SENIlluminatorRef;
    static getRootAsSENIlluminatorRef(bb: flatbuffers.ByteBuffer, obj?: SENIlluminatorRef): SENIlluminatorRef;
    static getSizePrefixedRootAsSENIlluminatorRef(bb: flatbuffers.ByteBuffer, obj?: SENIlluminatorRef): SENIlluminatorRef;
    /**
     * Identifier that $RDO.ILLUMINATOR_ID repeats
     */
    ILLUMINATOR_ID(): string | null;
    ILLUMINATOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What kind of transmitter it is
     */
    KIND(): senIlluminatorKind;
    /**
     * Center frequency of the signal used, MHz; NaN means not stated
     */
    CENTER_FREQ_MHZ(): number;
    /**
     * Bandwidth of the signal used, MHz; NaN means not stated
     */
    BANDWIDTH_MHZ(): number;
    /**
     * Geodetic latitude of a transmitter on the ground, WGS-84 degrees north. NaN means not stated or on a satellite
     */
    LATITUDE_DEG(): number;
    /**
     * Geodetic longitude of a transmitter on the ground, WGS-84 degrees east. NaN means not stated or on a satellite
     */
    LONGITUDE_DEG(): number;
    /**
     * Height of the antenna of a transmitter on the ground above WGS-84, m. NaN means not stated or on a satellite
     */
    ALTITUDE_M(): number;
    /**
     * Effective isotropic radiated power, dBW; NaN means not stated
     */
    EIRP_DBW(): number;
    /**
     * Catalog number of the satellite that transmits. 0 means not a satellite, or not stated
     */
    NORAD_CAT_ID(): number;
    static startSENIlluminatorRef(builder: flatbuffers.Builder): void;
    static addIlluminatorId(builder: flatbuffers.Builder, ILLUMINATOR_IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: senIlluminatorKind): void;
    static addCenterFreqMhz(builder: flatbuffers.Builder, CENTER_FREQ_MHZ: number): void;
    static addBandwidthMhz(builder: flatbuffers.Builder, BANDWIDTH_MHZ: number): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_M: number): void;
    static addEirpDbw(builder: flatbuffers.Builder, EIRP_DBW: number): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static endSENIlluminatorRef(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSENIlluminatorRef(builder: flatbuffers.Builder, ILLUMINATOR_IDOffset: flatbuffers.Offset, KIND: senIlluminatorKind, CENTER_FREQ_MHZ: number, BANDWIDTH_MHZ: number, LATITUDE_DEG: number, LONGITUDE_DEG: number, ALTITUDE_M: number, EIRP_DBW: number, NORAD_CAT_ID: number): flatbuffers.Offset;
    unpack(): SENIlluminatorRefT;
    unpackTo(_o: SENIlluminatorRefT): void;
}
export declare class SENIlluminatorRefT implements flatbuffers.IGeneratedObject {
    ILLUMINATOR_ID: string | Uint8Array | null;
    KIND: senIlluminatorKind;
    CENTER_FREQ_MHZ: number;
    BANDWIDTH_MHZ: number;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    ALTITUDE_M: number;
    EIRP_DBW: number;
    NORAD_CAT_ID: number;
    constructor(ILLUMINATOR_ID?: string | Uint8Array | null, KIND?: senIlluminatorKind, CENTER_FREQ_MHZ?: number, BANDWIDTH_MHZ?: number, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, ALTITUDE_M?: number, EIRP_DBW?: number, NORAD_CAT_ID?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SENIlluminatorRef.d.ts.map