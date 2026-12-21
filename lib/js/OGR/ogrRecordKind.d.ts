/**
 * Kind of organization group record.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum ogrRecordKind {
    /**
     * Group definition (root org group or sub-group node metadata and seat cap).
     */
    GROUP_DEF = 0,
    /**
     * Directed membership or hierarchy edge (parent group / member role binding).
     */
    GROUP_EDGE = 1,
    /**
     * TreeKEM / group KEK epoch rotation publishing wrapped epoch key material.
     */
    GROUP_EPOCH = 2
}
//# sourceMappingURL=ogrRecordKind.d.ts.map