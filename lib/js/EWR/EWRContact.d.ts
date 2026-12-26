import * as flatbuffers from 'flatbuffers';
import { EWRGeolocationFix, EWRGeolocationFixT } from './EWRGeolocationFix.js';
import { ThreatCategory } from './ThreatCategory.js';
/**
 * Structured ESM/ELINT contact detection.
 */
export declare class EWRContact implements flatbuffers.IUnpackableObject<EWRContactT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EWRContact;
    static getRootAsEWRContact(bb: flatbuffers.ByteBuffer, obj?: EWRContact): EWRContact;
    static getSizePrefixedRootAsEWRContact(bb: flatbuffers.ByteBuffer, obj?: EWRContact): EWRContact;
    /**
     * Detected emitter track identifier.
     */
    CONTACT_ID(): string | null;
    CONTACT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional matched $RFE emitter catalog CID.
     */
    MATCHED_RFE_CID(): string | null;
    MATCHED_RFE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Threat classification category.
     */
    CATEGORY(): ThreatCategory;
    /**
     * Measured center frequency in MHz.
     */
    FREQUENCY_MHZ(): number;
    /**
     * Measured received power in dBm.
     */
    RECEIVED_POWER_DBM(): number;
    /**
     * Bearing / azimuth in degrees true (0..360).
     */
    BEARING_DEG(): number;
    /**
     * Elevation angle in degrees (-90..90).
     */
    ELEVATION_DEG(): number;
    /**
     * Position of this contact's emitter. Absent when no fix was made.
     */
    GEOLOCATION_FIX(obj?: EWRGeolocationFix): EWRGeolocationFix | null;
    static startEWRContact(builder: flatbuffers.Builder): void;
    static addContactId(builder: flatbuffers.Builder, CONTACT_IDOffset: flatbuffers.Offset): void;
    static addMatchedRfeCid(builder: flatbuffers.Builder, MATCHED_RFE_CIDOffset: flatbuffers.Offset): void;
    static addCategory(builder: flatbuffers.Builder, CATEGORY: ThreatCategory): void;
    static addFrequencyMhz(builder: flatbuffers.Builder, FREQUENCY_MHZ: number): void;
    static addReceivedPowerDbm(builder: flatbuffers.Builder, RECEIVED_POWER_DBM: number): void;
    static addBearingDeg(builder: flatbuffers.Builder, BEARING_DEG: number): void;
    static addElevationDeg(builder: flatbuffers.Builder, ELEVATION_DEG: number): void;
    static addGeolocationFix(builder: flatbuffers.Builder, GEOLOCATION_FIXOffset: flatbuffers.Offset): void;
    static endEWRContact(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): EWRContactT;
    unpackTo(_o: EWRContactT): void;
}
export declare class EWRContactT implements flatbuffers.IGeneratedObject {
    CONTACT_ID: string | Uint8Array | null;
    MATCHED_RFE_CID: string | Uint8Array | null;
    CATEGORY: ThreatCategory;
    FREQUENCY_MHZ: number;
    RECEIVED_POWER_DBM: number;
    BEARING_DEG: number;
    ELEVATION_DEG: number;
    GEOLOCATION_FIX: EWRGeolocationFixT | null;
    constructor(CONTACT_ID?: string | Uint8Array | null, MATCHED_RFE_CID?: string | Uint8Array | null, CATEGORY?: ThreatCategory, FREQUENCY_MHZ?: number, RECEIVED_POWER_DBM?: number, BEARING_DEG?: number, ELEVATION_DEG?: number, GEOLOCATION_FIX?: EWRGeolocationFixT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EWRContact.d.ts.map