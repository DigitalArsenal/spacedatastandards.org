/**
 * What the content of a signal looks like. Append new values only.
 */
export declare enum rfoContentAssessment {
    /**
     * Not assessed, or not stated
     */
    UNKNOWN = 0,
    /**
     * Readable
     */
    PLAINTEXT = 1,
    /**
     * Readable once the scrambler is taken off
     */
    SCRAMBLED_ONLY = 2,
    /**
     * Looks like ciphertext. Statistics alone do not prove it
     */
    LIKELY_ENCRYPTED = 3,
    /**
     * Carries no content
     */
    FILLER = 4
}
//# sourceMappingURL=rfoContentAssessment.d.ts.map