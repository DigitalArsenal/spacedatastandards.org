/**
 * What the array's signal processor makes of the antennas' signals. Append new values only.
 */
export declare enum BeamformerMode {
    /**
     * Nothing, or not stated
     */
    NONE = 0,
    /**
     * Adds the signals in phase to one or more beams
     */
    COHERENT_BEAMFORMING = 1,
    /**
     * Multiplies the signals pair by pair to make images
     */
    INTERFEROMETRIC_CORRELATION = 2,
    /**
     * Folds the spectrum at a pulsar's period
     */
    PULSAR_SPECTROMETER = 3,
    /**
     * Searches a wide band for unknown signals
     */
    WIDEBAND_SEARCH = 4
}
//# sourceMappingURL=BeamformerMode.d.ts.map