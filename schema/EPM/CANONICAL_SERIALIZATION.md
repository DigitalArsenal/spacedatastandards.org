# EPM Canonical Serialization — Normative Annex

Status: **NORMATIVE**. This annex defines the phrase *"canonical EPM
content"* used by `EPM.SIGNATURE` (`schema/EPM/main.fbs`). Until this annex,
that phrase named a convention with three consenting implementations but no
standard; this document is the standard (Themis ruling, task
`sds-epm-canonical-serialization`; owner dual-curve ruling 2026-07-27).

## 1. The signing preimage is the JCS projection — never FlatBuffer bytes

The signature covers the UTF-8 bytes of an [RFC 8785 (JCS)] JSON document
projected from the EPM as specified below. FlatBuffer bytes are **not**
signable material: vtable deduplication, field-write order, padding,
alignment and size-prefix/`$EPM` framing are all builder-dependent, so
byte-for-byte reconstruction is achievable only over the JCS projection.

## 2. Projection rules

1. **Keys are the IDL field names, capitalization exact** (`DN`,
   `NORAD`-style upper snake). JCS orders object members by UTF-16 code
   units; the EPM key set is ASCII, so this equals byte order. HTML escaping
   is disabled (`&`, `<`, `>` and U+2028/U+2029 are emitted raw).
2. **A field that is absent, or empty after Unicode-whitespace trim, is
   OMITTED** — never emitted as `""`, `null`, or `[]`. A nested object that
   becomes empty after this rule is itself omitted (e.g. `ADDRESS`).
3. **`SIGNATURE` is excluded from its own preimage.**
   `ChainProof.SIGNATURE`, `DomainProof.SIGNATURE`, and
   `TRANSPORT_BINDING_SIGNATURE` **stay**: each is an inner attestation made
   before the outer `EPM.SIGNATURE` is computed, not the outer signature itself.
4. **`SIGNATURE_TIMESTAMP` is INCLUDED** (as a JSON number, when nonzero).
5. **`ENTITY_TYPE` is always present**, projected as its enum **name**
   (`"User"`, `"Node"`, or `"Organization"` from EPM 1.0.13), never its
   ordinal. A verifier that meets an `ENTITY_TYPE` ordinal it has no name for
   MUST refuse the record as from a later schema; it never substitutes a
   name (projecting `"User"` for an unknown value builds a different
   preimage).
