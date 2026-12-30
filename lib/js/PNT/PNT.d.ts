import * as flatbuffers from 'flatbuffers';
import { pntFixAvailability } from './pntFixAvailability.js';
import { pntGnssStatus } from './pntGnssStatus.js';
import { pntSourceType } from './pntSourceType.js';
import { pntTwilightPhase } from './pntTwilightPhase.js';
/**
 * Alternative-PNT Navigation Fix
 */
export declare class PNT implements flatbuffers.IUnpackableObject<PNTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PNT;
    static getRootAsPNT(bb: flatbuffers.ByteBuffer, obj?: PNT): PNT;
    static getSizePrefixedRootAsPNT(bb: flatbuffers.ByteBuffer, obj?: PNT): PNT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier of the fix.
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Entity or platform that carries the navigation sensor.
     */
    PLATFORM_ID(): string | null;
    PLATFORM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Navigation sensor that made the fix, e.g. the identifier of a SkyPASS unit.
     */
    SENSOR_ID(): string | null;
    SENSOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Instant of the fix, ISO 8601 UTC.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What the fix rests on.
     */
    SOURCE_TYPE(): pntSourceType;
    /**
     * The sources of a FUSED fix. Absent for a fix with one source.
     */
    CONTRIBUTING_SOURCES(index: number): pntSourceType | null;
    contributingSourcesLength(): number;
    contributingSourcesArray(): Int8Array | null;
    /**
     * Whether the source gave a usable fix.
     */
    AVAILABILITY(): pntFixAvailability;
    /**
     * State of GNSS at the platform at EPOCH.
     */
    GNSS_STATUS(): pntGnssStatus;
    /**
     * Geodetic latitude on WGS-84, or latitude on CENTRAL_BODY in
     * REFERENCE_FRAME, deg, north positive.
     */
    LATITUDE_DEG(): number;
    /**
     * Longitude, deg, east positive.
     */
    LONGITUDE_DEG(): number;
    /**
     * Height above the reference surface of REFERENCE_FRAME (the WGS-84
     * ellipsoid on Earth), m.
     */
    ALTITUDE_M(): number;
    /**
     * Horizontal position error, 1 sigma, m.
     */
    HORIZONTAL_POS_SIGMA_M(): number;
    /**
     * Vertical position error, 1 sigma, m.
     */
    VERTICAL_POS_SIGMA_M(): number;
    /**
     * True heading, clockwise from north, 0 to 360 deg.
     */
    HEADING_DEG(): number;
    /**
     * Heading error, 1 sigma, deg.
     */
    HEADING_SIGMA_DEG(): number;
    /**
     * Pitch, deg, nose up positive.
     */
    PITCH_DEG(): number;
    /**
     * Pitch error, 1 sigma, deg.
     */
    PITCH_SIGMA_DEG(): number;
    /**
     * Roll, deg, right side down positive.
     */
    ROLL_DEG(): number;
    /**
     * Roll error, 1 sigma, deg.
     */
    ROLL_SIGMA_DEG(): number;
    /**
     * Time the source took to reach a valid fix, s.
     */
    TIME_TO_FIX_S(): number;
    /**
     * Elevation of the Sun at the platform at EPOCH, deg, negative below the
     * horizon.
     */
    SUN_ELEVATION_DEG(): number;
    /**
     * Elevation of the Moon at the platform at EPOCH, deg, negative below the
     * horizon.
     */
    MOON_ELEVATION_DEG(): number;
    /**
     * Illuminated fraction of the Moon's disc, 0-1.
     */
    MOON_ILLUMINATION_FRACTION(): number;
    /**
     * Light of the sky at EPOCH.
     */
    TWILIGHT_PHASE(): pntTwilightPhase;
    /**
     * Fraction of the whole sky covered by cloud, 0-1.
     */
    CLOUD_COVER_FRACTION(): number;
    /**
     * Body the position is on, e.g. "MOON", "MARS". Empty = Earth.
     */
    CENTRAL_BODY(): string | null;
    CENTRAL_BODY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Frame of the position, e.g. "WGS84", "MOON_ME". Empty = WGS84 on Earth,
     * not stated on another body.
     */
    REFERENCE_FRAME(): string | null;
    REFERENCE_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Confidence in the fix, 0-1, as the source states it.
     */
    CONFIDENCE(): number;
    /**
     * Where the fix comes from: the system, data set or publication.
     */
    PROVENANCE_SOURCE(): string | null;
    PROVENANCE_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPNT(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addPlatformId(builder: flatbuffers.Builder, PLATFORM_IDOffset: flatbuffers.Offset): void;
    static addSensorId(builder: flatbuffers.Builder, SENSOR_IDOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addSourceType(builder: flatbuffers.Builder, SOURCE_TYPE: pntSourceType): void;
    static addContributingSources(builder: flatbuffers.Builder, CONTRIBUTING_SOURCESOffset: flatbuffers.Offset): void;
    static createContributingSourcesVector(builder: flatbuffers.Builder, data: pntSourceType[]): flatbuffers.Offset;
    static startContributingSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAvailability(builder: flatbuffers.Builder, AVAILABILITY: pntFixAvailability): void;
    static addGnssStatus(builder: flatbuffers.Builder, GNSS_STATUS: pntGnssStatus): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_M: number): void;
    static addHorizontalPosSigmaM(builder: flatbuffers.Builder, HORIZONTAL_POS_SIGMA_M: number): void;
    static addVerticalPosSigmaM(builder: flatbuffers.Builder, VERTICAL_POS_SIGMA_M: number): void;
    static addHeadingDeg(builder: flatbuffers.Builder, HEADING_DEG: number): void;
    static addHeadingSigmaDeg(builder: flatbuffers.Builder, HEADING_SIGMA_DEG: number): void;
    static addPitchDeg(builder: flatbuffers.Builder, PITCH_DEG: number): void;
    static addPitchSigmaDeg(builder: flatbuffers.Builder, PITCH_SIGMA_DEG: number): void;
    static addRollDeg(builder: flatbuffers.Builder, ROLL_DEG: number): void;
    static addRollSigmaDeg(builder: flatbuffers.Builder, ROLL_SIGMA_DEG: number): void;
    static addTimeToFixS(builder: flatbuffers.Builder, TIME_TO_FIX_S: number): void;
    static addSunElevationDeg(builder: flatbuffers.Builder, SUN_ELEVATION_DEG: number): void;
    static addMoonElevationDeg(builder: flatbuffers.Builder, MOON_ELEVATION_DEG: number): void;
    static addMoonIlluminationFraction(builder: flatbuffers.Builder, MOON_ILLUMINATION_FRACTION: number): void;
    static addTwilightPhase(builder: flatbuffers.Builder, TWILIGHT_PHASE: pntTwilightPhase): void;
    static addCloudCoverFraction(builder: flatbuffers.Builder, CLOUD_COVER_FRACTION: number): void;
    static addCentralBody(builder: flatbuffers.Builder, CENTRAL_BODYOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCE: number): void;
    static addProvenanceSource(builder: flatbuffers.Builder, PROVENANCE_SOURCEOffset: flatbuffers.Offset): void;
    static endPNT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPNTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPNTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createPNT(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, PLATFORM_IDOffset: flatbuffers.Offset, SENSOR_IDOffset: flatbuffers.Offset, EPOCHOffset: flatbuffers.Offset, SOURCE_TYPE: pntSourceType, CONTRIBUTING_SOURCESOffset: flatbuffers.Offset, AVAILABILITY: pntFixAvailability, GNSS_STATUS: pntGnssStatus, LATITUDE_DEG: number, LONGITUDE_DEG: number, ALTITUDE_M: number, HORIZONTAL_POS_SIGMA_M: number, VERTICAL_POS_SIGMA_M: number, HEADING_DEG: number, HEADING_SIGMA_DEG: number, PITCH_DEG: number, PITCH_SIGMA_DEG: number, ROLL_DEG: number, ROLL_SIGMA_DEG: number, TIME_TO_FIX_S: number, SUN_ELEVATION_DEG: number, MOON_ELEVATION_DEG: number, MOON_ILLUMINATION_FRACTION: number, TWILIGHT_PHASE: pntTwilightPhase, CLOUD_COVER_FRACTION: number, CENTRAL_BODYOffset: flatbuffers.Offset, REFERENCE_FRAMEOffset: flatbuffers.Offset, CONFIDENCE: number, PROVENANCE_SOURCEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PNTT;
    unpackTo(_o: PNTT): void;
}
export declare class PNTT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    PLATFORM_ID: string | Uint8Array | null;
    SENSOR_ID: string | Uint8Array | null;
    EPOCH: string | Uint8Array | null;
    SOURCE_TYPE: pntSourceType;
    CONTRIBUTING_SOURCES: (pntSourceType)[];
    AVAILABILITY: pntFixAvailability;
    GNSS_STATUS: pntGnssStatus;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    ALTITUDE_M: number;
    HORIZONTAL_POS_SIGMA_M: number;
    VERTICAL_POS_SIGMA_M: number;
    HEADING_DEG: number;
    HEADING_SIGMA_DEG: number;
    PITCH_DEG: number;
    PITCH_SIGMA_DEG: number;
    ROLL_DEG: number;
    ROLL_SIGMA_DEG: number;
    TIME_TO_FIX_S: number;
    SUN_ELEVATION_DEG: number;
    MOON_ELEVATION_DEG: number;
    MOON_ILLUMINATION_FRACTION: number;
    TWILIGHT_PHASE: pntTwilightPhase;
    CLOUD_COVER_FRACTION: number;
    CENTRAL_BODY: string | Uint8Array | null;
    REFERENCE_FRAME: string | Uint8Array | null;
    CONFIDENCE: number;
    PROVENANCE_SOURCE: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, PLATFORM_ID?: string | Uint8Array | null, SENSOR_ID?: string | Uint8Array | null, EPOCH?: string | Uint8Array | null, SOURCE_TYPE?: pntSourceType, CONTRIBUTING_SOURCES?: (pntSourceType)[], AVAILABILITY?: pntFixAvailability, GNSS_STATUS?: pntGnssStatus, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, ALTITUDE_M?: number, HORIZONTAL_POS_SIGMA_M?: number, VERTICAL_POS_SIGMA_M?: number, HEADING_DEG?: number, HEADING_SIGMA_DEG?: number, PITCH_DEG?: number, PITCH_SIGMA_DEG?: number, ROLL_DEG?: number, ROLL_SIGMA_DEG?: number, TIME_TO_FIX_S?: number, SUN_ELEVATION_DEG?: number, MOON_ELEVATION_DEG?: number, MOON_ILLUMINATION_FRACTION?: number, TWILIGHT_PHASE?: pntTwilightPhase, CLOUD_COVER_FRACTION?: number, CENTRAL_BODY?: string | Uint8Array | null, REFERENCE_FRAME?: string | Uint8Array | null, CONFIDENCE?: number, PROVENANCE_SOURCE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PNT.d.ts.map