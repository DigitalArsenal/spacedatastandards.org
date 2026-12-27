# Claude Code Guidelines for spacedatastandards.org

## Design principles

Before any code or structural change, read the stack's `AGENTS.md` (`../../../AGENTS.md` inside the spacedatanetwork-stack checkout, or https://github.com/DigitalArsenal/spacedatanetwork-stack/blob/main/AGENTS.md) and follow its `## Design` rule: refactor to the principle first, then change behavior. Its `## Standards and module-format changes` section is the one rule for when to use, upgrade or propose SDS records and SDK module-format changes.

## Package Naming

**ALWAYS** use `spacedatastandards.org` as the package name across all package registries:
- npm: `spacedatastandards.org`
- PyPI: `spacedatastandards.org`
- Other registries: Follow the same convention where possible

## Build & Deploy

- Run `npm run build` to build all artifacts.
- For any schema-docs, `lib/fbjson`, `scripts/generateFBJsonSchema.py`, or
  website Field Explorer change, run
  `npm test -- test/website-schema-fields.test.js`. This is the guardrail that
  proves every generated augmented schema resolves its declared
  `x-flatbuffer-root-type` and exposes root fields in the docs Field Explorer.
- Run `npm run deploy` only when its automated commit/push/publish behavior is
  exactly what the release needs; otherwise run the steps manually and keep the
  same gates.
- Create a GitHub release to trigger publishing to package registries.
- Every SDS publish must be treated as a full supply-chain release. Agents must
  monitor CI, verify every configured registry/proxy, and update downstream SDN
  from the externally published Go and TypeScript artifacts before reporting
  completion.
- Agents must not report back with a completion status, ask downstream
  consumers to install latest, or refresh SDN dependencies to the new SDS
  version until every configured SDS publication target is externally visible.
  Partial publication is release failure until the missing target is repaired
  or explicitly documented as not configured for that release.
- SDS releases may partially publish before one target fails. That is still a
  failed release. If any intended registry is blocked by a rate limit,
  authentication failure, package validation problem, delayed indexing, or
  missing public consumer endpoint, agents must leave the release incomplete,
  retry or fix only the missing target when appropriate, and must not update SDN
  to the new SDS version.
- When publishing SDS, do not report the release complete or tell downstream
  repos to install the latest version until the release workflow has finished
  and the intended package artifacts are externally visible from their
  registries/module proxies. Publishing SDS is not done when the tag is pushed,
  and it is not done just because GitHub Actions is green. It is done only
  after package artifacts are visible from the registries consumers use and the
  first downstream consumer has been refreshed and verified.
  The release flow is:
  1. Build and test SDS locally.
  2. Commit and push the SDS schema/generated-artifact change.
  3. Create the GitHub release or dispatch the publish workflow for all package
     targets.
  4. Monitor GitHub Actions until the publish workflow is complete.
  5. Verify each intended publication target directly from its public registry,
     not just from workflow status. At minimum:
     `npm view spacedatastandards.org version`,
     `npm view @digitalarsenal/spacedatastandards version --registry=https://npm.pkg.github.com`,
     `curl https://pypi.org/pypi/spacedatastandards.org/json` (only when the
     `PYPI_ENABLED` repository variable is `true`; see below),
     `curl https://crates.io/api/v1/crates/spacedatastandards-org`,
     `curl https://pub.dev/api/packages/spacedatastandards`,
     Maven Central lookup for the configured Maven coordinate,
     Packagist lookup for the configured PHP package name,
     and
     `GONOSUMDB=github.com/DigitalArsenal/spacedatastandards.org go list -m -versions github.com/DigitalArsenal/spacedatastandards.org/lib/go`
     must show the new release.
     PyPI is not an intended target unless the `PYPI_ENABLED` repository
     variable is `true` (owner decision 2026-09-22): the project carries
     legacy `23.3.3.0.3.x` releases that sort above every 1.x version, so the
     publish job refuses 1.x there until they are yanked.
     Java/Maven Central is not an intended target unless the `MAVEN_GROUP_ID`
     repository variable is configured to a Central-verified namespace; if it
     is absent, the workflow must say Maven is not configured instead of
     uploading under guessed coordinates. When configured, Maven Central must be
     verified from the public repository path formed from `MAVEN_GROUP_ID`, e.g.
     `https://repo1.maven.org/maven2/<group/path>/spacedatastandards/<version>/`.
     Packagist must resolve
     `https://repo.packagist.org/p2/digitalarsenal/spacedatastandards.json`
     and include the new version. A workflow job that only uploads or validates
     metadata is not enough; the public consumer registry must see the version.
     PHP/Packagist is not an intended target unless both
     `PACKAGIST_USERNAME` and `PACKAGIST_TOKEN` repository secrets are
     configured; if they are absent, the workflow must say Packagist is not
     configured instead of marking metadata validation as a publish.
     A pub.dev rate-limit response, GitHub Packages auth-only local query,
     Packagist 404, or Maven Central 404 is not acceptable evidence of
     publication; either prove the target is not configured/consumer-facing for
     the release or keep the release open.
     If a configured target is not externally visible, leave the release
     incomplete, record the failing registry and evidence, and fix the publish
     path before downstream installation except when the target is explicitly
     documented as not consumer-facing for that release.
  6. Only after all intended package targets are visible, download/install the
     newly published JavaScript/TypeScript SDS package and Go SDS module in SDN,
     update lockfiles, run the SDN checks that cover the touched consumers,
     commit, push, and update the stack submodule pin.
  7. Do not report back, declare the SDS release done, or tell any downstream
     repo to install the latest SDS until publication visibility, downstream
     SDN refresh, SDN verification, and stack pinning are complete.
  8. After SDN is complete, continue the dependency chain for other consumers
     such as SDK, modules, OrbPro, and demos when the schema change affects
     them.

## Schema Authoring Rules

Schemas live at `schema/*/main.fbs` (FlatBuffers IDL). Changes trigger codegen
for every supported language binding (TS, JS, C++, Go, Swift, Python, etc.).

### Enum naming

An enum and a field MUST NEVER share a name in ANY case form. Pick an enum name
that cannot collide with the camelCase form of ANY field that references it.

`flatc`'s TypeScript generator emits `addX(builder, x: enumType)` where the
parameter name `x` is derived from the field name (`FOO_BAR` → `fooBar`). If
the enum is also called `fooBar`, the parameter shadows the enum type and the
generated `.ts` fails to compile.

**Do NOT** fix this by switching enum casing (e.g. `fooBar` → `FooBar`) — the
underlying problem is semantic overlap, not casing. **Rename the enum to
something semantically distinct.**

```fbs
// WRONG — enum name matches the field's camelCase form
enum pluginType : byte { ... }
table PLG {
  PLUGIN_TYPE: pluginType;   // generated param `pluginType: pluginType` → shadow
}

// ALSO WRONG — still overlaps on "pluginType"
enum PluginType : byte { ... }

// RIGHT — enum renamed to a semantically distinct concept
enum pluginCategory : byte { ... }
table PLG {
  PLUGIN_TYPE: pluginCategory;   // generated param `pluginType: pluginCategory` → no shadow
}
```

If you can't think of a distinct name, rename the FIELD as well so field-param
and enum-type are unambiguously different tokens at every casing.

### `MIN` and `MAX` are reserved (flatc sentinel collision)

No enum or union member may be named `MIN` or `MAX`, in any casing. flatc
appends an automatic MIN/MAX convenience pair to every enum and union, and a
real member of the same name collides with it byte-for-byte: C++ reports
`redefinition of enumerator`, Swift reports `invalid redeclaration of 'max'`,
and the whole generated header set is uncompilable.

This repo post-processes its own generated C++/Swift to drop the redundant
sentinel, but any downstream generator that calls `flatc` directly bypasses
that repair. The IDL is the only fix that binds every consumer.

Use a descriptive name instead — `MAX_POOL`, `MAXIMUM`, `UPPER_BOUND`. The
member's ordinal is wire data and must be preserved across such a rename; the
name is not.

Guard: `npm run check:enum-names` (`scripts/checkReservedEnumNames.mjs`), run
by `build:flatbuffers`, `npm test` and the pre-commit hook.

### `union RecordType` ordinals are wire-frozen — APPEND ONLY

A union member's position IS its wire value. flatc writes it into the
`Record.value_type` byte of every `$REC` ever serialized, including the
publication trailer appended to every protected module artifact.

- NEVER insert a member anywhere but the end of the union.
- NEVER reorder members.
- NEVER remove a member — deprecate it in place; the ordinal is never reused.

Adding a new standard directory appends automatically
(`scripts/createREC.mjs :: stableRecordUnionOrder`); record the append with
`node scripts/checkRecordTypeOrdinals.mjs --update`, which refuses to run for
anything that is not a pure append. There is no `--force`.

`schema/REC/RECORDTYPE_ORDINALS.json` is the contract and ships in the package
so consumers can validate against it. It also carries the history of the three
pre-freeze renumberings; records written before 2026-07-08 are decodable only
via `Record.standard`, the one discriminator that has never shifted. Consumers
should dispatch on `Record.standard`, not on the ordinal.

Guard: `npm run check:ordinals` (`scripts/checkRecordTypeOrdinals.mjs`), run by
`build:flatbuffers`, `npm test` and the pre-commit hook.

### Wide record types past the union's 255 ordinals

A FlatBuffers union tag is one byte in every language, so `union RecordType`
holds at most 255 members. When it is full, `createREC.mjs` numbers each new
standard in `enum RecordTypeExtended : ushort`, from 256. Its records carry
that number in `Record.EXTENDED_TYPE`, the record's own root FlatBuffer (with
its file identifier) in `Record.EXTENDED_VALUE`, and `Record.value` stays
`NONE`. The extended ordinals are wire data under the same law: append-only,
never moved, removed or reused, recorded in `RECORDTYPE_ORDINALS.json`
(`extended_ordinals`). The guard refuses a union past 255, a wide ordinal
below 256, and a standard in both lists. Readers that dispatch on
`Record.standard` need no change; readers that switch on the union must also
handle `EXTENDED_TYPE`.

### A record by its own bytes, narrow or wide (stack #3351)

A `Record` carries a record of ANY standard by its own bytes in the same
way. `EXTENDED_VALUE` holds the record's root FlatBuffer exactly as written,
with the file identifier at bytes 4-7, no size prefix, and never re-encoded.
`standard` holds its code. `EXTENDED_TYPE` is its `RecordTypeExtended` ordinal
for a wide standard and `NONE` for a `union RecordType` member. `value` is
`NONE`. No new field or ordinal was added for this: a narrow standard never
gets a second number.

- A record that any record cites by CID (`XRCArtifact`), for example an `$ACW`
  in a `$CTE`'s `WINDOW_REFS`, goes into a `$REC` only in this form. The
  union form (`value`) is for narrow records that nothing cites by CID.
- A reader checks each `Record` with a non-empty `EXTENDED_VALUE`, and
  refuses it if any check fails:
  - `value` is `NONE`;
  - bytes 4-7 are `$` + `standard`;
  - `EXTENDED_TYPE` is `RecordTypeExtended[standard]` for a wide standard
    and `NONE` for any other.