6. String-vector members are projected as JSON arrays of trimmed non-empty
   strings; table-vector members as arrays of objects, each projected under
   rules 1–2. `CryptoKey.KEY_TYPE` projects as its enum name (`"Signing"`,
   `"Encryption"`). `CryptoKey.KEY_ROLE` (EPM 1.0.14) projects as its enum
   **name** (`"TRANSPORT_PEER_ID"`, `"IDENTITY_SIGNING"`, `"ENCRYPTION"`,
   `"PUBLICATION_SIGNING"`) and is **omitted when `UNSPECIFIED`** (ordinal 0)
   so legacy records project unchanged; an unknown `epmKeyRole` ordinal MUST
   be refused as in rule 5. All other fields of `CryptoKey` (including
   1.174.0's `KEY_PATH`, `ALGORITHM`, `ENCODING`) and of `ChainProof`
   participate under rule 2.
7. **`PHOTO` (1.239.0) participates under rule 2** as its full string value:
   the data URI, verbatim after trim. The photo is how a person recognizes
   the entity, so a relay must not be able to swap it under a valid
   signature. A record without a photo projects exactly as before, so every
   signature made before this field verifies unchanged.
8. **Every field EPM 1.0.13 appends is INSIDE the preimage.** An
   identity record has no unsigned content field: a field a relay could
   change under a valid signature is a defect. Each projects as follows;
   anything not named here is projected by rules 1 to 7.

   | Field | Projection | Why it is signed |
   |---|---|---|
   | `ORGANIZATION_ID` | string, rule 2 | `$SIT` parties and product records point at it; unsigned, a relay could re-key the organization and take over every facility and product that names it. |
   | `WEBSITE` | string, rule 2 | Readers follow it; unsigned, it is a phishing link under the publisher's name. |
   | `EXTERNAL_IDENTIFIERS` | array of objects `REGISTRY`, `RECORD_ID`, `URL`, each under rule 2; an element empty after projection is dropped; the array is omitted when empty | An LEI, CIK or UEI is a legal-identity claim the publisher makes. |
   | `ORGANIZATION_ROLES` | array of enum **names** (`"OPERATOR"`), every stored element; omitted when empty | Role decides where the organization is listed (supplier, launch provider). |
   | `PARENT_ORGANIZATION_ID` | string, rule 2 | Corporate control is an identity claim; unsigned, a relay could attach the organization to another parent. |
   | `ORGANIZATION_STATUS` | its enum **name**; **omitted when `UNSPECIFIED`** | Status (`DEFUNCT`, `ACQUIRED`) changes how readers treat the organization. |
   | `LOGO_PROVENANCE` | object `SOURCE_URL`, `RETRIEVED_AT`, `SOURCE_SHA256`, `LICENSE`, `TRADEMARK_NOTE`, `ATTRIBUTION`, each under rule 2; omitted when empty | Rule 7 signs the image; the terms under which it may be shown and redistributed are part of the same statement. |
   | `CONTACT_POINTS` | array of objects: `KIND` as its enum **name**, omitted when `UNSPECIFIED`; `LABEL`, `EMAIL`, `TELEPHONE`, `URL`, `LANGUAGE`, `SOURCE_URL` under rule 2; `ADDRESS` projected exactly as `EPM.ADDRESS`; an element empty after projection is dropped; the array is omitted when empty | Readers act on contact data; an unsigned email or telephone number is an impersonation vector. |

   `ORGANIZATION_STATUS` and `CONTACT_POINTS[].KIND` are omitted at
   `UNSPECIFIED`, unlike `ENTITY_TYPE` (rule 5): the default ordinal 0 is
   indistinguishable from absent on the wire, and projecting it would add a
   key to every record signed before 1.0.13 and break its signature. A
   verifier that meets an `epmOrganizationRole`, `epmOrganizationStatus` or
   `epmContactKind` ordinal it has no name for MUST refuse the record, as in
   rule 5. A record that sets none of these fields projects exactly as
   before, so every signature made under 1.0.12 verifies unchanged (vector
   in section 7).
9. **Normative inclusion of `SIGNATURE_ALGORITHM`, `DOMAIN_PROOFS`, and EPM
   1.0.14 hardening fields (`#3234`, `#3356`).** Every identity-binding field
   is INSIDE the canonical JCS preimage whenever present / non-default, so Go,
   JS/TS, `hd-wallet-wasm`, and C++/WASM modules share one unambiguous
   preimage with zero unsigned downgrade or substitution surfaces:

   | Field | Projection | Why it is signed |
   |---|---|---|
   | `SIGNATURE_ALGORITHM` | string, rule 2 (**omitted when absent or empty**) | Binds the declared signing algorithm (e.g., `"ml-dsa-65"`, `"secp256k1"`, `"ed25519"`) inside the preimage, defeating algorithm-substitution / downgrade attacks. Legacy records that omit `SIGNATURE_ALGORITHM` (canonical Ed25519 default) omit the key and verify unchanged. |
   | `DOMAIN_PROOFS` | array of objects projecting `PUBLIC_KEY`, `KEY_PATH`, `SIGNATURE`, `SIGNED_PAYLOAD`, `ALGORITHM`, `ENCODING` under rule 2 and `DOMAINS` as an array of trimmed non-empty strings (rule 6); deprecated `DNS_DOMAIN` has no accessor and is never projected; an element empty after projection is dropped; the array is **omitted when empty** | Binds the entity's DNS domain attestations to the EPM envelope (symmetric with `CHAIN_PROOFS`); prevents a relay from stripping, replaying, or swapping domain proofs across records. `DomainProof.SIGNATURE` stays inside as an inner attestation (rule 3). |
   | `KEYS[].KEY_ROLE` | enum **name** (`"TRANSPORT_PEER_ID"`, `"IDENTITY_SIGNING"`, `"ENCRYPTION"`, `"PUBLICATION_SIGNING"`); **omitted when `UNSPECIFIED`** (0) | Prevents a relay from reclassifying a transport key as a root identity or encryption key. Unknown ordinals MUST be refused (rule 5). |
   | `REVISION_SEQ` | JSON integer when nonzero (`> 0`); **omitted when `0`** | Monotonic anti-rollback sequence number; unsigned, a relay could rewrite or strip sequence numbers. |
   | `PREVIOUS_EPM_CID` | string, rule 2 (**omitted when absent or empty**) | Hash-chains identity updates; unsigned, a relay could splice revision history. |
   | `EXPIRES_AT_MS` | JSON integer when nonzero (`> 0`); **omitted when `0`** | Expiry bound in Unix ms; unsigned, a relay could extend an expired identity indefinitely. |
   | `REVOKED` | JSON boolean `true` when `true`; **omitted when `false`** | Revocation tombstone; unsigned, a relay could flip `REVOKED` to `false` or inject a false revocation. Omitting `false` (wire default) preserves pre-1.0.14 preimages unchanged. |
   | `TRANSPORT_BINDING_SIGNATURE` | lowercase hexadecimal string of raw bytes (`2 * len` lowercase `[0-9a-f]` chars) when non-empty; **omitted when absent or empty** | Inner cross-attestation binding the classical `TRANSPORT_PEER_ID` key to the root `IDENTITY_SIGNING` key (computed prior to outer `EPM.SIGNATURE`, like `ChainProof.SIGNATURE` and `DomainProof.SIGNATURE`). |
   | `PHOTO_CID` | string, rule 2 (**omitted when absent or empty**) | Content-addressed photo/logo CID; unsigned, a relay could swap the entity's visual avatar under a valid signature (symmetric with rule 7 `PHOTO`). |

   Because every field in rule 9 is omitted when absent, empty, zero, `false`,
   or `UNSPECIFIED`, every pre-1.0.14 record that does not set them — including
   both `epm-1.0.12-signed.json` and `epm-1.0.13-organization-signed.json` in
   section 7 — produces the **exact same UTF-8 preimage bytes** and verifies
   unchanged. All verifiers (SDN Go, JS/TS, `hd-wallet-wasm`, and C++/WASM
   modules) MUST project rule 9 before signing records that populate
   `SIGNATURE_ALGORITHM`, `DOMAIN_PROOFS`, or any 1.0.14 field.
10. **Normative inclusion of EPM 1.0.15 sourced organization size and founding
    year (`#3233`).** Every sourced organization attribute is INSIDE the
    canonical JCS preimage whenever present / non-default:

    | Field | Projection | Why it is signed |
    |---|---|---|
    | `ORGANIZATION_SIZE` | object projecting `TIER` as its `epmSizeTier` enum **name** (`"STARTUP_SEED"`, `"STARTUP_GROWTH"`, `"SMALL"`, `"MID"`, `"LARGE"`, `"PRIME"`), **omitted when `UNSPECIFIED`** (0); `BASIS` as its `epmSizeBasis` enum **name** (`"EMPLOYEES"`, `"ANNUAL_REVENUE_USD"`, `"SATELLITES_OPERATED"`, `"LAUNCHES"`), **omitted when `UNSPECIFIED`** (0); `BASIS_VALUE` as a JSON integer when nonzero (`> 0`), **omitted when `0`**; and `STATED_VALUE`, `AS_OF`, `SOURCE_URL`, `RETRIEVED_AT` under rule 2; the object is **omitted when empty** after projection | Directory sorting, tier filtering, and provenance auditing depend on the publisher's cited size claim; unsigned, a relay could misclassify an organization's scale or swap its provenance URL. Unknown `epmSizeTier` or `epmSizeBasis` ordinals MUST be refused (rule 5). |
    | `FOUNDING` | object projecting `YEAR` as a JSON integer when nonzero (`> 0`), **omitted when `0`**; and `STATED_VALUE`, `SOURCE_URL`, `RETRIEVED_AT` under rule 2; the object is **omitted when empty** after projection | Corporate founding date and its source URL are identity facts; unsigned, a relay could alter an organization's age or provenance under a valid signature. |

    Because `ORGANIZATION_SIZE` and `FOUNDING` are omitted when absent or empty,
    every pre-1.0.15 record (1.0.12, 1.0.13, and 1.0.14) produces the **exact
    same UTF-8 preimage bytes** and verifies unchanged. Under the readers-before-
    producers rule (section 7), all verifiers (SDN Go, JS/TS, `hd-wallet-wasm`,
    and C++/WASM modules) MUST project rule 10 before any producer populates
    `ORGANIZATION_SIZE` or `FOUNDING`.

## 3. Vector order — the total order, and who it binds

JCS fixes object-member order but deliberately leaves **array order** as
insertion order. vCard property order is not EPM vector order, which is
exactly where vCard→EPM reconstruction historically broke.

**Verification is over stored order.** A verifier projects vectors in the
order the record carries them. This preserves the validity of every
signature made before this annex.

**Production is in canonical order.** A producer emitting a *canonical* EPM
(and every producer signing a new EPM MUST emit canonical form) writes each
vector in the following total order, so that an independent reconstruction
of the same content is byte-identical:

| Vector | Total order (ascending, lexicographic byte order) |
|---|---|
| `KEYS[]` | (`KEY_TYPE` name, `ALGORITHM`, `PUBLIC_KEY`) |
| `CHAIN_PROOFS[]` | (`CHAIN`, `ADDRESS`, `KEY_PATH`) |
| `DOMAIN_PROOFS[]` (rule 9) | the element's own JCS projection (rule 9), as bytes; exact duplicates removed |
| `ALTERNATE_NAMES[]` | element value; exact duplicates (after trim) removed |
| `MULTIFORMAT_ADDRESS[]` | element value; exact duplicates (after trim) removed |
| `EXTERNAL_IDENTIFIERS[]` (1.0.13) | the element's own JCS projection (rule 8), as bytes; exact duplicates removed |
| `ORGANIZATION_ROLES[]` (1.0.13) | enum name; duplicates removed; `UNSPECIFIED` never written |
| `CONTACT_POINTS[]` (1.0.13) | the element's own JCS projection (rule 8), as bytes; exact duplicates removed |

Every sort key participates after rule-2 trimming; absent sort-key fields
compare as the empty string. The tuples above have no equal-tuple collisions
for well-formed records (`PUBLIC_KEY` is unique per key; a chain address
appears once per chain/path). Under the literal-key publication profile
(2026-08-19), a published `KEYS[]` entry carries no `XPUB`, `KEY_PATH` or
`KEY_ADDRESS`, so the sort tuple reduces to `(`KEY_TYPE` name, ALGORITHM,
PUBLIC_KEY)` in practice; `ALGORITHM` precedes `PUBLIC_KEY` because absent
`ALGORITHM` (the ed25519 default) must sort before any named curve.

## 4. Verification procedure — literal published keys, both curves

The owner ruling (2026-08-19) flips publication from "xpub + derivation
paths" to **literal public keys**: a published EPM carries the `PUBLIC_KEY`
that verifies `SIGNATURE` or encrypts to the entity, and nothing about how
that key was derived. `XPUB`, `KEY_PATH` and `KEY_ADDRESS` are absent from
published records (private / operational); a verifier never derives a
child key.

Both curves now verify the same way — against the published `PUBLIC_KEY`:

- **ed25519** — the verifier uses the published `PUBLIC_KEY` in `KEYS[]`.
  Signature bytes are raw ed25519 over the preimage itself.
- **secp256k1** — the verifier uses the published `PUBLIC_KEY` in `KEYS[]`
  (33-byte compressed or 65-byte uncompressed). Signature bytes are DER
  ECDSA over SHA-256 of the preimage. The 2026-07-27 regime that derived
  secp256k1 verifying keys from `XPUB` + a non-hardened `KEY_PATH` is
  **retired**: the xpub and path are no longer published, so the published
  key is the only verification material, identical to the ed25519 path.
- **ml-dsa-65 / ml-dsa-87 / slh-dsa-sha2-256s** — post-quantum signatures,
  verified against the published `PUBLIC_KEY` exactly as above; see
  section 6.

`EPM.SIGNATURE_ALGORITHM` (1.174.0) names the curve; when absent, verifiers
try ed25519 first, then secp256k1, against each `KEYS[]` entry with
`KEY_TYPE = Signing`. The verifier dispatches on `ALGORITHM`, never on
`ADDRESS_TYPE` (which is an address-format tag, not a curve designator).

Records published before the flip that carry `XPUB` and no `PUBLIC_KEY` for
a secp256k1 signing key are not re-verifiable under the new profile — they
were valid under the regime they were signed in. The flip is a hard cutover
(no dual-flavor parser); the fleet republishes EPMs with literal keys and
re-signs idempotently on upgrade.

## 5. What this annex gates

Reconstruction-dependent changes are valid only against canonical-form
records: removing the embedded `X-SDN-EPM-B64` blob from vCards, and any
importer that rebuilds an EPM from a projected representation instead of
carrying the original bytes.

## 6. Post-quantum algorithm and encoding identifiers

`CryptoKey.ALGORITHM`, `CryptoKey.ENCODING`, `EPM.SIGNATURE_ALGORITHM`,
`PNM.SIGNATURE_TYPE` / `TIMESTAMP_SIGNATURE_TYPE` and
`PLG.SIGNATURE_ALGORITHM` use these lowercase identifiers exactly. Sizes are
the FIPS byte lengths of the raw encodings.

| ALGORITHM | Standard | Use | Public key | Signature / ciphertext | ENCODING |
| --- | --- | --- | --- | --- | --- |
| `ml-dsa-65` | FIPS 204 | signing (primary) | 1952 B | 3309 B signature | `raw-ml-dsa-65` |
| `ml-dsa-87` | FIPS 204 | signing | 2592 B | 4627 B signature | `raw-ml-dsa-87` |
| `slh-dsa-sha2-256s` | FIPS 205 | signing | 64 B | 29792 B signature | `raw-slh-dsa-sha2-256s` |
| `x25519-ml-kem-768` | RFC 7748 + FIPS 203 | encryption (primary) | 1216 B (32 B X25519 ‖ 1184 B ML-KEM-768) | 32 B ephemeral + 1088 B ciphertext | `raw-x25519-ml-kem-768` |
| `ml-kem-768` | FIPS 203 | encryption | 1184 B | 1088 B ciphertext | `raw-ml-kem-768` |
| `ml-kem-1024` | FIPS 203 | encryption | 1568 B | 1568 B ciphertext | `raw-ml-kem-1024` |

`PUBLIC_KEY` is the hex of the raw public key bytes. `ENCODING` absent means
the encoding in the table for the key's `ALGORITHM`.

**Signing.** ML-DSA is used in its pure form (FIPS 204 `ML-DSA.Sign`, not
HashML-DSA) with an EMPTY context string: the message is the UTF-8 bytes of
the JCS preimage of section 1, signed directly with no pre-hash. SLH-DSA is
likewise pure (FIPS 205 `slh_sign`, empty context) over the same bytes. The
signature bytes are carried as hex in `SIGNATURE`. A verifier with
`SIGNATURE_ALGORITHM` absent never tries a post-quantum algorithm: absent
still means ed25519 (then secp256k1, section 4).

**Key encapsulation.** For `x25519-ml-kem-768` the `$ENC` header carries the
32-byte X25519 ephemeral public key in `EPHEMERAL_PUBLIC_KEY` and the
1088-byte ML-KEM-768 ciphertext in `KEM_CIPHERTEXT`, with
`KEY_EXCHANGE = X25519_MLKEM768`. For pure `ml-kem-768` / `ml-kem-1024`
`EPHEMERAL_PUBLIC_KEY` is an empty vector and `KEM_CIPHERTEXT` carries the
ciphertext (`KEY_EXCHANGE = MLKEM768` / `MLKEM1024`). With
`SYMMETRIC = AES_256_GCM` the 16-byte tag is in `AUTH_TAG`.

## 7. EPM 1.0.13: readers before producers, and the conformance vectors

A verifier built before 1.0.13 does not project the fields of rule 8 and
has no name for `Organization`, so it computes a different preimage and
rejects every record that uses them, while still accepting every record that
does not. Every verifier (SDN's Go signer and verifier, the modules' C++
projection, the wallet's `buildEPMSigningContent`) therefore takes 1.0.13
before any producer signs an organization record or sets a rule-8 field.

The vectors are in `scripts/e2e/fixtures/epm-organization/`, each with the
record bytes, the expected preimage, an ed25519 public key and the
signature; `scripts/e2e/epm-organization.mjs` checks them:

- `epm-1.0.12-signed.json`: written by the 1.0.12 bindings and signed over
  the preimage of the shipped wallet projection (hd-wallet-wasm 2.1.2). Read
  by the 1.0.13 bindings and projected under this annex, it is the same
  preimage and the signature verifies.
- `epm-1.0.13-organization-signed.json`: an `Organization` record with a
  logo, `LOGO_PROVENANCE`, two `CONTACT_POINTS`, external identifiers,
  roles, a status and a parent. It verifies under this annex; under the
  1.0.12 projection it does not.

[RFC 8785 (JCS)]: https://www.rfc-editor.org/rfc/rfc8785
