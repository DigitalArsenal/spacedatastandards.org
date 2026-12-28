/**
 * What the assessed event is. Append new values only; never reorder or reuse a value.
 */
export declare enum csaEventKind {
    UNSPECIFIED = 0,
    /**
     * A debris cloud: EVENT is a $SBM.
     */
    DEBRIS_CLOUD = 1,
    /**
     * An RF denial area: EVENT is a $CVP of INTERFERENCE_ZONE.
     */
    RF_DENIAL_AREA = 2,
    /**
     * A blast or nuclear detonation: EVENT is a $BLT.
     */
    BLAST_DETONATION = 3
}
//# sourceMappingURL=csaEventKind.d.ts.map