import * as flatbuffers from 'flatbuffers';
import { wxaCertainty } from './wxaCertainty.js';
import { wxaHazardKind } from './wxaHazardKind.js';
import { wxaMessageType } from './wxaMessageType.js';
import { wxaSeverity } from './wxaSeverity.js';
import { wxaStatus } from './wxaStatus.js';
import { wxaUrgency } from './wxaUrgency.js';
/**
 * Weather Alert / Advisory - official meteorological or hydrological alert
 * with polygon geometry, 3D jump target, linked volumetric/flood CIDs, and
 * provenance.
 */
export declare class WXA implements flatbuffers.IUnpackableObject<WXAT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WXA;
    static getRootAsWXA(bb: flatbuffers.ByteBuffer, obj?: WXA): WXA;
    static getSizePrefixedRootAsWXA(bb: flatbuffers.ByteBuffer, obj?: WXA): WXA;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique alert URN or identifier assigned by the CAP/NWS issuer.
     */
    ALERT_ID(): string;
    ALERT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Issuer identifier (e.g. CAP sender email/URI or WFO identifier).
     */
    SENDER_ID(): string | null;
    SENDER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable issuing office name (e.g. "NWS Birmingham AL").
     */
    SENDER_NAME(): string | null;
    SENDER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Official event label (e.g. "Tornado Warning", "Flash Flood Warning").
     */
    EVENT(): string | null;
    EVENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Normalized hazard category.
     */
    HAZARD_KIND(): wxaHazardKind;
    /**
     * CAP v1.2 severity.
     */
    SEVERITY(): wxaSeverity;
    /**
     * CAP v1.2 urgency.
     */
    URGENCY(): wxaUrgency;
    /**
     * CAP v1.2 certainty.
     */
    CERTAINTY(): wxaCertainty;
    /**
     * CAP v1.2 message status.
     */
    STATUS(): wxaStatus;
    /**
     * CAP v1.2 message type.
     */
    MESSAGE_TYPE(): wxaMessageType;
    /**
     * Short headline summarizing the alert.
     */
    HEADLINE(): string | null;
    HEADLINE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Full official alert narrative text.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Recommended protective action / safety instructions.
     */
    INSTRUCTION(): string | null;
    INSTRUCTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable geographic area description.
     */
    AREA_DESC(): string | null;
    AREA_DESC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time the alert was sent/issued by the authority, Unix milliseconds UTC.
     */
    SENT_TIME_MS(): bigint;
    /**
     * Time the alert became effective, Unix milliseconds UTC.
     */
    EFFECTIVE_TIME_MS(): bigint;
    /**
     * Expected onset time of the hazard, Unix milliseconds UTC; 0 when unstated.
     */
    ONSET_TIME_MS(): bigint;
    /**
     * Time the alert expires, Unix milliseconds UTC.
     */
    EXPIRES_TIME_MS(): bigint;
    /**
     * Time this record became available / was retrieved from the upstream
     * origin, Unix milliseconds UTC.
     */
    RETRIEVED_AT(): bigint;
    /**
     * Geodetic latitude of the warning centroid / 3D jump target, degrees north.
     */
    CENTROID_LAT_DEG(): number;
    /**
     * Geodetic longitude of the warning centroid / 3D jump target, degrees east.
     */
    CENTROID_LON_DEG(): number;
    /**
     * Terrain or target reference altitude at the centroid, metres above WGS84
     * ellipsoid / MSL.
     */
    CENTROID_ALT_M(): number;
    /**
     * Recommended camera viewing altitude for 3D jump-to-alert framing, metres.
     */
    RECOMMENDED_CAMERA_ALT_M(): number;
    /**
     * Peak radar reflectivity associated with the alerted cell, dBZ. NaN when
     * absent.
     */
    MAX_REFLECTIVITY_DBZ(): number;
    /**
     * Peak mesocyclone / Doppler azimuthal rotation shear, s^-1. NaN when
     * absent.
     */
    ROTATION_SHEAR_S1(): number;
    /**
     * NWS Impact-Based Warning tornado damage threat tag (e.g. "CONSIDERABLE",
     * "CATASTROPHIC"); empty when absent.
     */
    TORNADO_DAMAGE_THREAT(): string | null;
    TORNADO_DAMAGE_THREAT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Estimated Enhanced Fujita scale rating (0..5); -1 when absent or not
     * applicable.
     */
    EF_SCALE_EST(): number;
    /**
     * Associated cloud-base height above ground level, metres. NaN when absent.
     */
    CLOUD_BASE_M(): number;
    /**
     * Peak modeled or observed flood inundation depth above terrain, metres.
     * NaN when absent.
     */
    FLOOD_DEPTH_MAX_M(): number;
    /**
     * Content identifier (IPFS CID) of the linked 3D Tiles 2.0 volumetric
     * weather tileset (`$WXF` voxel volume); empty when absent.
     */
    WXF_TILESET_CID(): string | null;
    WXF_TILESET_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Content identifier (IPFS CID) of the linked 3D flash-flood inundation
     * water-surface mesh; empty when absent.
     */
    FLOOD_MESH_CID(): string | null;
    FLOOD_MESH_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Upstream publisher identifier (e.g. "api.weather.gov").
     */
    ORIGIN_ID(): string | null;
    ORIGIN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Upstream URL the alert was retrieved from.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * URL of the licence or public-domain terms applicable to the alert.
     */
    LICENSE_URL(): string | null;
    LICENSE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Attribution / citation string requested by the upstream authority.
     */
    CITATION(): string | null;
    CITATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Peer identifier of the SDN node that ingested and published this record.
     */
    PRODUCER_PEER_ID(): string | null;
    PRODUCER_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Warning polygon exterior ring vertex longitudes, degrees east (parallel
     * with POLYGON_LAT_DEG).
     */
    POLYGON_LON_DEG(index: number): number | null;
    polygonLonDegLength(): number;
    polygonLonDegArray(): Float64Array | null;
    /**
     * Warning polygon exterior ring vertex latitudes, degrees north (parallel
     * with POLYGON_LON_DEG).
     */
    POLYGON_LAT_DEG(index: number): number | null;
    polygonLatDegLength(): number;
    polygonLatDegArray(): Float64Array | null;
    /**
     * FIPS / SAME county or parish geocodes targeted by the alert.
     */
    SAME_CODES(index: number): string;
    SAME_CODES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sameCodesLength(): number;
    /**
     * NWS Universal Geographic Codes (UGC) targeted by the alert.
     */
    UGC_CODES(index: number): string;
    UGC_CODES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    ugcCodesLength(): number;
    static startWXA(builder: flatbuffers.Builder): void;
    static addAlertId(builder: flatbuffers.Builder, ALERT_IDOffset: flatbuffers.Offset): void;
    static addSenderId(builder: flatbuffers.Builder, SENDER_IDOffset: flatbuffers.Offset): void;
    static addSenderName(builder: flatbuffers.Builder, SENDER_NAMEOffset: flatbuffers.Offset): void;
    static addEvent(builder: flatbuffers.Builder, EVENTOffset: flatbuffers.Offset): void;
    static addHazardKind(builder: flatbuffers.Builder, HAZARD_KIND: wxaHazardKind): void;
    static addSeverity(builder: flatbuffers.Builder, SEVERITY: wxaSeverity): void;
    static addUrgency(builder: flatbuffers.Builder, URGENCY: wxaUrgency): void;
    static addCertainty(builder: flatbuffers.Builder, CERTAINTY: wxaCertainty): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: wxaStatus): void;
    static addMessageType(builder: flatbuffers.Builder, MESSAGE_TYPE: wxaMessageType): void;
    static addHeadline(builder: flatbuffers.Builder, HEADLINEOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addInstruction(builder: flatbuffers.Builder, INSTRUCTIONOffset: flatbuffers.Offset): void;
    static addAreaDesc(builder: flatbuffers.Builder, AREA_DESCOffset: flatbuffers.Offset): void;
    static addSentTimeMs(builder: flatbuffers.Builder, SENT_TIME_MS: bigint): void;
    static addEffectiveTimeMs(builder: flatbuffers.Builder, EFFECTIVE_TIME_MS: bigint): void;
    static addOnsetTimeMs(builder: flatbuffers.Builder, ONSET_TIME_MS: bigint): void;
    static addExpiresTimeMs(builder: flatbuffers.Builder, EXPIRES_TIME_MS: bigint): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_AT: bigint): void;
    static addCentroidLatDeg(builder: flatbuffers.Builder, CENTROID_LAT_DEG: number): void;
    static addCentroidLonDeg(builder: flatbuffers.Builder, CENTROID_LON_DEG: number): void;
    static addCentroidAltM(builder: flatbuffers.Builder, CENTROID_ALT_M: number): void;
    static addRecommendedCameraAltM(builder: flatbuffers.Builder, RECOMMENDED_CAMERA_ALT_M: number): void;
    static addMaxReflectivityDbz(builder: flatbuffers.Builder, MAX_REFLECTIVITY_DBZ: number): void;
    static addRotationShearS1(builder: flatbuffers.Builder, ROTATION_SHEAR_S1: number): void;
    static addTornadoDamageThreat(builder: flatbuffers.Builder, TORNADO_DAMAGE_THREATOffset: flatbuffers.Offset): void;
    static addEfScaleEst(builder: flatbuffers.Builder, EF_SCALE_EST: number): void;
    static addCloudBaseM(builder: flatbuffers.Builder, CLOUD_BASE_M: number): void;
    static addFloodDepthMaxM(builder: flatbuffers.Builder, FLOOD_DEPTH_MAX_M: number): void;
    static addWxfTilesetCid(builder: flatbuffers.Builder, WXF_TILESET_CIDOffset: flatbuffers.Offset): void;
    static addFloodMeshCid(builder: flatbuffers.Builder, FLOOD_MESH_CIDOffset: flatbuffers.Offset): void;
    static addOriginId(builder: flatbuffers.Builder, ORIGIN_IDOffset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addLicenseUrl(builder: flatbuffers.Builder, LICENSE_URLOffset: flatbuffers.Offset): void;
    static addCitation(builder: flatbuffers.Builder, CITATIONOffset: flatbuffers.Offset): void;
    static addProducerPeerId(builder: flatbuffers.Builder, PRODUCER_PEER_IDOffset: flatbuffers.Offset): void;
    static addPolygonLonDeg(builder: flatbuffers.Builder, POLYGON_LON_DEGOffset: flatbuffers.Offset): void;
    static createPolygonLonDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPolygonLonDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPolygonLonDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPolygonLatDeg(builder: flatbuffers.Builder, POLYGON_LAT_DEGOffset: flatbuffers.Offset): void;
    static createPolygonLatDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPolygonLatDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPolygonLatDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSameCodes(builder: flatbuffers.Builder, SAME_CODESOffset: flatbuffers.Offset): void;
    static createSameCodesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSameCodesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addUgcCodes(builder: flatbuffers.Builder, UGC_CODESOffset: flatbuffers.Offset): void;
    static createUgcCodesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startUgcCodesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endWXA(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishWXABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedWXABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createWXA(builder: flatbuffers.Builder, ALERT_IDOffset: flatbuffers.Offset, SENDER_IDOffset: flatbuffers.Offset, SENDER_NAMEOffset: flatbuffers.Offset, EVENTOffset: flatbuffers.Offset, HAZARD_KIND: wxaHazardKind, SEVERITY: wxaSeverity, URGENCY: wxaUrgency, CERTAINTY: wxaCertainty, STATUS: wxaStatus, MESSAGE_TYPE: wxaMessageType, HEADLINEOffset: flatbuffers.Offset, DESCRIPTIONOffset: flatbuffers.Offset, INSTRUCTIONOffset: flatbuffers.Offset, AREA_DESCOffset: flatbuffers.Offset, SENT_TIME_MS: bigint, EFFECTIVE_TIME_MS: bigint, ONSET_TIME_MS: bigint, EXPIRES_TIME_MS: bigint, RETRIEVED_AT: bigint, CENTROID_LAT_DEG: number, CENTROID_LON_DEG: number, CENTROID_ALT_M: number, RECOMMENDED_CAMERA_ALT_M: number, MAX_REFLECTIVITY_DBZ: number, ROTATION_SHEAR_S1: number, TORNADO_DAMAGE_THREATOffset: flatbuffers.Offset, EF_SCALE_EST: number, CLOUD_BASE_M: number, FLOOD_DEPTH_MAX_M: number, WXF_TILESET_CIDOffset: flatbuffers.Offset, FLOOD_MESH_CIDOffset: flatbuffers.Offset, ORIGIN_IDOffset: flatbuffers.Offset, SOURCE_URLOffset: flatbuffers.Offset, LICENSE_URLOffset: flatbuffers.Offset, CITATIONOffset: flatbuffers.Offset, PRODUCER_PEER_IDOffset: flatbuffers.Offset, POLYGON_LON_DEGOffset: flatbuffers.Offset, POLYGON_LAT_DEGOffset: flatbuffers.Offset, SAME_CODESOffset: flatbuffers.Offset, UGC_CODESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): WXAT;
    unpackTo(_o: WXAT): void;
}
export declare class WXAT implements flatbuffers.IGeneratedObject {
    ALERT_ID: string | Uint8Array | null;
    SENDER_ID: string | Uint8Array | null;
    SENDER_NAME: string | Uint8Array | null;
    EVENT: string | Uint8Array | null;
    HAZARD_KIND: wxaHazardKind;
    SEVERITY: wxaSeverity;
    URGENCY: wxaUrgency;
    CERTAINTY: wxaCertainty;
    STATUS: wxaStatus;
    MESSAGE_TYPE: wxaMessageType;
    HEADLINE: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    INSTRUCTION: string | Uint8Array | null;
    AREA_DESC: string | Uint8Array | null;
    SENT_TIME_MS: bigint;
    EFFECTIVE_TIME_MS: bigint;
    ONSET_TIME_MS: bigint;
    EXPIRES_TIME_MS: bigint;
    RETRIEVED_AT: bigint;
    CENTROID_LAT_DEG: number;
    CENTROID_LON_DEG: number;
    CENTROID_ALT_M: number;
    RECOMMENDED_CAMERA_ALT_M: number;
    MAX_REFLECTIVITY_DBZ: number;
    ROTATION_SHEAR_S1: number;
    TORNADO_DAMAGE_THREAT: string | Uint8Array | null;
    EF_SCALE_EST: number;
    CLOUD_BASE_M: number;
    FLOOD_DEPTH_MAX_M: number;
    WXF_TILESET_CID: string | Uint8Array | null;
    FLOOD_MESH_CID: string | Uint8Array | null;
    ORIGIN_ID: string | Uint8Array | null;
    SOURCE_URL: string | Uint8Array | null;
    LICENSE_URL: string | Uint8Array | null;
    CITATION: string | Uint8Array | null;
    PRODUCER_PEER_ID: string | Uint8Array | null;
    POLYGON_LON_DEG: (number)[];
    POLYGON_LAT_DEG: (number)[];
    SAME_CODES: (string)[];
    UGC_CODES: (string)[];
    constructor(ALERT_ID?: string | Uint8Array | null, SENDER_ID?: string | Uint8Array | null, SENDER_NAME?: string | Uint8Array | null, EVENT?: string | Uint8Array | null, HAZARD_KIND?: wxaHazardKind, SEVERITY?: wxaSeverity, URGENCY?: wxaUrgency, CERTAINTY?: wxaCertainty, STATUS?: wxaStatus, MESSAGE_TYPE?: wxaMessageType, HEADLINE?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, INSTRUCTION?: string | Uint8Array | null, AREA_DESC?: string | Uint8Array | null, SENT_TIME_MS?: bigint, EFFECTIVE_TIME_MS?: bigint, ONSET_TIME_MS?: bigint, EXPIRES_TIME_MS?: bigint, RETRIEVED_AT?: bigint, CENTROID_LAT_DEG?: number, CENTROID_LON_DEG?: number, CENTROID_ALT_M?: number, RECOMMENDED_CAMERA_ALT_M?: number, MAX_REFLECTIVITY_DBZ?: number, ROTATION_SHEAR_S1?: number, TORNADO_DAMAGE_THREAT?: string | Uint8Array | null, EF_SCALE_EST?: number, CLOUD_BASE_M?: number, FLOOD_DEPTH_MAX_M?: number, WXF_TILESET_CID?: string | Uint8Array | null, FLOOD_MESH_CID?: string | Uint8Array | null, ORIGIN_ID?: string | Uint8Array | null, SOURCE_URL?: string | Uint8Array | null, LICENSE_URL?: string | Uint8Array | null, CITATION?: string | Uint8Array | null, PRODUCER_PEER_ID?: string | Uint8Array | null, POLYGON_LON_DEG?: (number)[], POLYGON_LAT_DEG?: (number)[], SAME_CODES?: (string)[], UGC_CODES?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WXA.d.ts.map