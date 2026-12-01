/**
 * Which proven bound gives CDSDesign.BOUND_SATELLITES.
 */
export declare enum cdsBoundKind {
    /**
     * Single global coverage: N equal caps of angular radius r cover the sphere
     * only if r >= arccos(cot(N pi / (6 (N - 2))) / sqrt 3) (Fejes Toth 1943,
     * as printed in Schutte 1955, inequality (1)).
     */
    FEJES_TOTH = 0,
    /**
     * n-fold coverage or a latitude band: the caps' total area is at least n
     * times the region's area, N >= n A_region / (2 pi (1 - cos r)).
     */
    AREA = 1
}
//# sourceMappingURL=cdsBoundKind.d.ts.map