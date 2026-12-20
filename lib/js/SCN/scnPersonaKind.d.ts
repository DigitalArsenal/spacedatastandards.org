/**
 * Target console workspace persona when opening a published scenario (#3388).
 * Distinct enum identifier (`scnPersonaKind`) avoids field-parameter shadowing
 * across generated TypeScript, C++, and Swift bindings.
 */
export declare enum scnPersonaKind {
    UNSET = 0,
    LEARN = 1,
    LIVE = 2,
    SIM = 3,
    RESEARCH = 4,
    ASTRO = 5,
    DATA = 6
}
//# sourceMappingURL=scnPersonaKind.d.ts.map