- The record's CID is CIDv1 (raw codec 0x55, sha2-256 multihash, base32
  lower with the `b` prefix) over the `EXTENDED_VALUE` bytes as stored, and
  its `SHA256` is the lowercase hex of the same digest. It matches an
  `XRCArtifact` whose `CID` and `STANDARD` are equal.
- A reader never hashes or re-encodes a union `value` to match a CID. A
  cited CID that no record matches is reported as unchecked.

`src/js/record-bytes.js` (exported by the package as `recordsByOwnBytes`,
`recordCid` and `findCitedRecord`) is the one JavaScript reader of this rule.
E2E: `scripts/e2e/rec-narrow-own-bytes.mjs`.

### Other rules

- Field names are `UPPER_SNAKE_CASE`.
- Table names are 3-letter codes (`ETM`, `PLG`, `OMM`, …).
- Each schema file must carry a `file_identifier "$XXX";` line matching its
  3-letter code.
- Root type is the 3-letter table.
- Version + SHA-256 hash headers at the top are managed by
  `scripts/generateVersion.py` — do not hand-edit them.
- Never retype or reuse a table field's slot. Retire a field with
  `(deprecated)` in place (no accessor is generated) and append its replacement
  as a new field, as `$EPM` `DomainProof` did in 1.266.0: slot 0 stays a
  deprecated string and `DOMAINS: [string]` is a new last field. The same
  deprecate-in-place, never-reuse rule governs `union RecordType` above.
- Names are never changed to dodge a language's keywords or macros; the
  consumer handles the collision. See [`docs/name-collisions.md`](docs/name-collisions.md)
  (C and C++ macros, flatc keyword escaping per target, JSON).

### Dual-accept wire-format rule (PIV / TAB / PLG)

Plugin invoke frames carry `TAB.WIRE_FORMAT` which selects FLATBUFFER or
ALIGNED_BINARY per-frame. Per SDK contract:

- Every input and output port MUST advertise both `FLATBUFFER` and
  `ALIGNED_BINARY` in
  `PLG.PLGPortManifest.ACCEPTED_TYPE_SETS[].ALLOWED_WIRE_FORMATS` for each
  logical type it accepts.
- The paired type refs MUST carry the same schema name, file identifier, root
  type, version, and schema hash when present. The aligned entry additionally
  carries its required layout and alignment metadata.
- Callers can send either format; the plugin MUST accept both.
- This keeps aligned-binary as an invoke-ABI optimization, not a
  replacement for the canonical FlatBuffer schema.

### Plugin invoke surface lives in SDS

Host↔plugin invoke is the `PIV` standard, not an SDK-local wire:
- `PIVRequest` { METHOD_ID, INPUTS:[TAB], PAYLOAD_ARENA, TRACE_ID, OUTPUT_STREAM_CAP }
- `PIVResponse` { STATUS_CODE, STATUS:pivStatus, YIELDED, BACKLOG_REMAINING,
                  OUTPUTS:[TAB], PAYLOAD_ARENA, ERROR_CODE, ERROR_MESSAGE, TRACE_ID }
- Envelope `PIV` carries either REQUEST or RESPONSE.

The SDK SHOULD NOT author its own plugin-invoke schemas (no PluginInvokeRequest /
PluginInvokeResponse vendored in `space-data-module-sdk/schemas/`). If a new
invoke-layer primitive is needed, add it to SDS.

### Plugin manifest lives in SDS

`PLG` carries the full plugin manifest: identity (PLUGIN_ID, NAME, VERSION,
PLUGIN_TYPE), storefront metadata (PUBLISHER_*, TAGS, FEATURES, SCREENSHOT_URLS,
PAYMENT_MODEL, LISTING_STATUS), protected-delivery fields (WASM_HASH, WASM_CID,
ENCRYPTED_WASM_HASH), capability declarations, and — as of 1.90.0 — the full
invoke-surface detail (INVOKE_SURFACES, METHODS with PLGPortManifest +
PLGAcceptedTypeSet, HOST_CAPABILITIES, TIMERS, PROTOCOLS, BUILD_ARTIFACTS,
RUNTIME_TARGETS). The SDK should not author a parallel PluginManifest schema.

### Provider module manifest lives in SDS ($PMM, 1.171.0)

What a provider node OFFERS is `$PMM`, never a bespoke JSON endpoint. One
`$PMM` per provider domain, signed by that provider's node key, listing each
offered module as a `PMMModuleEntry` (MODULE_ID reverse-DNS, PLUGIN_ID/PLG_CID
back-reference, CONTENT_HASH of the portable pre-AOT WASM, ARTIFACT_SIGNATURE,
TRUST_TIER, DEFAULT_ENABLED, ACCESS_POLICY, ENTRY_STATE, EPOCH).

Client loading convention (anonymous, no session):

    GET https://<provider-domain>/.well-known/sdn/modules.pmm
        Content-Type: application/vnd.sds.pmm            (size-prefixed $PMM)
    GET https://<provider-domain>/.well-known/sdn/modules.pmm.json
        Content-Type: application/json                   (IDL-exact key mirror)

Both MUST answer unauthenticated cross-origin GETs with
`Access-Control-Allow-Origin: *` and no credentials. `PMM.SIGNATURE` covers the
canonical `SDN-MODULE-MANIFEST-V1` statement documented in
`schema/PMM/main.fbs`; the key it verifies against is bound to the domain by
the DNS TXT proof named in `PMMTrustAnchor.DNS_PROOF_RECORD_NAME` and priced by
the Adversarial-Security bond in `PMMTrustAnchor.BOND_ADDRESSES`.

Division of labour: `$PMM` = which modules a provider serves and what an
anonymous client may load; `$PLG` = the full per-module listing; `$STO`/`$STF` =
commerce; `$APP` = which modules one application composes.

### Physical properties live in SDS ($OPP, 1.172.0)

A mass, dimension, area or radar cross-section is published as `$OPP`, never as
a bare number in a sidecar JSON. The record is per OBJECT, joins to `$CAT` by
`NORAD_CAT_ID`/`OBJECT_ID`, to `$BUS` by `BUS_ID`, and to the exact reviewed 3D
asset by `OPPAssetRef` (`VAM_ID` + `VARIANT_ID` + `ASSET_SHA256` copied verbatim
from `$VAM`).

Never-invent-data is enforced by the SHAPE, not by prose: a physical quantity
exists only as an `OPPQuantity`, and

    UNITS:string (required);
    PROVENANCE:OPPProvenance (required);

so there is no encoding for a value that does not name its `SOURCE`, `EPOCH`,
`RETRIEVED_AT` and `METHOD`. Unknown values are ABSENT — never zero, never a
placeholder, never carried across from a sibling object. `OPP.SOURCES` lists
every source consulted, including ones that yielded nothing, so a consumer can
tell "not looked for" from "looked for and not published".

Radar cross-section is band- and aspect-dependent, so `RADAR_CROSS_SECTIONS` is
a LIST of `OPPRadarCrossSection`, never one scalar. ESA DISCOS `xSectMin` /
`xSectAvg` / `xSectMax` become three entries with `ASPECT` MINIMUM / AVERAGE /
MAXIMUM sharing one `OPPProvenance`. `m2` and `dBsm` are never silently
converted. A source that publishes a bucket instead of a number uses
`SIZE_CLASS` verbatim; a bucket is never turned into a number.

Geometry measured off a 3D model is `METHOD: MODEL_DERIVED` and describes the
MODEL, not the flight article. A value borrowed from the bus design is
`METHOD: INFERRED_FROM_FAMILY` and is visibly an approximation.

Division of labour: `$CAT` = catalogue identity, orbit, and the publisher's own
unattributed RCS/SIZE/MASS convenience scalars; `$BUS` = the bus DESIGN shared
by every object built on it; `$VAM` = asset bytes, licence, review, geometry
metrics; `$PNL` = the articulated panel model consumed by SRP propagation;
`$OPP` = per-object physical truth where every value names its own source.
`OPPSurface.PANEL_ID` joins a surface to its `$PNL` panel and
`OPPSurface.GLTF_MATERIAL_NAME`/`GLTF_MATERIAL_INDEX` join it to the exact glTF
material of the variant named in `ASSET`.

### RF captures and network aggregates live in SDS ($IQC / $CNP, 1.177.0)

A raw-IQ recording held in a public archive is `$IQC`; an aggregated
connectivity statistic for a constellation's user network is `$CNP`. Neither
is a sidecar JSON and neither is `$RFO`.

`$IQC` is a POINTER RECORD, normalized onto the SigMF v1 core namespace. It
carries where the samples are (`PAYLOADS[].URL`), how large they are
(`BYTE_LENGTH`), and what they hash to (`BYTE_SHA256` / `BYTE_SHA512` — SigMF
publishes SHA-512, so it is carried in its own field rather than converted
away). It NEVER carries samples. `IQCPayloadRef.CUSTODY` defaults to
`UPSTREAM_ONLY`; `PINNED` is a deliberate per-capture decision for small
high-value recordings, never a bulk mirror.

Units are named in the field. SigMF publishes hertz, so `SAMPLE_RATE_HZ`,
`CENTER_FREQ_HZ` and both `FREQ_*_EDGE_HZ` carry Hz unconverted. `$IQC`
deliberately does NOT adopt `$RFB`'s MHz convention — a consumer joining the
two divides by 1e6 at the join, explicitly. `DATATYPE` is the SigMF token
verbatim (`cf32_le`); a consumer that cannot parse it refuses the samples
rather than assuming a layout. `GEOLOCATION` is a nested table because 0,0 is
a real place: absent means "no position published", which a zero-defaulted
scalar pair could never say. An empty `LICENSE` means UNKNOWN TERMS — never
public domain, never a grant to redistribute; licence is per RECORDING, never
per site.

`$CNP` follows `$OPP`'s never-invent-data shape. A quantity exists only as a
`CNPMetric`, and

    UNITS:string (required);
    PROVENANCE:CNPProvenance (required);

so there is no encoding for a number that does not state its unit and name its
`SOURCE`, `SOURCE_DATASET`, replayable `SOURCE_QUERY`, `RETRIEVED_AT`,
`METHOD`, `MEASUREMENT_SERVER` and `LICENSE`. `CNPMetric` has no scalar
`VALUE`: a metric is a DISTRIBUTION of `CNPStatistic` entries, so a source
publishing only a median can never be read as a mean. Absent means
unpublished, never zero. `SOURCES` lists every provider consulted including
those that returned nothing. `cnpMethod.MODELED` exists so a modelled number
can be refused as a measurement, and `CNPProvenance.NON_COMMERCIAL_ONLY` rides
PER SOURCE because one record may carry a CC0 M-Lab lane beside a CC BY-NC
cross-check.

`rfBandDesignation` (in `$RFB`, shared by `$IQC.BAND`) mixes ITU-R V.431
decade bands with IEEE 521 letter bands and they OVERLAP by construction. A
publisher encodes the designation ITS SOURCE STATES, never a re-derivation
from `CENTER_FREQ`, and never both. ORDINALS ARE WIRE VALUES: members are
APPENDED ONLY, which is why VHF/HF/MF/LF/VLF/SHF sit after `OTHER` and out of
frequency order. Reordering the enum silently re-labels every published $RFB.

