/** The field-encryption format this helper reads and writes. */
export declare const FIELD_ENCRYPTION_VERSION = 3;
export declare class FlatbuffersEncryption {
    /**
     * K = HKDF-SHA256(key, no salt, "flatbuffers-buffer-v3" || BE32(recordIndex)).
     */
    static bufferKey(key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
    /**
     * Encrypts, or decrypts (the same operation), every (encrypted) field
     * instance of `buffer` in place by a table's walk program, and returns
     * `buffer`. `buffer` is the FlatBuffer without a size prefix. Rejects,
     * before any byte changes, a key that is not 32 bytes, a record index that
     * does not fit in 32 bits, or a malformed buffer.
     */
    static cryptBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex: number, program: readonly number[]): Promise<Uint8Array>;
    private static checkKey;
}
/**
 * The walk program flatc emits for each table that has an (encrypted) field
 * or reaches one through a table, a vector of tables or a union.
 */
export declare const FLATBUFFERS_ENCRYPTION_PROGRAMS: Readonly<Record<string, readonly number[]>>;
/** Encrypts the (encrypted) fields of a Address buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptAddressBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a Address buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptAddressBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a CDM buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptCDMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a CDM buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptCDMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a CDMObject buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptCDMObjectBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a CDMObject buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptCDMObjectBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a CQR buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptCQRBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a CQR buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptCQRBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a CQRCatalogResult buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptCQRCatalogResultBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a CQRCatalogResult buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptCQRCatalogResultBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a CQREvent buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptCQREventBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a CQREvent buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptCQREventBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a DomainProof buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptDomainProofBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a DomainProof buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptDomainProofBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a EPM buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptEPMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a EPM buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptEPMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a EPMContactPoint buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptEPMContactPointBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a EPMContactPoint buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptEPMContactPointBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a EPMExternalIdentifier buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptEPMExternalIdentifierBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a EPMExternalIdentifier buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptEPMExternalIdentifierBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a EPMFounding buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptEPMFoundingBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a EPMFounding buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptEPMFoundingBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a EPMLogoProvenance buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptEPMLogoProvenanceBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a EPMLogoProvenance buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptEPMLogoProvenanceBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a EPMOrganizationSize buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptEPMOrganizationSizeBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a EPMOrganizationSize buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptEPMOrganizationSizeBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a KMF buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptKMFBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a KMF buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptKMFBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a LAM buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptLAMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a LAM buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptLAMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a LDM buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptLDMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a LDM buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptLDMBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a MPL buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptMPLBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a MPL buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptMPLBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a REC buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptRECBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a REC buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptRECBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a Record buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptRecordBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a Record buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptRecordBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a mplRelativeRequest buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptmplRelativeRequestBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a mplRelativeRequest buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptmplRelativeRequestBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Encrypts the (encrypted) fields of a mplRequest buffer in place (key: 32 bytes; recordIndex: unique per buffer under the key). */
export declare function encryptmplRequestBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
/** Decrypts the (encrypted) fields of a mplRequest buffer in place (key: 32 bytes; recordIndex: the one it was encrypted with). */
export declare function decryptmplRequestBuffer(buffer: Uint8Array, key: Uint8Array, recordIndex?: number): Promise<Uint8Array>;
//# sourceMappingURL=flatbuffers-encryption.d.ts.map