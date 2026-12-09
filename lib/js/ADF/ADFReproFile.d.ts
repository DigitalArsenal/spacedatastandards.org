import * as flatbuffers from 'flatbuffers';
/**
 * Reproducible analysis script, notebook, astrometry, or derived table attached to a finding.
 */
export declare class ADFReproFile implements flatbuffers.IUnpackableObject<ADFReproFileT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFReproFile;
    static getRootAsADFReproFile(bb: flatbuffers.ByteBuffer, obj?: ADFReproFile): ADFReproFile;
    static getSizePrefixedRootAsADFReproFile(bb: flatbuffers.ByteBuffer, obj?: ADFReproFile): ADFReproFile;
    /**
     * Repository-relative path or pinned URL to the attached artifact.
     */
    PATH(): string | null;
    PATH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable description of what this artifact computes or contains.
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowercase hex SHA-256 content digest, when known.
     */
    SHA256(): string | null;
    SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Artifact file size in bytes, when known.
     */
    SIZE_BYTES(): bigint;
    static startADFReproFile(builder: flatbuffers.Builder): void;
    static addPath(builder: flatbuffers.Builder, PATHOffset: flatbuffers.Offset): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addSha256(builder: flatbuffers.Builder, SHA256Offset: flatbuffers.Offset): void;
    static addSizeBytes(builder: flatbuffers.Builder, SIZE_BYTES: bigint): void;
    static endADFReproFile(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFReproFile(builder: flatbuffers.Builder, PATHOffset: flatbuffers.Offset, LABELOffset: flatbuffers.Offset, SHA256Offset: flatbuffers.Offset, SIZE_BYTES: bigint): flatbuffers.Offset;
    unpack(): ADFReproFileT;
    unpackTo(_o: ADFReproFileT): void;
}
export declare class ADFReproFileT implements flatbuffers.IGeneratedObject {
    PATH: string | Uint8Array | null;
    LABEL: string | Uint8Array | null;
    SHA256: string | Uint8Array | null;
    SIZE_BYTES: bigint;
    constructor(PATH?: string | Uint8Array | null, LABEL?: string | Uint8Array | null, SHA256?: string | Uint8Array | null, SIZE_BYTES?: bigint);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFReproFile.d.ts.map