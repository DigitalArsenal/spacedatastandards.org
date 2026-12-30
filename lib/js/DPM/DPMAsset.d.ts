import * as flatbuffers from 'flatbuffers';
import { DPMDensityCorrection, DPMDensityCorrectionT } from './DPMDensityCorrection.js';
import { DPMDerivedBuild, DPMDerivedBuildT } from './DPMDerivedBuild.js';
import { DPMRealismModel, DPMRealismModelT } from './DPMRealismModel.js';
import { PVN, PVNT } from './PVN.js';
import { SPW, SPWT } from './SPW.js';
import { dpmTransportKind } from './dpmTransportKind.js';
import { publicationAssetKind } from './publicationAssetKind.js';
/**
 * One immutable asset or provider-mediated query contract published for a
 * dataset update.
 */
export declare class DPMAsset implements flatbuffers.IUnpackableObject<DPMAssetT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DPMAsset;
    static getRootAsDPMAsset(bb: flatbuffers.ByteBuffer, obj?: DPMAsset): DPMAsset;
    static getSizePrefixedRootAsDPMAsset(bb: flatbuffers.ByteBuffer, obj?: DPMAsset): DPMAsset;
    /**
     * Asset role.
     */
    ASSET_KIND(): publicationAssetKind;
    /**
     * Transport profile for this asset. CONTENT_ADDRESS assets use CID and
     * MULTIFORMAT_ADDRESS. SDN_QUERY assets use TRANSPORT_PROTOCOL plus the
     * signed DPM query and root fields; they are not required to be published as
     * discoverable IPFS files.
     */
    TRANSPORT_KIND(): dpmTransportKind;
    /**
     * Optional IPFS CIDv1/multihash content identifier. This field is required
     * for CONTENT_ADDRESS assets and SHOULD be empty for SDN_QUERY assets whose
     * bytes are retrieved through a provider protocol.
     */
    CID(): string | null;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Multiformat address. For CONTENT_ADDRESS this is usually /ipfs/{CID}. For
     * SDN_QUERY this MAY be a provider peer multiaddr, relay hint, or empty when
     * provider routing is resolved from the DPM provider identity.
     */
    MULTIFORMAT_ADDRESS(): string | null;
    MULTIFORMAT_ADDRESS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * File name or logical artifact name.
     */
    FILE_NAME(): string | null;
    FILE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical publication/update partition identity for this asset. FILE_ID is
     * not a display filename; it is the stable identifier used everywhere this
     * update is referenced: PNMs, DPMs, assets, manifests, entitlements, query
     * requests, subscriber caches, replay, audit, and completeness proofs.
     * Example:
     * provider-slug:gp:OMM.fbs:2026-05-06T03:00:00Z.
     */
    FILE_ID(): string | null;
    FILE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Provider protocol name/version used to fetch this asset when
     * TRANSPORT_KIND is SDN_QUERY, e.g. /sdn/dataset-query/1.0.0. The protocol
     * response MUST be verifiable against DATA_ROOT, INDEXES, QUERY, and the
     * provider signature in this DPM.
     */
    TRANSPORT_PROTOCOL(): string | null;
    TRANSPORT_PROTOCOL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Byte length of the published object.
     */
    BYTE_LENGTH(): bigint;
    /**
     * SHA-256 hash of the exact published bytes, lowercase hex.
     */
    BYTE_SHA256(): string | null;
    BYTE_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Merkle root over canonical records in this asset, lowercase hex. For
     * provider-mediated query delivery, subscribers verify returned records and
     * proof paths against this root before importing data. The proof material is
     * carried by the provider query response, not by the DPM itself; this field
     * is the signed root that makes those proofs meaningful.
     */
    DATA_ROOT(): string | null;
    DATA_ROOT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SDS schema name for data artifacts, e.g. OMM.fbs, CAT.fbs, SPW.fbs.
     */
    SCHEMA_NAME(): string | null;
    SCHEMA_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Hash of the SDS schema used to encode this object.
     */
    SCHEMA_HASH(): string | null;
    SCHEMA_HASH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional content-key identifier for encrypted artifacts.
     */
    CONTENT_KEY_ID(): string | null;
    CONTENT_KEY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Highest record seq the asset covers (its as-of point), for CAR_ARCHIVE
     * assets of a FlatSQL feed; 0 when not applicable.
     */
    THROUGH_SEQ(): bigint;
    /**
     * The provenance of every record of this asset that carries none of its own
     * ($MOR records never do): stated once for the asset instead of in each
     * record. A record's own PROVENANCE, where its standard has one, governs that
     * record. Absent: the records state their own or have none.
     */
    RECORD_PROVENANCE(obj?: PVN): PVN | null;
    /**
     * The builder of the derived polynomial rows the asset's records carry
     * ($MOR WINDOWS), stated once for the asset. Absent: the asset's records
     * carry no derived rows, or a reader must ignore them. It holds for this
     * asset only: a reader sets it aside before reading another asset, and
     * judges compatibility by every field, never by a version string alone.
     */
    DERIVED_BUILD(obj?: DPMDerivedBuild): DPMDerivedBuild | null;
    /**
     * The covariance realism models the asset's records name by ID ($MOR
     * COV_REALISM_ID), each stated once with its population figures. IDs are
     * 1 or more and unique within the asset; a reader refuses a list that
     * repeats one.
     */
    COV_REALISM_MODELS(index: number, obj?: DPMRealismModel): DPMRealismModel | null;
    covRealismModelsLength(): number;
    /**
     * The daily space weather the asset's records fly under ($MOR
     * WEATHER_SOURCE RECORDS), stated once for the asset: exactly the
     * PERTURBATIONS.SPACE_WEATHER of each record's $OCM. One $SPW row per UTC
     * day, DATE ascending, no gap, from the day before the first day any of
     * those records is flown or was fitted through the last day. A record is
     * flown to the end of the last row's day and no further. Each row carries
     * DATE, F107_OBS, F107_OBS_CENTER81, AP_AVG and F107_DATA_TYPE; other SPW
     * fields unwritten. Records that need other rows belong to another asset.
     * Absent: no record of the asset reads daily rows.
     */
    SPACE_WEATHER(index: number, obj?: SPW): SPW | null;
    spaceWeatherLength(): number;
    /**
     * Source of SPACE_WEATHER, as $OCM PERTURBATIONS.SW_DATA_SOURCE.
     */
    SW_DATA_SOURCE(): string | null;
    SW_DATA_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Epoch of SPACE_WEATHER, as $OCM PERTURBATIONS.SW_DATA_EPOCH.
     */
    SW_DATA_EPOCH(): string | null;
    SW_DATA_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How SPACE_WEATHER is interpolated, as $OCM
     * PERTURBATIONS.SW_INTERP_METHOD.
     */
    SW_INTERP_METHOD(): string | null;
    SW_INTERP_METHOD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The density corrections the asset's records name by ID ($MOR
     * DENSITY_CORRECTION_ID), each stated once with its nodes. IDs are 1 or
     * more and unique within the asset; a reader refuses a list that repeats
     * one.
     */
    DENSITY_CORRECTIONS(index: number, obj?: DPMDensityCorrection): DPMDensityCorrection | null;
    densityCorrectionsLength(): number;
    static startDPMAsset(builder: flatbuffers.Builder): void;
    static addAssetKind(builder: flatbuffers.Builder, ASSET_KIND: publicationAssetKind): void;
    static addTransportKind(builder: flatbuffers.Builder, TRANSPORT_KIND: dpmTransportKind): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addMultiformatAddress(builder: flatbuffers.Builder, MULTIFORMAT_ADDRESSOffset: flatbuffers.Offset): void;
    static addFileName(builder: flatbuffers.Builder, FILE_NAMEOffset: flatbuffers.Offset): void;
    static addFileId(builder: flatbuffers.Builder, FILE_IDOffset: flatbuffers.Offset): void;
    static addTransportProtocol(builder: flatbuffers.Builder, TRANSPORT_PROTOCOLOffset: flatbuffers.Offset): void;
    static addByteLength(builder: flatbuffers.Builder, BYTE_LENGTH: bigint): void;
    static addByteSha256(builder: flatbuffers.Builder, BYTE_SHA256Offset: flatbuffers.Offset): void;
    static addDataRoot(builder: flatbuffers.Builder, DATA_ROOTOffset: flatbuffers.Offset): void;
    static addSchemaName(builder: flatbuffers.Builder, SCHEMA_NAMEOffset: flatbuffers.Offset): void;
    static addSchemaHash(builder: flatbuffers.Builder, SCHEMA_HASHOffset: flatbuffers.Offset): void;
    static addContentKeyId(builder: flatbuffers.Builder, CONTENT_KEY_IDOffset: flatbuffers.Offset): void;
    static addThroughSeq(builder: flatbuffers.Builder, THROUGH_SEQ: bigint): void;
    static addRecordProvenance(builder: flatbuffers.Builder, RECORD_PROVENANCEOffset: flatbuffers.Offset): void;
    static addDerivedBuild(builder: flatbuffers.Builder, DERIVED_BUILDOffset: flatbuffers.Offset): void;
    static addCovRealismModels(builder: flatbuffers.Builder, COV_REALISM_MODELSOffset: flatbuffers.Offset): void;
    static createCovRealismModelsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCovRealismModelsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSpaceWeather(builder: flatbuffers.Builder, SPACE_WEATHEROffset: flatbuffers.Offset): void;
    static createSpaceWeatherVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSpaceWeatherVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSwDataSource(builder: flatbuffers.Builder, SW_DATA_SOURCEOffset: flatbuffers.Offset): void;
    static addSwDataEpoch(builder: flatbuffers.Builder, SW_DATA_EPOCHOffset: flatbuffers.Offset): void;
    static addSwInterpMethod(builder: flatbuffers.Builder, SW_INTERP_METHODOffset: flatbuffers.Offset): void;
    static addDensityCorrections(builder: flatbuffers.Builder, DENSITY_CORRECTIONSOffset: flatbuffers.Offset): void;
    static createDensityCorrectionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDensityCorrectionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endDPMAsset(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): DPMAssetT;
    unpackTo(_o: DPMAssetT): void;
}
export declare class DPMAssetT implements flatbuffers.IGeneratedObject {
    ASSET_KIND: publicationAssetKind;
    TRANSPORT_KIND: dpmTransportKind;
    CID: string | Uint8Array | null;
    MULTIFORMAT_ADDRESS: string | Uint8Array | null;
    FILE_NAME: string | Uint8Array | null;
    FILE_ID: string | Uint8Array | null;
    TRANSPORT_PROTOCOL: string | Uint8Array | null;
    BYTE_LENGTH: bigint;
    BYTE_SHA256: string | Uint8Array | null;
    DATA_ROOT: string | Uint8Array | null;
    SCHEMA_NAME: string | Uint8Array | null;
    SCHEMA_HASH: string | Uint8Array | null;
    CONTENT_KEY_ID: string | Uint8Array | null;
    THROUGH_SEQ: bigint;
    RECORD_PROVENANCE: PVNT | null;
    DERIVED_BUILD: DPMDerivedBuildT | null;
    COV_REALISM_MODELS: (DPMRealismModelT)[];
    SPACE_WEATHER: (SPWT)[];
    SW_DATA_SOURCE: string | Uint8Array | null;
    SW_DATA_EPOCH: string | Uint8Array | null;
    SW_INTERP_METHOD: string | Uint8Array | null;
    DENSITY_CORRECTIONS: (DPMDensityCorrectionT)[];
    constructor(ASSET_KIND?: publicationAssetKind, TRANSPORT_KIND?: dpmTransportKind, CID?: string | Uint8Array | null, MULTIFORMAT_ADDRESS?: string | Uint8Array | null, FILE_NAME?: string | Uint8Array | null, FILE_ID?: string | Uint8Array | null, TRANSPORT_PROTOCOL?: string | Uint8Array | null, BYTE_LENGTH?: bigint, BYTE_SHA256?: string | Uint8Array | null, DATA_ROOT?: string | Uint8Array | null, SCHEMA_NAME?: string | Uint8Array | null, SCHEMA_HASH?: string | Uint8Array | null, CONTENT_KEY_ID?: string | Uint8Array | null, THROUGH_SEQ?: bigint, RECORD_PROVENANCE?: PVNT | null, DERIVED_BUILD?: DPMDerivedBuildT | null, COV_REALISM_MODELS?: (DPMRealismModelT)[], SPACE_WEATHER?: (SPWT)[], SW_DATA_SOURCE?: string | Uint8Array | null, SW_DATA_EPOCH?: string | Uint8Array | null, SW_INTERP_METHOD?: string | Uint8Array | null, DENSITY_CORRECTIONS?: (DPMDensityCorrectionT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DPMAsset.d.ts.map