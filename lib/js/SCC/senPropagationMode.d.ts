/**
 * The path by which a signal reaches the antenna. Append new values only.
 */
export declare enum senPropagationMode {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Along the ground
     */
    GROUNDWAVE = 1,
    /**
     * Refracted by the ionosphere, HF
     */
    SKYWAVE_HF = 2,
    /**
     * Line of sight, VHF and UHF
     */
    LOS_VHF_UHF = 3,
    /**
     * From a communications satellite
     */
    SATCOM_DOWNLINK = 4
}
//# sourceMappingURL=senPropagationMode.d.ts.map