Division of labour: `$RFO` = a sensor's astrometric RF observation of a
tracked object; `$RFE` = the parametric emitter description; `$RFB` = that
emitter's band specification in MHz; `$IQC` = the archived baseband recording;
`$LKS` = the instantaneous state and data rate of ONE named link; `$CNP` = the
windowed statistical aggregate across a whole user network; `$DPM` = the
manifest under which THIS network publishes a shard of any of them.

### Propagation configuration lives in SDS ($PCF 1.0)

How a propagator is configured is `$PCF`, never a module-local JSON or schema.
One message configures any propagator (SGP4, SGP4-XP, FFM, Kepler):
`THEORY` (`pcfTheory`, no vendor names), `INTEGRATOR`, `FORCES`, `FIT`,
`EVENTS`, `OUTPUT`, `EPOCH_STORE`. The method a host invokes selects the
tables it reads; an absent table takes the theory's own defaults; a table or
value the theory cannot honor is refused by name.

`$PRW` carries `PCFIntegratorSettings` and `PCFForceModel` and their enums; it
does not define them. `pcfIntegratorAlgorithm` is the one integrator enum:
values 1 to 10 are the numbers `$PRW` has always carried, new values are
appended only. The first 40 slots of `PCFForceModel` are the former
`PRWForceConfiguration` slots, in order, so a buffer written before the move
still decodes.

Every scalar that can be absent is a value plus a `HAS_` pair; every field
states its default and unit. Event location inside the integrator is
`PCFEventDefinition` (kind, direction, action CONTINUE, RECORD or STOP,
tolerance, occurrence, and the parameters of its kind, including a bounded
expression); a located event comes back as `PRWEventRecord`. `$EVL` locates
events on sampled ephemerides.

`scripts/e2e/pcf-config.mjs` round-trips a fully populated `$PCF` and a `$PRW`
execution request through the generated JS, C++ and Go; it derives its fixture
from the schema, so a field added later is covered by the next run.

### What a host carries lives in SDS ($SLO, 1.290.0)

A sensor or radio that many hosts carry is published ONCE as a definition: an
`$SNR` with no platform field, or the `$RFB` records with `NORAD_CAT_ID` 0 that
share one `ID_TRANSMITTER`. A `$SLO` (Sensor Loadout) says that a host, or a
set of hosts, carries it, by `CONFIG_STANDARD` + `CONFIG_ID`, and carries only
what differs per host: `VALID_FROM`/`VALID_TO`, `COUNT`, `POSITION`,
`SERIAL_NUMBER`, a `MOUNTING` override (the `SNRMounting` table) and `STATUS`.
A loadout never copies the definition's values.

Exactly one host field is set and `HOST_SCOPE` names it: one object
(`NORAD_CAT_ID`), one site (`SITE_ID`), one entity (`ENTITY_ID`), or a set: a
constellation (`$CMR.CONSTELLATION_ID`, members with `STATE` ACTIVE), a group
(`$EGP.GROUP_ID`, its latest version) or a bus (`$BUS.ID`, matched on
`$CAT.BUS_ID`). A reader rejects a loadout with no host field or with two.

To answer "what does host H carry at time T": collect the definitions bound
to H directly and every loadout that reaches H through its own scope; drop
loadouts whose dates exclude T; for each (`CONFIG_STANDARD`, `CONFIG_ID`,
`POSITION`) keep the most specific scope (one host, then group, then bus,
then constellation; a loadout beats a direct binding; a tie goes to the later
`UPDATED_AT`, then the lower `LOADOUT_ID`); a winner with `STATUS` RETIRED
removes the unit; lay the winner's `MOUNTING` over the definition's field by
field. The full rule is the header of `schema/SLO/main.fbs`.

The code is `SLO`, not `LDO`: `$SLO` includes `$SNR`, six standards have a
field named `SNR`, and flatc refuses a field named like a table it has
already read, so a standard that includes `$SNR` sorts after `$SDR`.

`scripts/e2e/loadout.mjs` writes definitions, hosts, groups, memberships and
loadouts to one `$REC` file, reads it back and checks the rule's answers for
one object, a group, a bus and a constellation at two times.

### A launch's hazard notices live on $LAM (1.345.0)

The notices linked to a launch, and a trajectory estimated from them, are an
analysis product, so they ride on `$LAM` (which embeds the launch as
`LAUNCH_DATA:LDM`), never on `$LDM`, the launch registry's own record, and
never on `$AVL`. Each `lamHazardArea` embeds the notice volume as `NOTICE:AVL`
verbatim and carries the evidence: `MATCH_BASIS`, `MATCHED_TERMS`,
`CONFIDENCE`, bearing and distance from the pad, `NOTICE_STATE`, the branch
it is assigned to and its `ESTIMATE_ROLE`. An estimate from notices sets
`TRAJECTORY_SOURCE` to `HAZARD_NOTICES` and carries `AZIMUTH_FIT`; paths
other than the ascent in the top-level samples are `BRANCHES`.
`scripts/e2e/lam-hazard-links.mjs` checks the IDL against the last release
and copies links and an estimate through JS, C++ and Go.

### A hazard notice is placed polygon by polygon (1.346.0)

One notice can hold several polygons on different parts of a flight, such as a
pad polygon and a droneship polygon in one USCG launch hazard area. The link
facts stay per notice on `lamHazardArea`: `NOTICE`, `MATCH_BASIS`,
`MATCHED_TERMS`, `CONFIDENCE` and `NOTICE_STATE`. Placement is per polygon, in
`POLYGONS:[lamHazardPolygon]`, one entry for each `$AVL` polygon in ascending
`POLYGON_INDEX` (the value in `RING_POLYGON_INDEXES`). Each entry carries its
bearing and distance from the pad to that polygon's OUTER-ring centroid, plus
`BRANCH_KIND`, `BRANCH_ID` and `ESTIMATE_ROLE`. The notice-level bearing,
distance, branch and role fields from 1.345.0 are superseded, and writers leave
them unset. A reader uses them only when `POLYGONS` has no entries. They are
not marked `(deprecated)` because that would remove their accessors.
`AZIMUTH_FIT` is fitted to the polygons whose `ESTIMATE_ROLE` is `FITTED`.
`scripts/e2e/lam-hazard-polygons.mjs` checks the IDL against the last
release, copies placements through JS, C++ and Go, and reads records across
1.345.0 and 1.346.0.

### A path window is stated in minutes or in revolutions ($SCN, 1.347.0)

`SCNDisplayStyle` states an orbit path window in one of two units, and the
field name says which. `PATH_AHEAD_MIN` and `PATH_BEHIND_MIN` hold minutes.
`PATH_AHEAD_REV` and `PATH_BEHIND_REV` hold revolutions of the object's own
orbital period. A group or folder applies revolutions to each member with that
member's own period. When a revolutions field is set, it replaces the minutes
field in the same direction. Minutes stay for an object that does not orbit,
and for records written before 1.347.0. Readers treat NaN and 0 as unset.
`scripts/e2e/scn-path-revolutions.mjs` checks the IDL against the last
release, copies the windows through JS, C++ and Go, and reads records across
1.346.0 and 1.347.0.

### Spacecraft hardware catalog lives in SDS ($SPC / $SUE / $CAR, 1.348.0)

What a spacecraft supplier publishes about a bus, part or instrument is typed SDS records, never a CSV carried in
`$FIL`. `$SPC` (wide ordinal 336) is one product: `KIND` bus or payload, `ROLE` product or reference, and the ratings in
group tables (`SPCMass`, `SPCGeometry`, `SPCPower`, `SPCInterface`, `SPCThermal`, `SPCRadio`, `SPCSolar`, `SPCSensing`,
`SPCActuation`). Each product column of the spacecraft-products module is one field, named by upper-casing the column
(`payload_limit_w` is `PAYLOAD_LIMIT_W`); the unit stays in the name. `$SUE` (337) is one supplier directory row: organization,
capability, the page that says so, and the date it was read, with `PRODUCT_IDS` joining `$SPC.ID`. `$CAR` (335) is one civil
aerospace reference (aircraft, balloon, instrument, company, launch service, program update) with its own `EVIDENCE` rows.

Unknown is not zero. A number defaults to NaN (a count to -1) and an absent group table says nothing, so an explicit 0 is
data. A writer never fills a field from a sibling product. Vendor data is facts with a source link and an access date:
`$SPC.URL` and `RETRIEVED_UTC` are the primary source, every other source is an `SPCSource` with its own URL and date, and
`SPCSource.FIELDS` names the fields it supports, so one fact can carry its own source. No vendor datasheet text, vendor CAD or
logo is carried (photos and our own 3D model are, by CID: see below). `$SPC.ID` joins `$OPP.ID` and, for a bus, `$BUS.ID`; `$OPP` stays the per-source mass and dimension truth and
`$BUS` the bus design. A `$CAR` is never a spacecraft product, bus or payload and its ID is never a `$SPC.ID`.

`scripts/e2e/spacecraft-hardware-records.mjs` takes real rows of the module's three sheets
(`scripts/e2e/fixtures/spacecraft-hardware/module-sample.json`, covering every column and enum value), writes them as records,
copies them through JS, C++ and Go byte for byte, reads them back as the same sheet cells, and reads them across 1.347.0.

### Plans and measure results live in SDS ($PLN / $MSR, 1.351.0)

A space plan in the sense of JP 3-14 Chapter IV is `$PLN` (wide ordinal 339): objective, period, the plan's `$SCN`, phases
with the minimum essential level of each capability (`PLNCapabilityLevel` names the `TASK_ID` whose measure gives its
computed level), space tasks with their measure of performance (`MOP_KIND`, `MOP_BLOCK_S`, `MOP_MIN_COUNT`, `MOP_MASK_DEG`,
`MOP_REQUIRED`, `AREA` as `GJNGeometry`) and effectiveness, courses of action (`PLNVariant`, a branch `$SCN` with its
decision points) and degraded cases (`PLNDegradation`, plan-level so every variant runs under the same case). `NOTIONAL`
defaults to true. A measure's value is never in the plan: each one is a `$MSR` (338) for one block, one task and one case
(`VARIANT_ID`, `DEGRADATION_IDS` applied together). `BASIS` says COMPUTED, REASONED or ASSUMED. A computed value states
its method, `PROPAGATOR` (`tmxPropagatorKind`) and steps. `INPUTS` reuses `XRCArtifact`: every input, the `$PLN` revision
among them, by standard, CID and `AVAILABLE_AT`, so a result publishes without rewriting the plan and cites the
revision that named its measure. A plan or task keeps no JSON and no untyped parameters: an added jammer or weather
condition is a record (`RECORD_STANDARD`, `RECORD_CID`). `scripts/e2e/plan-measure-records.mjs` checks the IDL against
1.350.0, copies one plan and six results through JS, C++ and Go byte for byte, resolves every reference, checks the JSON
keys, and reads a `$REC` carrying them with the 1.350.0 bindings.

