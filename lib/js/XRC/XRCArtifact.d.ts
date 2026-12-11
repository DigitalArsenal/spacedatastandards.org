import * as flatbuffers from 'flatbuffers';
import { xrcBasis } from './xrcBasis.js';
/**
 * One input, output, configuration or piece of decision evidence. For
 * SDS records name the standard and use the exact root FlatBuffer with
 * file identifier, excluding the stream length. A stream contributes one
 * reference per record in wire order. For other artifacts use the exact
 * payload bytes and their media type. Leave unavailable fields empty.
 */
export declare class XRCArtifact implements flatbuffers.IUnpackableObject<XRCArtifactT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XRCArtifact;
    static getRootAsXRCArtifact(bb: flatbuffers.ByteBuffer, obj?: XRCArtifact): XRCArtifact;
    static getSizePrefixedRootAsXRCArtifact(bb: flatbuffers.ByteBuffer, obj?: XRCArtifact): XRCArtifact;
    /**
     * Port or role on this step, such as the $PIV frame's port identifier.
     */
    PORT_ID(): string | null;
    PORT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Three-letter SDS code without the dollar sign.
     */
    STANDARD(): string | null;
    STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 raw SHA-256 of the referenced bytes.
     */
    CID(): string | null;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Media type of the referenced bytes, when known.
     */
    MEDIA_TYPE(): string | null;
    MEDIA_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowercase hexadecimal SHA-256 of the same bytes as CID.
     */
    SHA256(): string | null;
    SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Public source location actually used. Omit private or signed URLs.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First time the bytes were available to this run, RFC 3339 UTC.
     * The epoch modeled by the data belongs to the referenced record.
     */
    AVAILABLE_AT(): string | null;
    AVAILABLE_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the referenced information was obtained.
     */
    BASIS(): xrcBasis;
    /**
     * CID of the signed $DPM covering the publication, when known.
     */
    PUBLICATION_CID(): string | null;
    PUBLICATION_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CID of the $PVN describing the source lineage, when known.
     */
    PROVENANCE_CID(): string | null;
    PROVENANCE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * For a reused result, STEP_ID of the step that produced these bytes
     * in this run. Match against the producer's outputs by content identity.
     */
    SOURCE_STEP_ID(): string | null;
    SOURCE_STEP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startXRCArtifact(builder: flatbuffers.Builder): void;
    static addPortId(builder: flatbuffers.Builder, PORT_IDOffset: flatbuffers.Offset): void;
    static addStandard(builder: flatbuffers.Builder, STANDARDOffset: flatbuffers.Offset): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addMediaType(builder: flatbuffers.Builder, MEDIA_TYPEOffset: flatbuffers.Offset): void;
    static addSha256(builder: flatbuffers.Builder, SHA256Offset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addAvailableAt(builder: flatbuffers.Builder, AVAILABLE_ATOffset: flatbuffers.Offset): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: xrcBasis): void;
    static addPublicationCid(builder: flatbuffers.Builder, PUBLICATION_CIDOffset: flatbuffers.Offset): void;
    static addProvenanceCid(builder: flatbuffers.Builder, PROVENANCE_CIDOffset: flatbuffers.Offset): void;
    static addSourceStepId(builder: flatbuffers.Builder, SOURCE_STEP_IDOffset: flatbuffers.Offset): void;
    static endXRCArtifact(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXRCArtifact(builder: flatbuffers.Builder, PORT_IDOffset: flatbuffers.Offset, STANDARDOffset: flatbuffers.Offset, CIDOffset: flatbuffers.Offset, MEDIA_TYPEOffset: flatbuffers.Offset, SHA256Offset: flatbuffers.Offset, SOURCE_URLOffset: flatbuffers.Offset, AVAILABLE_ATOffset: flatbuffers.Offset, BASIS: xrcBasis, PUBLICATION_CIDOffset: flatbuffers.Offset, PROVENANCE_CIDOffset: flatbuffers.Offset, SOURCE_STEP_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): XRCArtifactT;
    unpackTo(_o: XRCArtifactT): void;
}
export declare class XRCArtifactT implements flatbuffers.IGeneratedObject {
    PORT_ID: string | Uint8Array | null;
    STANDARD: string | Uint8Array | null;
    CID: string | Uint8Array | null;
    MEDIA_TYPE: string | Uint8Array | null;
    SHA256: string | Uint8Array | null;
    SOURCE_URL: string | Uint8Array | null;
    AVAILABLE_AT: string | Uint8Array | null;
    BASIS: xrcBasis;
    PUBLICATION_CID: string | Uint8Array | null;
    PROVENANCE_CID: string | Uint8Array | null;
    SOURCE_STEP_ID: string | Uint8Array | null;
    constructor(PORT_ID?: string | Uint8Array | null, STANDARD?: string | Uint8Array | null, CID?: string | Uint8Array | null, MEDIA_TYPE?: string | Uint8Array | null, SHA256?: string | Uint8Array | null, SOURCE_URL?: string | Uint8Array | null, AVAILABLE_AT?: string | Uint8Array | null, BASIS?: xrcBasis, PUBLICATION_CID?: string | Uint8Array | null, PROVENANCE_CID?: string | Uint8Array | null, SOURCE_STEP_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XRCArtifact.d.ts.map