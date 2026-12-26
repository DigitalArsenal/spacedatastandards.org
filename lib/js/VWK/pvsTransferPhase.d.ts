/**
 * How far a TRANSFER_TO_TARGET has come. Append new values only; never reorder
 * or reuse existing values.
 */
export declare enum pvsTransferPhase {
    /**
     * No transfer.
     */
    NONE = 0,
    /**
     * Getting clear of the body it leaves.
     */
    CLIMB_CLEAR = 1,
    ACCELERATE = 2,
    BRAKE = 3,
    /**
     * In orbit around the target.
     */
    ARRIVED = 4
}
//# sourceMappingURL=pvsTransferPhase.d.ts.map