`$MSR` 1.350.1 (package 1.354.0, `DigitalArsenal/spacedatanetwork-stack#3222`) names its providers with `PROVIDERS:[MSRProvider]`:
`ID` (required: the entity or target ID the run used, so an owned satellite with no NORAD number can be named),
`NORAD_CAT_ID` (0: none) and `SHARE` (NaN unknown; the fraction 0 to 1 of the block's met time during which the member
counted toward the condition). Listed by `SHARE`, highest first, a tie by `ID`. `PROVIDER_NORAD_CAT_IDS` is deprecated in
place (the slot is never reused): a writer sets `PROVIDERS` only and a reader reads only `PROVIDERS`.

Weather, comparison and maneuver life cost (package 1.356.0, `DigitalArsenal/spacedatanetwork-stack#3258`, `#3259`, `#3260`), all appended:
`$ACW` windows carry `CLOUD_FRACTION` (NaN unknown), `USABLE` (`acwUsability`, UNKNOWN is never read as usable) and
`UNUSABLE_REASONS`; `ACWResult.WEATHER` is a list of `ACWWeatherSource` (the `$WXF` CID, MODEL_ID, VARIABLE, VALID_TIME_MS,
INIT_TIME_MS, LEAD_HOURS, MODEL_CLASS and the cloud threshold applied). `plnMeasureKind` gains PERCENT_USABLE_ACCESS_TIME and
PERCENT_PATH_AVAILABILITY; `PLNTask` the thresholds `MOP_MAX_CLOUD_FRACTION`, `MOP_MIN_LINK_MARGIN_DB`,
`MOP_MIN_SUN_ELEVATION_DEG`, `MOP_MAX_OFF_NADIR_DEG` (NaN: not applied). `$MSR` gains `WEATHER_SOURCE` and the comparison fields
`BASELINE_VARIANT_ID` (absent: not a comparison row; "" is the plan itself), `VALUE_DELTA`, `LONGEST_GAP_DELTA_S`, `RANK`
(1 best, 0 unranked). `$MLC` (wide ordinal 340) is the maneuver life cost: the request values and a list of `MLCFigure`, each with
KIND, VALUE (NaN unknown), UNIT, BASIS, METHOD_ID, IMPLEMENTATION_ID, IMPLEMENTATION_VERSION and INPUTS.

Planning requests and products (package 1.357.0, `DigitalArsenal/spacedatanetwork-stack#3196`, `#3197`), new records, all `NOTIONAL = true` by default and
worded from the public JP 3-14 (10 April 2018, Change 1 of 26 October 2020): `$CTE` 341, `$SPE` 342, `$SSR` 343, `$TLN` 344 (wide ordinals).
`$SSR` has the seven named parts (requester, supported operation, capability requested, area, period, priority, justification); the justification
cites `$MSR` rows by `MEASURE_REFS`, never copies figures; a part the requester did not give is listed in `ASSUMED` (`ssrPart`). `$SPE` is a titled list of
`SPESection` (HEADING, TEXT, TASK_IDS, RESULT_REFS). `$CTE` is a planning record that informs the supported commander's nomination process and is NOT a
nomination: it holds no weapon, munition or means of engagement; windows are `$ACW`/`$MSR` references, `LEGAL_REVIEW` defaults to NOT_REVIEWED.
`$TLN` is a list of `TLNLine` (TASK_ID, UNIT_OR_ASSET_ID, NORAD_CAT_ID, START_TIME, STOP_TIME, RESULT_REFS). E2E: `scripts/e2e/plan-requests-records.mjs`.

Product photos and our 3D model of the product (package 1.358.0, `DigitalArsenal/spacedatanetwork-stack#3276`, owner decision
2026-12-20), appended to `$SPC`: `PHOTOS:[SPCPhoto]` and `MODEL_3D:SPCModel3D`. They live in `$SPC` itself, not in a linked
record: they are facts about one product with its lifetime and signature, they carry no bytes (a CID each), and a second record
type would add an ordinal and a join for every reader. `SPCPhoto`: `CID`, `MEDIA_TYPE`, `WIDTH_PX`/`HEIGHT_PX` (-1 unknown), `VIEW`
(`spcPhotoView` WHOLE, DETAIL, IN_CONTEXT), `SOURCE_URL`, `RETRIEVED_AT`, `SOURCE_SHA256` (of the exact bytes retrieved), `LICENSE`
(verbatim; empty means unknown terms, never public domain) and `ATTRIBUTION`. `SPCModel3D`: `CID`, `FORMAT` (`spcModelFormat` GLB),
`METHOD` (`spcModelMethod` MANUAL, PHOTOGRAMMETRY, PARAMETRIC, GENERATIVE), `METHOD_NOTES`, `PHOTO_CIDS` (each a `PHOTOS[].CID` of
the same record), `VERSION` (-1 unknown) and `CREATED_AT`. The model is ours, never vendor CAD. The bytes are never inlined.

DOP under a jammer (package 1.359.0, `DigitalArsenal/spacedatanetwork-stack#3298`), all appended: `plnMeasureKind`
`PERCENT_TIME_DOP_UNDER_LIMIT` with `PLNTask.MOP_MAX_PDOP` (NaN: not applied; `MOP_MIN_COUNT` below 4 is read as 4); on `$MSR`
`MIN_IN_VIEW` (-1 unknown), `GDOP_MAX`, `PDOP_MAX`, `HDOP_MAX`, `VDOP_MAX`, `GDOP_MEAN`, `PDOP_MEAN`, `HDOP_MEAN`, `VDOP_MEAN`,
`NO_FIX_S` (NaN unknown, never zero), `AREA_PART` (`msrAreaPart`: UNSPECIFIED is the unpartitioned whole `AREA`, as every earlier
row; INSIDE_DENIAL and OUTSIDE_DENIAL the sampled points inside or outside the denial area of the case's `ADD_JAMMER`
degradations) and `POINT_COUNT` (-1 unknown). The jammer an `ADD_JAMMER` names is a `$CVP` of `INTERFERENCE_ZONE` (`RECORD_STANDARD`
"CVP") whose `METRIC` is `rflBudgetTerm.JAMMER_TO_SIGNAL` (dB, appended last in `$RFL`), `THRESHOLD_VALUE` the receiver's tolerance and
`THRESHOLD_COMPARISON` GREATER_THAN_OR_EQUAL.

