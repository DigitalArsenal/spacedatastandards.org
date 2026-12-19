/**
 * Simulation lifecycle at the invocation boundary. Intermediate evaluations
 * of the equations of motion take place inside ADVANCE.
 */
export declare enum gncBindingPhase {
    UNSPECIFIED = 0,
    /**
     * Invoke ON_START once on the initial state before evaluating loads.
     */
    INITIAL_STATE = 1,
    /**
     * Integrate and invoke ON_STEP after each eligible accepted step.
     */
    ADVANCE = 2,
    /**
     * Invoke ON_COMPLETE once after every spacecraft has completed successfully.
     */
    RUN_COMPLETE = 3
}
//# sourceMappingURL=gncBindingPhase.d.ts.map