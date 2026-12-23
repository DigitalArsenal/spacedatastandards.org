/**
 * Who chose an ascent's reference. Ordinals are wire values: append only;
 * never reorder or reuse.
 */
export declare enum lamReferenceOrigin {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * The producer of this LAM holds the reference and vouches for the other
     * fields of the table.
     */
    PRODUCER = 1,
    /**
     * The request brought the reference along. The producer passes on what the
     * request states of it, and MATCH is UNSPECIFIED where it states nothing.
     */
    REQUEST = 2
}
//# sourceMappingURL=lamReferenceOrigin.d.ts.map