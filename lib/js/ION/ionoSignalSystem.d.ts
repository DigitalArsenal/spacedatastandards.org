/**
 * Which system sent the signal S4 and STEC were measured on. Append new values only; never
 * reorder or reuse a value.
 */
export declare enum ionoSignalSystem {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    GPS = 1,
    GLONASS = 2,
    GALILEO = 3,
    BEIDOU = 4,
    QZSS = 5,
    IRNSS = 6,
    SBAS = 7,
    /**
     * A beacon transmitter carried for ionospheric measurement
     */
    BEACON = 8,
    /**
     * A communications satellite's carrier
     */
    SATCOM = 9
}
//# sourceMappingURL=ionoSignalSystem.d.ts.map