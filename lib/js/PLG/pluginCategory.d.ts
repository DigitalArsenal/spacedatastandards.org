/**
 * Plugin type category.
 *
 * DEPRECATED as a classification vocabulary — superseded by `$CCT`
 * `capabilityClass`, read through `PLG.PRIMARY_CATEGORY` / `PLG.CATEGORIES`.
 * The enum and the `PLUGIN_TYPE` field remain on the wire permanently
 * (ordinals are wire values and published manifests decode against them);
 * only their use as the grouping vocabulary is retired.
 *
 * It cannot be repaired in place, which is why it is superseded rather than
 * extended:
 *   - it is SINGLE-VALUED, and a storefront browse surface classifies one
 *     unit under several categories;
 *   - ordinal 0 is `Sensor`, a REAL family, so an unset or zero-filled value
 *     decodes as a category the publisher never stated — the reason
 *     `Unspecified` had to be appended at the tail instead of held at 0;
 *   - it mixes capability families with node-internal plumbing
 *     (`Infrastructure`, `Licensing`, `Storefront`, `Publisher`), which are
 *     not shelves a catalogue consumer browses;
 *   - it carries `Basilisk`, a vendor-derived member that owner law
 *     2026-08-06 (no vendor/site/org names in standards) forbids;
 *   - a `byte` enum cannot carry the display name, summary, route slug,
 *     ordering or icon a storefront must render, and `$CCT` publishes all of
 *     them alongside the code.
 *
 * MIGRATION: publishers SHOULD populate `PRIMARY_CATEGORY`/`CATEGORIES` and
 * SHOULD continue to populate `PLUGIN_TYPE` for consumers pinned before the
 * taxonomy existed. The per-member forward mapping is normative and is stated
 * on `PLG.PRIMARY_CATEGORY`. Consumers that can read `PRIMARY_CATEGORY` MUST
 * prefer it; `PLUGIN_TYPE` is a fallback only when `PRIMARY_CATEGORY` is
 * `UNSPECIFIED`.
 */
export declare enum pluginCategory {
    /**
     * Sensor simulation and analysis
     */
    Sensor = 0,
    /**
     * Orbital propagation algorithms
     */
    Propagator = 1,
    /**
     * Custom rendering/visualization
     */
    Renderer = 2,
    /**
     * Data analysis and processing
     */
    Analysis = 3,
    /**
     * External data source integration
     */
    DataSource = 4,
    /**
     * Electronic warfare simulation
     */
    EW = 5,
    /**
     * Communications modeling
     */
    Comms = 6,
    /**
     * Physics simulation
     */
    Physics = 7,
    /**
     * GLSL shader plugins for custom visualization
     */
    Shader = 8,
    /**
     * Parses raw upstream bytes into canonical SDS records
     */
    Parser = 9,
    /**
     * Validates records (integrity, physical bounds, continuity)
     */
    Validator = 10,
    /**
     * Interpolates ephemeris / state-vector records
     */
    Interpolator = 11,
    /**
     * Exports records to external formats (CSV, etc.)
     */
    Exporter = 12,
    /**
     * Foundational math / utility library module
     */
    Foundation = 13,
    /**
     * Node infrastructure (runtime, delivery, registry)
     */
    Infrastructure = 14,
    /**
     * Module-delivery licensing / key authority
     */
    Licensing = 15,
    /**
     * Storefront listing / discovery
     */
    Storefront = 16,
    /**
     * Publication: PNM signing + pub/sub announcement
     */
    Publisher = 17,
    /**
     * DEPRECATED — owner law 2026-08-06 forbids vendor/org-derived names in a
     * standard's vocabulary, and this member is one. Its ordinal is wire data
     * and is therefore NEVER removed or reused, and renaming it in place would
     * still be a breaking change for every published manifest; the sanctioned
     * repair is to stop publishing it. Publishers MUST migrate to
     * `PRIMARY_CATEGORY: PROPAGATION` (astrodynamics simulation and
     * dynamics-modelling) and MUST NOT set `PLUGIN_TYPE: Basilisk` on new
     * manifests. Consumers MUST render an existing record carrying it as
     * `Propagation` and MUST NOT surface the member identifier in any user-
     * facing label.
     */
    Basilisk = 18,
    /**
     * Maneuver planning, targeting and trajectory optimization
     */
    Maneuver = 19,
    /**
     * A composed flow published as a single loadable module. The unit is a
     * graph of other modules, not a leaf algorithm.
     */
    Flow = 20,
    /**
     * No family stated. Sits at the end of the enum rather than at 0 because
     * this enum is append-only and `Sensor` already holds 0; it exists so a
     * record can distinguish "the provider did not say" from "Sensor". A
     * consumer MUST render an `Unspecified` module as ungrouped, never as a
     * member of any family.
     */
    Unspecified = 21,
    /**
     * Pass-through data proxy module that fetches upstream bytes on demand
     * without storing records locally (distinct from DataSource ingest).
     */
    DataProxy = 22
}
//# sourceMappingURL=pluginCategory.d.ts.map