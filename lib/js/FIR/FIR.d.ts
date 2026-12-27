import * as flatbuffers from 'flatbuffers';
import { firConfidenceClass } from './firConfidenceClass.js';
import { firDayNight } from './firDayNight.js';
import { firEventType } from './firEventType.js';
import { firInstrument } from './firInstrument.js';
/**
 * Surface Fire and Thermal Anomaly Detection
 */
export declare class FIR implements flatbuffers.IUnpackableObject<FIRT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): FIR;
    static getRootAsFIR(bb: flatbuffers.ByteBuffer, obj?: FIR): FIR;
    static getSizePrefixedRootAsFIR(bb: flatbuffers.ByteBuffer, obj?: FIR): FIR;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Who publishes the detection, e.g. "NASA LANCE FIRMS"
     */
    PROVIDER(): string | null;
    PROVIDER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Satellite that made it, e.g. "NOAA-20"
     */
    SATELLITE(): string | null;
    SATELLITE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Instrument that made it
     */
    INSTRUMENT(): firInstrument;
    /**
     * When the satellite passed (ISO 8601 UTC)
     */
    ACQ_EPOCH(): string | null;
    ACQ_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the publisher of this record read the source (ISO 8601 UTC)
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Center of the pixel, WGS-84 degrees north
     */
    LAT_DEG(): number;
    /**
     * Center of the pixel, WGS-84 degrees east
     */
    LON_DEG(): number;
    /**
     * Fire radiative power of the pixel, MW
     */
    FRP_MW(): number;
    /**
     * Brightness temperature in the channel that finds fires, near 4 micrometers, K
     */
    BRIGHTNESS_PRIMARY_K(): number;
    /**
     * Brightness temperature in the channel of the background, near 11 micrometers, K
     */
    BRIGHTNESS_SECONDARY_K(): number;
    /**
     * Confidence as a class
     */
    CONFIDENCE_CLASS(): firConfidenceClass;
    /**
     * Confidence in percent, 0 to 100
     */
    CONFIDENCE_PCT(): number;
    /**
     * By day or by night
     */
    DAY_NIGHT(): firDayNight;
    /**
     * Size of the pixel across the track, km
     */
    SCAN_KM(): number;
    /**
     * Size of the pixel along the track, km
     */
    TRACK_KM(): number;
    /**
     * What the source of heat is
     */
    EVENT_TYPE(): firEventType;
    /**
     * Collection and processing of the product as the source writes it, e.g. "2.0NRT"
     */
    PRODUCT_VERSION(): string | null;
    PRODUCT_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Address the detection was read from
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit that the provider asks for
     */
    ATTRIBUTION(): string | null;
    ATTRIBUTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifier of the $PVN that says how the record was made
     */
    PROVENANCE_ID(): string | null;
    PROVENANCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startFIR(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addProvider(builder: flatbuffers.Builder, PROVIDEROffset: flatbuffers.Offset): void;
    static addSatellite(builder: flatbuffers.Builder, SATELLITEOffset: flatbuffers.Offset): void;
    static addInstrument(builder: flatbuffers.Builder, INSTRUMENT: firInstrument): void;
    static addAcqEpoch(builder: flatbuffers.Builder, ACQ_EPOCHOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addLatDeg(builder: flatbuffers.Builder, LAT_DEG: number): void;
    static addLonDeg(builder: flatbuffers.Builder, LON_DEG: number): void;
    static addFrpMw(builder: flatbuffers.Builder, FRP_MW: number): void;
    static addBrightnessPrimaryK(builder: flatbuffers.Builder, BRIGHTNESS_PRIMARY_K: number): void;
    static addBrightnessSecondaryK(builder: flatbuffers.Builder, BRIGHTNESS_SECONDARY_K: number): void;
    static addConfidenceClass(builder: flatbuffers.Builder, CONFIDENCE_CLASS: firConfidenceClass): void;
    static addConfidencePct(builder: flatbuffers.Builder, CONFIDENCE_PCT: number): void;
    static addDayNight(builder: flatbuffers.Builder, DAY_NIGHT: firDayNight): void;
    static addScanKm(builder: flatbuffers.Builder, SCAN_KM: number): void;
    static addTrackKm(builder: flatbuffers.Builder, TRACK_KM: number): void;
    static addEventType(builder: flatbuffers.Builder, EVENT_TYPE: firEventType): void;
    static addProductVersion(builder: flatbuffers.Builder, PRODUCT_VERSIONOffset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addAttribution(builder: flatbuffers.Builder, ATTRIBUTIONOffset: flatbuffers.Offset): void;
    static addProvenanceId(builder: flatbuffers.Builder, PROVENANCE_IDOffset: flatbuffers.Offset): void;
    static endFIR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishFIRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedFIRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createFIR(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, PROVIDEROffset: flatbuffers.Offset, SATELLITEOffset: flatbuffers.Offset, INSTRUMENT: firInstrument, ACQ_EPOCHOffset: flatbuffers.Offset, RETRIEVED_ATOffset: flatbuffers.Offset, LAT_DEG: number, LON_DEG: number, FRP_MW: number, BRIGHTNESS_PRIMARY_K: number, BRIGHTNESS_SECONDARY_K: number, CONFIDENCE_CLASS: firConfidenceClass, CONFIDENCE_PCT: number, DAY_NIGHT: firDayNight, SCAN_KM: number, TRACK_KM: number, EVENT_TYPE: firEventType, PRODUCT_VERSIONOffset: flatbuffers.Offset, SOURCE_URLOffset: flatbuffers.Offset, ATTRIBUTIONOffset: flatbuffers.Offset, PROVENANCE_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): FIRT;
    unpackTo(_o: FIRT): void;
}
export declare class FIRT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    PROVIDER: string | Uint8Array | null;
    SATELLITE: string | Uint8Array | null;
    INSTRUMENT: firInstrument;
    ACQ_EPOCH: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    LAT_DEG: number;
    LON_DEG: number;
    FRP_MW: number;
    BRIGHTNESS_PRIMARY_K: number;
    BRIGHTNESS_SECONDARY_K: number;
    CONFIDENCE_CLASS: firConfidenceClass;
    CONFIDENCE_PCT: number;
    DAY_NIGHT: firDayNight;
    SCAN_KM: number;
    TRACK_KM: number;
    EVENT_TYPE: firEventType;
    PRODUCT_VERSION: string | Uint8Array | null;
    SOURCE_URL: string | Uint8Array | null;
    ATTRIBUTION: string | Uint8Array | null;
    PROVENANCE_ID: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, PROVIDER?: string | Uint8Array | null, SATELLITE?: string | Uint8Array | null, INSTRUMENT?: firInstrument, ACQ_EPOCH?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, LAT_DEG?: number, LON_DEG?: number, FRP_MW?: number, BRIGHTNESS_PRIMARY_K?: number, BRIGHTNESS_SECONDARY_K?: number, CONFIDENCE_CLASS?: firConfidenceClass, CONFIDENCE_PCT?: number, DAY_NIGHT?: firDayNight, SCAN_KM?: number, TRACK_KM?: number, EVENT_TYPE?: firEventType, PRODUCT_VERSION?: string | Uint8Array | null, SOURCE_URL?: string | Uint8Array | null, ATTRIBUTION?: string | Uint8Array | null, PROVENANCE_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=FIR.d.ts.map