/**
 * How a REVISION identifies an upstream version. Append new values only;
 * never reorder or reuse existing values.
 */
export declare enum dsrRevisionKind {
    /**
     * Not stated. On a served type, the source-level REVISION applies.
     */
    UNSPECIFIED = 0,
    /**
     * Git commit SHA of the source repository.
     */
    GIT_COMMIT = 1,
    /**
     * Git tree SHA of the directory the records are read from.
     */
    GIT_TREE = 2,
    /**
     * HTTP ETag of the upstream resource, verbatim with its quotes.
     */
    ETAG = 3,
    /**
     * HTTP Last-Modified of the upstream resource, verbatim.
     */
    LAST_MODIFIED = 4,
    /**
     * A timestamp the upstream writes into its own payload, verbatim (DSN Now
     * dsn.xml <timestamp>, epoch milliseconds).
     */
    PAYLOAD_TIMESTAMP = 5
}
//# sourceMappingURL=dsrRevisionKind.d.ts.map