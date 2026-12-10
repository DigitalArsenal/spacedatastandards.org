import * as flatbuffers from 'flatbuffers';
/**
 * Content-addressed artifact reference bound into a study record.
 */
export declare class STDArtifactRef implements flatbuffers.IUnpackableObject<STDArtifactRefT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): STDArtifactRef;
    static getRootAsSTDArtifactRef(bb: flatbuffers.ByteBuffer, obj?: STDArtifactRef): STDArtifactRef;
    static getSizePrefixedRootAsSTDArtifactRef(bb: flatbuffers.ByteBuffer, obj?: STDArtifactRef): STDArtifactRef;
    ARTIFACT_ID(): string | null;
    ARTIFACT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SCHEMA_CODE(): string | null;
    SCHEMA_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ROLE(): string | null;
    ROLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CONTENT_SHA256(): string | null;
    CONTENT_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    BYTE_LENGTH(): bigint;
    EPOCH_START_S(): number;
    EPOCH_END_S(): number;
    static startSTDArtifactRef(builder: flatbuffers.Builder): void;
    static addArtifactId(builder: flatbuffers.Builder, ARTIFACT_IDOffset: flatbuffers.Offset): void;
    static addSchemaCode(builder: flatbuffers.Builder, SCHEMA_CODEOffset: flatbuffers.Offset): void;
    static addRole(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset): void;
    static addContentSha256(builder: flatbuffers.Builder, CONTENT_SHA256Offset: flatbuffers.Offset): void;
    static addByteLength(builder: flatbuffers.Builder, BYTE_LENGTH: bigint): void;
    static addEpochStartS(builder: flatbuffers.Builder, EPOCH_START_S: number): void;
    static addEpochEndS(builder: flatbuffers.Builder, EPOCH_END_S: number): void;
    static endSTDArtifactRef(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSTDArtifactRef(builder: flatbuffers.Builder, ARTIFACT_IDOffset: flatbuffers.Offset, SCHEMA_CODEOffset: flatbuffers.Offset, ROLEOffset: flatbuffers.Offset, CONTENT_SHA256Offset: flatbuffers.Offset, BYTE_LENGTH: bigint, EPOCH_START_S: number, EPOCH_END_S: number): flatbuffers.Offset;
    unpack(): STDArtifactRefT;
    unpackTo(_o: STDArtifactRefT): void;
}
export declare class STDArtifactRefT implements flatbuffers.IGeneratedObject {
    ARTIFACT_ID: string | Uint8Array | null;
    SCHEMA_CODE: string | Uint8Array | null;
    ROLE: string | Uint8Array | null;
    CONTENT_SHA256: string | Uint8Array | null;
    BYTE_LENGTH: bigint;
    EPOCH_START_S: number;
    EPOCH_END_S: number;
    constructor(ARTIFACT_ID?: string | Uint8Array | null, SCHEMA_CODE?: string | Uint8Array | null, ROLE?: string | Uint8Array | null, CONTENT_SHA256?: string | Uint8Array | null, BYTE_LENGTH?: bigint, EPOCH_START_S?: number, EPOCH_END_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=STDArtifactRef.d.ts.map