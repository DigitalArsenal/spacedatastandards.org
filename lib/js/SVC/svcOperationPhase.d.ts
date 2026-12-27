/**
 * How far the operation has come. Append new values only.
 */
export declare enum svcOperationPhase {
    /**
     * Not begun, or not stated
     */
    PLANNED = 0,
    /**
     * The servicer is on its way
     */
    EN_ROUTE = 1,
    /**
     * Near the client
     */
    PROXIMITY_OPS = 2,
    /**
     * Holding the client, or held by it
     */
    CAPTURED = 3,
    /**
     * Doing the work
     */
    EXECUTING = 4,
    /**
     * The work is done
     */
    COMPLETE = 5,
    /**
     * The servicer has left
     */
    DEPARTED = 6,
    /**
     * Given up
     */
    ABORTED = 7
}
//# sourceMappingURL=svcOperationPhase.d.ts.map