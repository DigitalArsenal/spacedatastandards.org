/**
 * The ICAO action of the notice this volume was published by.
 * Ordinals are wire values: append only; never reorder or reuse.
 */
export declare enum avlNotamType {
    /**
     * No notice action stated, or the volume was not published by a notice.
     */
    UNSPECIFIED = 0,
    /**
     * ICAO NOTAMN: a new notice.
     */
    NEW = 1,
    /**
     * ICAO NOTAMR: replaces the earlier notice named in SUPERSEDES_ID.
     */
    REPLACE = 2,
    /**
     * ICAO NOTAMC: cancels the earlier notice named in SUPERSEDES_ID.
     */
    CANCEL = 3
}
//# sourceMappingURL=avlNotamType.d.ts.map