Consequence assessment ($CSA, wide ordinal 345, package 1.359.0, `DigitalArsenal/spacedatanetwork-stack#3299`): who one stated event
affects, per third party and by owner and operator. A new record, not an extension: `$CQR` is pair-level and holds no site, `$CSM` is
one pair, `$TMX` scores threats to our own assets and `$CTE` carries no figure by design (it cites a `$CSA` in
`CONSEQUENCES.DEBRIS_REFS`). `EVENT_KIND` DEBRIS_CLOUD (`EVENT` a `$SBM`) or RF_DENIAL_AREA (`EVENT` the jammer's `$CVP`); `AFFECTED`
is `CSAAffected` (KIND, ID, NORAD_CAT_ID, NAME, OWNER with OWNER_SCHEME, OPERATOR_IDS, ENCOUNTER_COUNT, FRAGMENT_COUNT,
MIN_MISS_DISTANCE_M, FIRST_TCA, MAX_PROBABILITY) and `GROUPS` is `CSAGroup` (KEY_KIND OWNER or OPERATOR, KEY, AFFECTED_COUNT,
ENCOUNTER_COUNT, MAX_PROBABILITY). The module orders both lists and a reader never sorts or counts. OWNER is the catalog's own code,
never converted between schemes. `NOTIONAL` defaults to true; unknown is NaN or -1.

`$SBM` states what produced it (package 1.359.0, `DigitalArsenal/spacedatanetwork-stack#3301`), appended: `IMPACTOR_VELOCITY_X_KM_PER_S`,
`IMPACTOR_VELOCITY_Y_KM_PER_S`, `IMPACTOR_VELOCITY_Z_KM_PER_S` (NaN: not stated, never zero), `IMPACTOR_OBJECT_CLASS` (`sbmObjectClass`,
UNKNOWN: not stated), `ENFORCE_MASS_CONSERVATION` (`sbmMassConservation` UNSPECIFIED, OFF, ON) and `EXPLOSION_SCALE_FACTOR` (NaN: the
model's own value).

### Peer-to-Peer Operations, PvP Wargaming & Hardware-Backed Mobile Identity (package 1.360.0, `#3319`)

Five new wide standards (`$ADJ` 346, `$DVA` 347, `$OPS` 348, `$ORD` 349, `$WRS` 350) plus strictly append-only extensions
for unified P2P operations (Epic `#3318`, owner-approved 2026-12-20):
- **`$OPS` (348):** Operational session and wargame governance binding a `$SCN` CID, root `$SRM` room, execution mode
  (`FREE_COLLAB`, `EXERCISE`, `PVP_REFEREE`, `PVP_COMMIT_REVEAL`, `LIVE_OPS`), fog-of-war mode (`FULL_VISIBILITY`,
  `COMPARTMENTED_GSD`, `OPTIMISTIC_COVERT_COMMIT`), clock authority, per-faction compartment rooms/belief topics, entity
  control assignments, and ROE policy.
- **`$ORD` (349):** Signed operational order, live CRDT scenario patch (`#2801`), exercise inject (`#2802`), and
  commit-reveal turn order (`COMMIT_HASH_SHA256`, `REVEAL_NONCE`, `RNG_SEED_SHARE`) with `$ENC` E2EE.
- **`$ADJ` (346):** Deterministic turn and engagement adjudication record linking input `$ORD` CIDs, combined RNG seed,
  WASM module SHA-256, `$XRC` receipt, engagement events (`$DMG`/`$SBM`/`$CSA`/`$RFL` CIDs), per-faction encrypted `$GSD`
  belief snapshots, and `STATE_HASH_SHA256` with referee/peer attestations.
- **`$DVA` (347):** Hardware-enclave device attestation (Apple Secure Enclave / App Attest, Android StrongBox / Key
  Attestation, TPM2) and delegated post-quantum (`ML-DSA-65`, `X25519+ML-KEM-768`) subkey certificate signed by the root
  `$EPM` identity; hardware-attested devices unlock Trust Tier 5 while software keys cap at Tier <= 4, with instant
  single-device revocation.
- **`$WRS` (350):** Ephemeral pubsub-only WebRTC SDP/ICE signaling and SFrame-E2EE tactical PTT floor control.
- **Append-only extensions:** `$COT` gains author/room/`$DVA` binding, OPSEC disclosure posture (`cotDisclosureMode`),
  mock-location anti-spoofing flag, `$ENC` E2EE, and signature; `$PRS` gains synchronized clock fields (`CLOCK_SEQ`,
  `WALL_ANCHOR_UTC_MS`, `SIM_EPOCH_TAI_MS`, `DRIFT_BOUND_MS`, `IS_CLOCK_AUTHORITY`, `RTT_PROBE_NONCE`); `$SRM` gains
  `OPERATION_KIND`, `PARENT_ROOM_ID`, `SESSION_CID`, `EPHEMERAL_TRACKS_PERSIST`, `MAX_KEY_EPOCH_MEMBERS`; `$SCN`, `$WKS`,
  `$RFE` gain `SIGNATURE_ALGORITHM` (`ml-dsa-65` parity; `$RPC.SIGNATURE_TYPE` updated); `$WPN`, `$DMG`, `$ARM`, `$MSL`,
  `$EWR`, `$FCS` gain typed entity/epoch/frame/faction identifiers and orbital-warfare enums/subtables.
E2E: `scripts/e2e/p2p-ops-records.mjs`.

Space weather in link figures (package 1.361.0, `DigitalArsenal/spacedatanetwork-stack#3304`, `#3282`, `#3305`), all appended, no new
standard. `$MSR` `SPACE_WEATHER_SOURCES` is a list of `msrSpaceWeatherSource` (NONE, SWS_SERIES, SWA_MESSAGE, SPW_INDICES, ION_OBSERVATION,
CLIMATOLOGY), because one figure can take scintillation from `$ION` and blackout from `$SWS`; empty is not stated and a reader refuses it on
a path or link-margin row; `WEATHER_SOURCE` keeps the tropospheric weather. `OUTAGE_CAUSES` is a list of `MSROutageCause`
(`LIMITING_CONSTRAINT` in `$RFL`'s `rflConstraint`, the vocabulary `$ACI` and `$CVP` already share, `LIMITING_CONSTRAINT_NOTE`, `OUTAGE_S`,
`MAX_LOSS_DB`): per step the condition failed, the largest loss term, or the geometric or budget condition when the clear-sky budget alone
fails; highest first, adding up to the block's failed time. `$MSR` now includes `$RFL`. `rflConstraint` gains `IONOSPHERIC_SCINTILLATION`
and `IONOSPHERIC_ABSORPTION`. A site's rain climate is two `$SIT` `sitQuantityKind` values, `RAIN_RATE_0_01_PERCENT` (mm/h, ITU-R P.618's
R0.01) and `RAIN_HEIGHT` (km above mean sea level, ITU-R P.839), each a `SITQuantity` whose `CITATION` names the source and edition
(`SOURCE_FIELD` "map:<file>" or "series:<id>"). `$ION` gains `S4_FREQUENCY_HZ`, the ray (`RAY_ELEVATION_DEG`, `RAY_AZIMUTH_DEG`,
`IPP_LATITUDE_DEG`, `IPP_LONGITUDE_DEG`, `IPP_HEIGHT_KM`; NaN not stated), `SIGNAL_SYSTEM` (`ionoSignalSystem`) and `SIGNAL_CODE` (RINEX 3
signal-strength code, "S1C"). E2E: `scripts/e2e/space-weather-link-records.mjs`.

A metric field on a grid (package 1.361.0, `DigitalArsenal/spacedatanetwork-stack#3331`), appended to `$CVG`, no new standard. A field a
`$CVP` is contoured from, such as a jammer's J/S at every cell, is a `$CVG` that `$CVP.CVG_COVERAGE_ID` names: `METRIC` (`rflBudgetTerm`,
JAMMER_TO_SIGNAL), `METRIC_UNITS` (a field without a unit is refused) and `METRIC_VALUES` (per cell; NaN not evaluated, never zero).
`GRID_SCHEME` "ENU_RASTER" is a `GRID_WIDTH` x `GRID_HEIGHT` raster on a local east-north plane, row-major (cell x, y is entry
y * GRID_WIDTH + x, x east, y north), `CELL_INDEXES` absent, each cell's centre in `CELL_LONGITUDE_DEG` and `CELL_LATITUDE_DEG`; the sample
height is `CELL_ALTITUDE_M` above `ALTITUDE_REFERENCE` (`cvpAltitudeReference`; TERRAIN for a receiver's antenna height above the ground)
or `FIXED_ALTITUDE_M` (NaN not stated). `CONTRIBUTING_EMITTERS` (the jammer INTERFERER, the wanted signal WANTED), `RECEIVERS` and
`PROVENANCE` (a field without it is refused; the wanted signal's received power is a RECEIVED_POWER model binding with its unit and
source) are `$CVP`'s own tables: `$CVG` now includes `$CVP`, and a contour copies them across without translating. The field carries no
threshold: the receiver's tolerance is the `$CVP`'s `THRESHOLD_VALUE`, so one field gives one zone per tolerance. An instantaneous field
states `WINDOW_START` = `WINDOW_STOP`. E2E: `scripts/e2e/cvg-metric-field-records.mjs`.

Courses of action kept with the plan and a reversible desired effect (package 1.361.0, `DigitalArsenal/spacedatanetwork-stack#3317`,
`#3326`), all appended, no new standard. A `PLNVariant` is a course of action other than the plan's own: it states a branch `$SCN`, a
change list `CHANGES` of `PLNVariantChange`, or both, and a reader refuses a variant with neither. Each change has `KIND`
(`plnChangeKind`: ADD_ENTITY, REMOVE_ENTITY, ADD_SITE, REMOVE_SITE, ADD_LINK, REMOVE_LINK), `TASK_ID` (empty: every task), `TARGET_ID`,
`NORAD_CAT_ID` (0: none), `RECORD_STANDARD` / `RECORD_CID` for what is added, and `NOTE`; changes apply in order over the variant's
scenario (its branch `$SCN` when stated, else the plan's). The plan's own course of action is the plan itself (`$MSR.VARIANT_ID` empty),
with its decision points in `PLN.DECISION_POINTS`; there is no BASE flag, so the plan's case has one name. `$CTE`
`DESIRED_EFFECT_REVERSIBILITY` (`cteEffectReversibility` UNSPECIFIED, REVERSIBLE, IRREVERSIBLE) says whether the effect in
`DESIRED_EFFECT_TEXT` is reversible; UNSPECIFIED is not stated, never either. E2E: `scripts/e2e/plan-coa-changes-records.mjs`.

The side of a plan task's set and the gap intervals of a measure (package 1.361.0, `DigitalArsenal/spacedatanetwork-stack#3343`,
`#3344`), all appended, no new standard. `PLNTask.SET_SIDE` (`plnSide`: UNSPECIFIED, FRIENDLY, ADVERSARY, NEUTRAL) says whose satellites
the task's set is, relative to the plan's author, not as exercise colors (`$OPS` `opsFactionSide` is not reused, and `$PLN` does not
include `$OPS`). UNSPECIFIED is the plan's own set, as every task written before it; there is no separate OWN value. Only an own set is
tasked, so a `$TLN` lists no other; a reader states a FRIENDLY, ADVERSARY or NEUTRAL measure apart from the plan's own capability, so the
other side's coverage is a task of the plan. `PLNTask.MOP_GAP_THRESHOLD_S` (NaN not stated) is the gap length the measure counts.
`$MSR.GAPS` lists every interval of the block when the condition did not hold (`MSRGap`: `START_TIME`, `STOP_TIME`, `DURATION_S`), from
the sweep that gives `LONGEST_GAP_S`, cut at the block's edges, longest first (a tie by `START_TIME`), the first one's length being
`LONGEST_GAP_S`; empty is no gap when `LONGEST_GAP_S` is 0, else not stated. `GAP_COUNT_OVER_THRESHOLD` counts those at least the task's
threshold long (-1 not stated). The engine fills them (OrbPro, `#3344`). E2E: `scripts/e2e/plan-side-gaps-records.mjs`.

### Hardened Identity, Routing, Org Groups, Commerce & Storage Schemas (`#3356`, `#3234`)

New wide standard **`$OGR`** (wide ordinal 351) plus strictly append-only hardening extensions across `$EPM`, `$QRP`, `$STF`, `$PUR`,
`$ACL`, `$TNR`, `$TRE`, `$PNM`, `$DPM`, `$PIN`, and `$PRR`:
- **`$OGR` (351):** Signed hierarchical Organization User Groups (`Org -> Division -> Team -> Sub-team -> User`) and TreeKEM key epochs
  (`ogrRecordKind`: `GROUP_DEF`, `GROUP_EDGE`, `GROUP_EPOCH`; `ogrMemberRole`: `MEMBER`, `GROUP_ADMIN`, `ORG_ADMIN`; `OGRTreeNode`
  ratchet nodes). Explicitly separate from `$EGP` (public orbital/catalog entity grouping).
- **`$EPM` & `schema/EPM/CANONICAL_SERIALIZATION.md` (`#3234`, `#3356`):** Appends `epmKeyRole` (`CryptoKey.KEY_ROLE`), `REVISION_SEQ`,
  `PREVIOUS_EPM_CID`, `EXPIRES_AT_MS`, `REVOKED`, `TRANSPORT_BINDING_SIGNATURE`, and `PHOTO_CID`. Annex rule 9 normatively includes
  `SIGNATURE_ALGORITHM`, `DOMAIN_PROOFS`, `KEYS[].KEY_ROLE`, and all 1.0.14 fields inside the canonical JCS preimage whenever present /
  non-default, keeping pre-1.0.14 records that omit them byte-identical.
- **`$QRP`:** Appends `qrpFilterOp.Prefix`, `QRPRoutingTag` (tag, user-signed routing lease, home-node EPM CID, multiaddrs),
  `ROUTING_TAGS`, `NONCE`, `EXPIRES_AT_MS`, `SIGNATURE_ALGORITHM`, and `SIGNATURE`.
- **`$STF` / `$PUR` / `$ACL`:** Appends Gateway Token Mode fiat methods (`Fiat_ApplePay`, `Fiat_GooglePay`, `Fiat_SamsungPay`,
  `Fiat_PayPal`, `Fiat_Card`), `PAYMENT_PROVIDER_ID`, algorithm fields, `REVISION_SEQ`, `REVOKED`/`REVOKED_AT_MS`, fail-closed
  `$ACL.STATUS_EXPLICIT` guard (defeating the `Active = 0` vtable default), double-signed invite claim fields (`INVITE_ID`,
  `INVITE_NONCE`, `ORG_INVITE_SIGNATURE`, `CLAIMANT_EPM_CID`, `CLAIMANT_SIGNATURE`), `GROUP_ID`, and `SEAT_LIMIT`.
- **`$TNR` / `$TRE` / `$PNM`:** Appends `SIGNATURE_ALGORITHM`, `EXPIRES_AT_MS`, `REVISION_SEQ`, `SCOPE` on `$TNR`/`$TRE` with normative
  canonical signing preimage specs (`SDN-TNR-V1`, `SDN-TRE-V1`), and `SIGNATURE_SCOPE` (`full-envelope-v1`), `PUBLISHER_PEER_ID`,
  `EXPIRES_AT_MS` on `$PNM`.
- **`$DPM` / `$PIN` / `$PRR`:** Appends `dpmStorageBackend`, `dpmAccessPolicy`, `EXPIRES_AT_MS`, `REVISION_SEQ`, `REVOKED` on `$DPM`;
  `pinClass` `PEER_EPM_CACHE = 10`, `ROOM_DAG = 11`, `ORG_CLUSTER = 12`, `PINRule` `TTL_SECONDS`/`MAX_BYTES`, and `PIN`
  `SIGNATURE_ALGORITHM`/`SIGNATURE`; and `peerRegistryTrustCategory` `Ultimate = 5`, `Never = 6` on `$PRR` so Go never serializes
  out-of-domain ordinals (`-1`/`5`).
E2E: `scripts/e2e/rev3-hardened-schemas.mjs`.

### Entity Axes Reference Frame & Weather Layer Descriptors (package 1.365.0, `#2941`, `#3221`)

Strictly append-only additive extensions on `$SCN` and `$WXF`, no new standard code and zero changes to existing ordinals or slots:
- **`$SCN` (`#2941`):** Appends `enum scnEntityAxesFrame : byte` (`UNSPECIFIED = 0`, `VELOCITY = 1`, `LVLH = 2`, `BODY = 3`,
  `RIC = 4`, `VVLH = 5`, `ENU = 6`, `NED = 7`, `NEU = 8`, `TEME = 9`, `FIXED = 10`, `INERTIAL = 11`) and
  `SCNDisplayStyle.RIC_AXES_FRAME: scnEntityAxesFrame = UNSPECIFIED`. Preserves the distinction between local `VELOCITY`,
  orbital `LVLH`, spacecraft `BODY`, `RIC`, geodetic `VVLH`, topocentric `ENU`/`NED`/`NEU`, `TEME`, `FIXED`, and `INERTIAL`;
  `UNSPECIFIED` inherits the object's or group's default frame and stays independent of `SCNBodyDisplay.AXES_FRAME` (the centered globe).
- **`$WXF` (`#3221`, part of `#3213`):** Adds `table WXFRampStop` (`POSITION: double`, `COLOR_RGBA: uint32` in `0xRRGGBBAA`) and
  appends `DISPLAY_NAME`, `DISPLAY_UNITS`, `DISPLAY_SCALE = 1`, `DISPLAY_OFFSET`, `DISPLAY_MIN = nan`, `DISPLAY_MAX = nan`,
  `COLOR_RAMP_NAME`, `COLOR_RAMP_STOPS: [WXFRampStop]`, and `COMPONENT_VARIABLES: [wxfVariable]` on `table WXF` for values-less
  weather-layer descriptor records (one per lane or layer; `GRID` stays required).
E2E: `scripts/e2e/scn-wxf-additive.mjs`.

### STK HPOP Integrator & Drag Options on `$OCM` (package 1.366.0, `#3446`)

Strictly append-only additive extensions on `$OCM` (`2.1.12 -> 2.1.13`), no new standard code and zero changes to existing ordinals or slots:
- **`OCMIntegrator`:** Appends `ALGORITHM: pcfIntegratorAlgorithm = UNSPECIFIED` (reusing `$PCF`'s existing `pcfIntegratorAlgorithm` enum already included by `$OCM`) so STK HPOP / FFM numerical integrators (`RK4`, `RK78`, `DOPRI5`, `DOPRI853`, `GAUSS_JACKSON_8`, `BS`, etc.) travel typed instead of free text.
- **`Perturbations`:** Adds `enum ocmAtmosphereRotation : ubyte` (`UNSPECIFIED = 0`, `NON_ROTATING = 1`, `COROTATING = 2`) and `enum ocmHorizontalWindModel : ubyte` (`UNSPECIFIED = 0`, `NONE = 1`, `HWM14_QUIET = 2`, `HWM14_TOTAL = 3`), and appends `HARRIS_PRIESTER_EXPONENT: double = nan`, `DRAG_COROTATING_ATMOSPHERE: ocmAtmosphereRotation = UNSPECIFIED`, and `HORIZONTAL_WIND_MODEL: ocmHorizontalWindModel = UNSPECIFIED` for direct consumption by FFM's `plugin_set_force_model_v2` and `plugin_set_drag_options`.
E2E: `scripts/e2e/ocm-hpop-settings.mjs`.

### Additive Backlog Wave: Polar Terrain Tiles, Launch Status, Artificial Satellite Toggle, DataProxy Category & Covariance Producer Provenance (package 1.367.0, `#1549`, `#2063`, `#2386`, `#106`)

Strictly append-only additive extensions across `$DTT`, `$LDM`, `$SCN`, `$PLG`, `$OEM`, and `$CQR`; zero new standard codes and zero changes to existing ordinals or field slots:
- **`$DTT` (`1.191.1 -> 1.191.2`, `#1549`):** Appends `dttTilingScheme.POLAR_STEREOGRAPHIC_BODY` (6), `dttPayloadFormat.HEIGHTMAP_UINT16_TILE_RANGE` (7), and `PROJECTION_ORIGIN_LATITUDE_DEG`, `PROJECTION_CENTRAL_MERIDIAN_DEG`, `GRID_ORIGIN_X_M`, `GRID_ORIGIN_Y_M`, `GRID_ROOT_SIZE_M` on `table DTT` for polar stereographic relief tiles.
- **`$LDM` (`1.0.2 -> 1.0.3`):** Appends `CUSTOMER`, `PAD`, `STATUS_REASON`, `SOURCE_URL`, `SOURCE_TIMESTAMP`, `PREVIOUS_NET`, `PREVIOUS_STATUS`, and `CANONICAL_ID` on `table LDM` for launch stand-downs, reschedules, and cross-publisher identity.
- **`$SCN` (`1.136.18 -> 1.136.19`, `#2063`):** Appends `SHOW_ARTIFICIAL_SATELLITES: scnToggle = UNSET` on `table SCNBodyDisplay`.
- **`$PLG` (`1.0.19 -> 1.0.20`, `#2386`):** Appends `pluginCategory.DataProxy` (22) for pass-through proxy modules distinct from ingest `DataSource` (migrates forward to `DATA_SOURCES_AND_INGEST`).
- **`$OEM` (`1.1.7 -> 1.1.8`) & `$CQR` (`1.219.5 -> 1.219.6`, `#106`):** Includes `$PVN` and appends `COVARIANCE_PROVENANCE: PVN` on `ephemerisDataBlock` (`$OEM`) and `CQRObjectSource` (`$CQR`), carrying `PVN.PRODUCER` and `PVN.PRODUCER_SHA256` for the verified-covariance-producer gate in `conjunction-assessment` (`screen_catalog`). Absent covariance provenance keeps existing operator-file behavior.
E2E: `scripts/e2e/additive-wave-1367.mjs`.

### Minimized Conjunction Screening Events on `$CQR` (package 1.368.0, `#3502`, `#1392`)

Strictly append-only additive extension on `$CQR` (`1.219.6 -> 1.219.7`), zero new standard codes and zero changes to existing ordinals or field slots:
- **`CQRScreeningControls`:** Appends `OMIT_EVENT_DETAILS: bool = false`. When `true`, screening providers omit per-event `CONJUNCTION_MESSAGE`, `PRIMARY_STATE`, `SECONDARY_STATE`, `PRIMARY_SIGMA_RTN_M`, and `SECONDARY_SIGMA_RTN_M` payloads while preserving IDs, names, NORAD catalog numbers, TCA, miss distance, relative speed, probability value/kind, dilution threshold, covariance basis, and RTN relative position/velocity. Default `false` preserves full per-event payloads.
E2E: `scripts/e2e/cqr-omit-event-details.mjs`.

### Derived SAR Inspection Geometry on `$OCM` & Gates Burn Execution Errors on `$MNV` (package 1.369.0, `#3512`, `#1339`)

Strictly append-only additive extensions on `$OCM` (`2.1.13 -> 2.1.14`) and `$MNV` (`0.0.4 -> 0.0.5`), zero new standard codes and zero changes to existing ordinals or field slots:
- **`$OCM` (`2.1.13 -> 2.1.14`, `#3512`):**
  - **`OCMRadarInputs`:** Appends `WAVELENGTH_M: double = nan`, `AZIMUTH_BEAMWIDTH_DEG: double = nan`, and `ELEVATION_BEAMWIDTH_DEG: double = nan` for derived radar carrier wavelength (`c / f`) and uniform-aperture `-3 dB` beamwidths (`0.886 * lambda / D`).
  - **`OCMInspectionGeometry`:** Appends `TARGET_MEAN_RADIUS_KM: double = nan`, `LOOK_ANGLE_MIN_DEG: double = nan`, `LOOK_ANGLE_MAX_DEG: double = nan`, `LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG: double = nan`, and `LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG: double = nan` for sample-derived mean target geocentric radius and spherical-Earth off-nadir look angles (`R_E = 6378.137 km`).
- **`$MNV` (`0.0.4 -> 0.0.5`, `#1339`):**
  - **`MNV`:** Appends Gates' four 1-sigma burn execution error terms (JPL Technical Report 32-504, 1963): `EXECUTION_SIGMA_MAGNITUDE_FIXED: double = nan` (`s_mf`, km/s), `EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL: double = nan` (`k_m`, dimensionless fraction of `|delta-V|`), `EXECUTION_SIGMA_POINTING_FIXED: double = nan` (`s_pf`, km/s per axis orthogonal to `delta-V`), and `EXECUTION_SIGMA_POINTING_PROPORTIONAL: double = nan` (`k_p`, dimensionless / rad).
E2E: `scripts/e2e/ocm-sar-mnv-gates.mjs`.

### Orbit Explanation Comparison `$OXC` (package 1.376.0, `#151`, stack `#3600`)

New wide standard **`$OXC`** (wide ordinal 352): which physical explanation of an orbit change predicts the object's later orbit. Zero changes to existing ordinals or field slots.
- **`COMPARISON`:** each explanation (`oxcMechanism`: `PASSIVE`, `DENSITY_ERROR`, `DENSITY_RAMP`, `DRAG_AREA_RAMP`, `IMPULSIVE`, `SUSTAINED_THRUST`, `DENSITY_PULSE` (with its peak time, length and stated limit), or `OTHER` for a supplied trajectory) with its parameters, parameter count, chi-square and upper tail on the fit arc and on the untouched holdout, BIC and RMS errors; rankings, margin, thresholds and `oxcOutcome` (`RESOLVED_WITHIN_MODEL_SET`, `AMBIGUOUS`, `NO_SUPPORTED_HYPOTHESIS`, `POOR_START_SET`, `BURN_OR_STORM_DRAG`, `BURN_SPACE_WEATHER_UNKNOWN`, `BURN_ERRORS_TOO_SMALL`). `EARLIER_ARC` tests the stated errors on an earlier arc of the same object; a burn is not resolved when the unchanged orbit missed there. `SPACE_WEATHER` says whether a geomagnetic storm (NOAA G1, Kp 5- or more) disturbed the arc and names it; a burn is never resolved in a storm or when that is unknown. `NOT_COMPARED` names the producer's explanations left out, so an outcome is read only against those compared. `START_FIT` says how well the orbit record fits the states it was made from. `oxcRunStatus` says what a caller that flies the candidates must do next. `FLY_NEXT` names the candidates to fly; `SEARCH` and each candidate's `ROUND` carry a coarse-to-fine search.
- **`ERROR_MODEL`:** the predictions' own error: independent sigmas, or the orbit record's error as consider parameters plus a covariance of the rest.
- **`ARC_COVARIANCE`, `DRAW_REQUEST`, `DRAW_SCORE`, `DRAW_MARGIN`:** whole-arc covariances, and weighted predictive draws scored as a Gaussian mixture.
- It never carries intent (`$IHE`) or detection evidence (`$MDE`). Every number is NaN until given.
E2E: `scripts/e2e/oxc-orbit-explanations.mjs`.

### Encrypted Records `$FET` & the Marks of `$EPM` (package 1.384.0, stack `#829`, `#4030`)

- **`$FET` (new, wide ordinal 356):** the trailer of an encrypted record of any standard: which bytes are encrypted, the record key wrapped for 1 to 64 readers with X25519 and ML-KEM-768, a check of that key, and the writer. The header of `schema/FET/main.fbs` is the whole format, cipher and signature included. FlatSQL is the one implementation.
- **An encrypted record is a type of its own:** file identifier `#EPM` instead of `$EPM`, type name `EPM_SEALED`. Never give either to a new standard. A reader refuses one whose trailer is missing.
- **`(encrypted)` marks:** a standard whose root table marks fields encrypts those, nested tables included; one that marks none encrypts every field. Mark only fields a record in the clear may show: a mark means nothing there and changes no byte.
- **`$EPM` (`1.0.15 -> 1.0.16`):** everything is marked except what the network runs on: `KEYS`, `MULTIFORMAT_ADDRESS`, `TRANSPORT_BINDING_SIGNATURE`, `CHAIN_PROOFS`, `SIGNATURE_ALGORITHM`, `SIGNATURE_TIMESTAMP`, `REVISION_SEQ`, `PREVIOUS_EPM_CID`, `EXPIRES_AT_MS`, `REVOKED` and `ENTITY_TYPE`. A field added to `$EPM` is marked unless the network cannot run without it.
E2E: `scripts/e2e/fet-encrypted-records.mjs`.

### Piloted Vehicles `$PVS` / `$PVD` (package 1.382.0, stack `#4032`)

Two new wide standards for a vehicle somebody steers: an aircraft, a rover or a spacecraft. Zero changes to existing ordinals or field slots.
- **`$PVS` (355), piloted vehicle step:** one call to a simulation module, 60 to 120 times a second. `INPUT` (`START`, controls, attracting bodies, air, ground patch, step length and count) or `OUTPUT` (state in the center's fixed axes and in inertial axes, instruments, engines, wheels, moving parts, warnings, the controls in force, checkpoint). SI units and radians; body axes are +X forward, +Y right, +Z down. A table or struct of `INPUT` that is absent leaves the last one sent in force; the heights of the ground are one `[float]`, sent when they change. A body's gravity field is a `$SHC`.
- **`$PVD` (354), piloted vehicle description:** one per vehicle a module offers, for a menu: kind, the bodies it suits (`BODY_RULE`), sources with authors and licence, `REALITY` (`REAL` or `FICTIONAL`; `UNSPECIFIED` is never shown as real), the 3D model by `OPPAssetRef`, masses, sizes and thrust.
- `$GNC` stays the boundary of autonomous flight software and `$ACU` its actuators; a flight worth keeping is written to `$OEM` and `$AEM`.
E2E: `scripts/e2e/pvs-piloted-vehicle.mjs`.

### Light Curves `$LCV` (package 1.386.0, stack `#4047`)

New wide standard **`$LCV`** (wide ordinal 357): brightness over time of one target from one source: a star, an asteroid or comet, or a position on the sky. Zero changes to existing ordinals or field slots.
- **One record per target, one `LCVSeries` per curve.** The rows of a series share band (`BAND_ID` of a `$PHB`), field, aperture and reduction. Each column is a vector as long as `TIME_JD`, or empty when the source does not supply it. `CAMERAS` is the list that `CAMERA_INDEX` points into. A long curve is several records, one `$QRP` page each.
- **Not stated is NaN or empty, never a marker value.** A source's own marker for "not detected" becomes NaN in `MAG` and `MAG_UNC`, with `DETECTED` false; `LIMIT_MAG` stands on every row that has one. Flux density is in janskys: a source in mJy is divided by 1000.
- **Times** are full Julian Dates in `TIME_SYSTEM` at `TIME_REFERENCE`: barycentric time is `TDB` and `SOLAR_SYSTEM_BARYCENTER`, an observed Julian Date is `UTC` and `OBSERVER` with `TIME_UTC_JD` empty. A source's offset is added back (TESS BTJD: 2457000).
- **Moving targets** leave the record's `RA` and `DEC` NaN and carry them per row, with distances, phase angle and `EMISSION_TIME_JD` (always TDB).
- `$PHB` describes the band; `PHBMeasurement` on `$STR` and `$CSO` stays the catalogue brightness of an object, never a time series.
E2E: `scripts/e2e/lcv-light-curve.mjs`.

### Additive Wave on 13 Standards (package 1.387.0, stack `#4106`, `#4183`, `#4138`, `#4058`, `#4015`, `#3514`, `#4135`, `#4089`, `#3560`, `#3517`)

Append-only; no new standard code, no change to an existing ordinal or field slot. A number that is not stated is NaN, or -1 in a count where 0 is a real value.
- **`$GDI` (`#4106`):** `IMAGE_TIME_UNCERTAINTY_S` (1-sigma), `EPOCH_SOURCE` (`gdiEpochMethod`), `POSE_FIT_RMS_PX` and `EPHEMERIS_REF`, for a picture whose capture time was worked out afterwards. `UNSPECIFIED` is never read as a logged shutter time.
- **`$FBL` (`#4106`):** `EVENT_ORIGIN` (`fblEventOriginClass`) and `PEAK_TIME_UNCERTAINTY_S`; `fblSourceNetwork` gains `HISTORICAL_FLASH_ARCHIVE` and `SEISMIC_OPTICAL_ARCHIVE`. A flash that is not a meteor is never published as a bolide.
- **`$SKI` (`#4183`):** `WCS` (`SKIWcsProjection`), `RADIOMETRY` (`SKIRadiometry`) and `PROVENANCE` (`$PVN`), under the FITS keyword names; no longer in `TAGS`. A reader that has the CD matrix never multiplies it by CDELT. A calibrated value is `value * SCALE_FACTOR + ZERO_OFFSET`. `flatc` prints 12 decimals in JSON, so `PHOTFLAM` and `PIXAR_SR` come out as 0 there: write JSON from a binding.
- **`$SIT` (`#4138`, `#4058`, `#4135`):** `SiteType` gains `SIGINT_FACILITY`, `DF_ARRAY_SITE`, `NAVAL_SHIPYARD` and `DRY_DOCK`; `DRY_DOCK_SPEC` is the size of one dock (one `$SIT` per dock) and `INTEGRATION_BAY_COUNT` the bays of an assembly building.
- **`$SEN` (`#4138`, `#4015`, `#3514`):** `ARRAY_GEOMETRY`, `RADAR_MODE`, `ILLUMINATORS`, `MOUNTING_CLASS` and `PASSIVE_EMCON_ONLY`. A passive radar's position is the receiver's; its transmitters are `ILLUMINATORS`.
- **`$RDO` (`#4015`):** bistatic range, range rate and baseline, the illuminator and its frequency, the micro-Doppler width and `IS_PASSIVE_BISTATIC`. `BISTATIC_RANGE_KM` is the path from illuminator to target to receiver less the baseline. `ILLUMINATOR_ID` is one of the `ILLUMINATORS` of the `$SEN` that `ID_SENSOR` names. `RANGE`, `RANGE_RATE` and `DOPPLER` stay monostatic.
- **`$EWR` (`#3514`):** `PASSIVE_SENSOR_SPEC` and `SENSOR_ID` (`$SEN.ID`) on the record; `GEOLOCATION_FIX` on `EWRContact`, because a fix belongs to one emitter. Error ellipses are 1-sigma.
- **`$ROC`, `$BUS`, `$LDM` (`#4135`):** `HUMAN_RATED`, `LAUNCH_ESCAPE_SYSTEM` and `EQUIPMENT_BAY`; `RECOVERY_SYSTEM`; the assembly building (`$SIT.ID`), bay, the time it is held and `STACKING_MILESTONES`. `$LCH` is the licensing challenge and has no launch data.
- **`$HEL` (`#4089`):** `PLANETARY_ENVIRONMENT` (absent means Earth), `HOP_DUTY_CYCLE`, and `ROTOR_CONFIGURATION` (`RotorType`, default `MAIN`); `RotorType` gains `COAXIAL_OCTOCOPTER`, `MULTIROTOR_QUAD`, `MULTIROTOR_HEX` and `MULTIROTOR_OCTO`.
- **`$NAV` (`#4058`):** `FLIGHT_DECK_STATE`: deck size, catapults, arresting wires, ski jump, launch and recovery cycle, elevators and air wing. `CUTAWAY_MODE` is a wish for the picture and says nothing about the ship.
- **`$ACR` (`#3560`, `#3517`):** `UNMANNED`, `CARRIER_CAPABLE`, `MISSION_ROLES` (an aircraft can be a `TANKER` and a `UAV` at once), `LAUNCH_RECOVERY_MODE`, `AUTONOMY_PROFILE` and `AERIAL_REFUELING`.
E2E: `scripts/e2e/sds-wave1-records.mjs`.

### Vehicle Wakes `$VWK` (package 1.388.0, stack `#4206`, `#4205`)

New wide standard **`$VWK`** (wide ordinal 359): what a vehicle did to the air and the water it passed through, as straight segments that are written once and never changed. Zero changes to existing ordinals or field slots. 358 is skipped: stack `#4193` names it for `$WLD`.
- **`KIND`** is `CLOUD_PUNCH`, `WATER_WAKE` or `VAPOR_VORTEX`; a reader does not draw `UNSPECIFIED`. A curved path is several segments, in order of `START_EPOCH_TAI_S`.
- **Drawn from the clock alone.** The rule in the schema's header gives the place, age and strength of every point of a segment. `DECAY_S` is the time in which the strength falls to 1/e, not the age at which the segment is gone: a reader that stops drawing at strength `s` keeps a segment until `END_EPOCH_TAI_S - DECAY_S ln(s)`.
- **Epochs, axes and vectors are those of `$PVS`** (`PVSVector`, TAI seconds after J2000 TAI, the center's fixed axes). `SESSION_ID` joins the flight, `VEHICLE_ID` its `$PVD`. `CENTER_NAIF_ID` left out is 399, the Earth, where `$PVS` leaves it 0: a writer copies the center it flew at.
- Not stated is NaN or absent; `DIRECTION_FIXED` is stated where the chord has no length, as in a burst of vapor.
- `$PVS` is the flight itself, `$PFT` a trail of matter that drifts and spreads, `$GCT` the cloud, `$WXF` the weather.
E2E: `scripts/e2e/vwk-vehicle-wake.mjs`.

### Fires `$FIR`, Servicing `$SVC` & Additive Wave on 15 Standards (package 1.390.0, stack `#3181`, `#2535`, `#3555`, `#3544`, `#3375`, `#2828`, `#1977`, `#2578`, `#2231`, `#1971`)

Two new wide standards, **`$FIR`** (wide ordinal 360) and **`$SVC`** (361). Everything else is append-only: no change to an existing ordinal, field slot or default. A number that is not stated is NaN, or 0 in a count.
- **`$FIR` (`#3181`):** one hot spot in one pixel of one overpass, from NASA FIRMS (VIIRS, MODIS) without conversion; the schema's header maps the columns. FIRMS shortens the satellite: `N` is Suomi NPP, `N20` NOAA-20, `N21` NOAA-21, `T` Terra and `A` Aqua. VIIRS confidence is a class, written `l`, `n`, `h` or `low`, `nominal`, `high`; MODIS confidence is a percentage. A writer never turns one into the other. A near-real-time row states no kind, so `EVENT_TYPE` stays `UNKNOWN`. `$AVL` has a field `FIR`: a schema that includes both includes `$AVL` first.
- **`$SVC` (`#2535`):** one servicing operation: life extension, module installation, refueling, or a berthed warehouse. `TRANSFER_STATUS` is read only for `REFUEL`; elsewhere it shows its default, `PLANNED`. The contact is `$DCK`, by `DCK_REF_ID`; the events are `$OOE`.
- **`$OOE` (`#2828`, `#2535`, `#1977`):** `eventCategory` gains `SEPARATION` (9) to `UNBERTH` (20); `SECONDARY_OBJECT_ID` and `ATTACHMENT_MODE` say what was let go or taken and how it is held. `ASSESSMENTS` keeps an assessment that a later one replaces, with `SUPERSEDED` true, and `CONFIRMATION_OUTCOME` is the one that stands. An event that nobody confirmed has a `PLANNED_EPOCH` and no `EVENT_TIME`. A writer always sets `RESULT`: left out, it reads `TOTAL_LOSS`.
- **`$BUS` (`#2828`, `#3555`):** `COMPOSITE_MODULES` and `ATTACHMENT_HISTORY`, for a spacecraft made of several. `$BUS` and `$PLD` gain `LUNAR_NIGHT_SURVIVAL_HR`, `MIN_OPERATING_TEMP_K`, `NIGHT_KEEP_ALIVE_POWER_W` and `THERMAL_SURVIVAL_ARCH`; the two enums have the same members and different names, because one `$REC` holds both.
- **`$DCK` (`#3555`):** `SURFACE_MATING`, the passageway between two elements on a surface. Such a record sets `CONTACT_MODE` to `UNSPECIFIED`: left out, it reads `COOPERATIVE_DOCKING`.
- **`$WTH`, `$LDM` (`#3544`):** `UPPER_AIR_SOUNDING` by pressure level; `WIND_DIR_DEG` is where the wind comes from, and `DRIFT_LAT_DEG` / `DRIFT_LON_DEG` are a position. `WEATHER_CONSTRAINTS` and `SCRUB_WEATHER_CONSTRAINT_ID`: a no-go whose limit was not published leaves `THRESHOLD_VALUE` NaN.
- **`$LAM`, `$CVG` (`#3375`):** `PLUME_OPTICAL_STATES`, `PLUME_VISIBILITY_GRID`, `VIEWING_RECOMMENDATIONS` and `TRAJECTORY_CONFIDENCE`; a `$CVG` names the launch it shows in `PLUME_VISIBILITY_REF_ID`.
- **`$ANI`, `$OPP`, `$IHE` (`#1977`):** a picture of one spacecraft taken by another, with its range, pixel size and `CALLOUTS`; `OBSERVED_CONFIGS`, what such a picture shows of doors, arrays and docked objects; `CUSTODY_STATE` of a released object. The sizes in `OBSERVED_CONFIGS` are read off a picture, so the snapshot names its `ANI_REF_ID` or `SOURCE_CITATION`, and they never fill `DIMENSIONS`.
- **`$SOI` (`#2578`):** `CHARACTERIZATION`: shape, spin, attitude, materials and predicted brightness. `ATTITUDE_QUAT` turns GCRF into the body frame, scalar last, as `$PPS` does.
- **`$ACR` (`#2231`):** `AircraftType` gains `HAPS_SOLAR_UAV`; power source, endurance, ceiling and status.
- **`$RFO`, `$OOA`, `$PLD` (`#1971`):** `SIGNAL_STRUCTURE` with the decoder that reads it, when and by whom the signal was observed and whether its siblings send it; active or passive array and what it serves; `MISSION_ROLE_ASSIGNMENTS`, each with its `BASIS`, so that a reported role is never read as an official one.
E2E: `scripts/e2e/sds-wave3-records.mjs`. It and the E2E of 1.389.0 list what their release adds and hand their cases to `scripts/e2e/lib/additive-wave.mjs`, which holds the checks. A later wave does the same.

### Additive Wave on 11 Standards (package 1.391.0, stack `#4231`, `#4235`, `#4236`, `#3912`, `#4086`, `#2858`, `#3820`, `#3137`, `#3850`)

Append-only; no new standard code, no change to an existing ordinal, field slot or default. A number that is not stated is NaN, or 0 in a count.
- **`$MDE` (`#4231`):** `MDEEvent.DISPOSITION` (`mdeEventDisposition`) says whether a jump is a maneuver, a suspected exchange of two catalog numbers or a change that no propulsion explains, with `IMPLIED_ACCEL_M_S2`, `PROPULSION_BOUND_RATIO`, `INTERMEDIATE_EPOCHS` and `CANDIDATE_SWAP_NORAD_ID`. Only a maneuver has a `$MNV`: the other two stay in `DETECTOR_EVENTS`. The limits are `MAX_CONTINUOUS_ACCEL_M_S2` and `CROSSTAG_BOUND_MULTIPLIER` of `MDEDetectOptions`; the report's `OPTIONS` state those the detector used.
- **`$LDM` (`#4235`):** `LaunchWeatherCriterionType` gains `SEA_STATE` (a WMO code, units "1") and `SIGNIFICANT_WAVE_HEIGHT` (m). The platform's own limits are `$SIT.OFFSHORE_CONSTRAINTS`.
- **`$RFL` (`#4236`):** `rflBudgetTerm` gains `OPTICAL_VISIBILITY_SCORE` (37), from 0 to 1, units "1". `$CVG.METRIC` and `$CVP.METRIC` take their values from this enum, so their bindings change and their schemas do not. It is never a term of a link budget.
- **`$WXF` (`#3912`):** `wxfVariable` gains 11 aerosol fields (71 to 81), at `EntireAtmosphere`: the optical depth at 550 nm of all aerosols and of dust, black carbon, organic carbon, sea salt and sulfate (units "1", `CHANNEL_WAVELENGTH_UM` 0.55), and the column mass of each of the five ("kg m-2"). `flatc` prints 6 decimals of a float in JSON, so a small column mass comes out as 0 there: write JSON from a binding.
- **`$COM`, `$CAT` (`#4086`):** `ROAMING_OVERLAY`: one network's users on another network, with who governs it, who commands it, the host and the fallback, the planned cutover and the launches put off for it. `$CAT` gains `MANUFACTURER_EPM_ID` and `OPERATIONAL_CONTROL_EPM_ID`, who built the spacecraft and who commands it; `OWNER` stays the catalog's own code, and the maker of the bus design is `$BUS.MANUFACTURER_ORGANIZATION_ID`. Each is an `$EPM.ORGANIZATION_ID`; an organization nobody resolved is absent.
- **`$ROC` (`#2858`):** `STAGE` gains `REUSABLE`, `RECOVERY_MODE` (`StageRecoveryMode`), `RATED_REUSE_CYCLES`, its maker, the stages of other makers it mates with, and `HYPERSONIC_L_OVER_D`, whose source is in `FIGURE_SOURCES`. `$BUS.RECOVERY_SYSTEM` stays the spacecraft's own return.
- **`$SEN` (`#3820`):** `QUANTUM_RF_RECEIVER`: a receiver that measures the radio field by a quantum effect, such as Rydberg atoms in a vapor cell. Its frequencies are in Hz, where `ARRAY_GEOMETRY` has MHz; the sensitivity is in uV/(m Hz^0.5).
- **`$BUS`, `$PLD` (`#3137`):** `$BUS.SURFACE_INTERFACES` is what a lander offers at each place it mounts a payload, and `$PLD.HOST_INTERFACE` what a rover needs of it. The two tables have the same fields and different names, because one `$REC` holds both. `$DCK.SURFACE_MATING` stays the passageway between two elements on a surface.
- **`$SIT` (`#3850`):** `SiteType` gains `EXPEDITIONARY_MANUFACTURING_UNIT` (34), a workshop that moves to where it is needed; `MOBILITY_TYPE` says how.
E2E: `scripts/e2e/sds-wave4-records.mjs`. In `added`, a standard with nothing listed carries what a standard it includes gains.

### Whose Motion a Projected Ascent Follows on `$LAM` (package 1.378.0, `#156`, stack `#3737`)

- **`REFERENCE_ASCENT` (append-only):** the flight whose heights and speeds the samples follow, for `PROJECTED` and `HAZARD_NOTICES`. `MATCH` says whether it flew on the launch's own vehicle (`SAME_VEHICLE`, `OTHER_VEHICLE`) and `ORIGIN` who chose it (`PRODUCER`, `REQUEST`). A missing table, or `UNSPECIFIED`, means unknown, never the same vehicle. Thrust, mass and exhaust do not follow from another vehicle's motion.
- **`$PFT` comments:** a ball that lies on the ground before it rises has a growth exponent below 4. No field changes.
E2E: `scripts/e2e/lam-reference-ascent.mjs`.

### Exhaust Source on `$ROC` & the Puff Trail `$PFT` (package 1.377.0, `#153`, stack `#3633`)

- **`$ROC` (append-only):** `STAGE` gains `PROPELLANT_MASS_KG` and `DRY_MASS_KG`; `ENGINE` gains `COUNT`, thrust and specific impulse at sea level and in vacuum, the nozzle exit, the heat release, oxidizer and fuel, and the mass fractions of soot, alumina and water. Each is NaN until stated (`COUNT` is -1), so 0 is data. `FIGURE_SOURCES: [ROCFigureSource]` names the source and `rocFigureBasis` of each figure by field name; a reader that needs a sourced figure refuses one without. The older `THRUST` fields keep their meaning and slots.
- **`$PFT` (new, wide ordinal 353):** a drifting, fading trail as one row per released puff. The rule in the schema's header gives a puff's Earth-fixed center, axis, radii and optical depth at any clock time as a closed function of its age. A reader never steps, remembers state, or takes anything from a neighbouring puff. Every number of a puff is NaN until stated; 0 is a statement. `SHAPE` alone decides how a puff appears during `RELEASE_DURATION_S`; where that is NaN the puff is released at once. `WIND_BASIS` (`GIVEN`, `HELD`, `NONE`) says where its wind comes from. `LIQUID_WATER` and `WATER_ICE` are two matters with their own constituents. `EPOCH` ends in `Z`. In JSON form a number that is not stated, and an `END_S` that never comes, is left out. `ASSUMPTIONS` and `MISSING_INPUTS` are part of the product: a reader shows that a trail has no wind in it.
E2E: `scripts/e2e/pft-puff-trail.mjs`.
