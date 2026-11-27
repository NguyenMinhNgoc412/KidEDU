# B04 — Manifest verification boundary

Status: Foundation implemented; production delivery remains incomplete.

Goal: establish the metadata validation boundary before building signed/encrypted lesson delivery, as directly requested by the owner on 2026-11-16.

Implements: `PRD-SYNC-001`, `PRD-NFR-003`, `TA-ADR-004/005/007/009`.

Depends on: B01 content contracts, sync/manifest protocol sections 3–4, media security specification. Subsequent integration depends on the native crypto/key proof and approved publishing format.

## Scope and acceptance

- Candidate manifest v1 contains release/generation, minimum app version, publish time, versioned encrypted pack hashes/sizes/key IDs, capabilities and dependencies. No provider URLs or plaintext keys.
- Verify a detached signature against the exact received payload before parsing JSON. The verifier adapter must use a configured trusted key; an embedded public key must never become a trust source.
- Snapshot caller buffers before awaiting verification and isolate adapter buffers from parsed bytes.
- Reject unknown fields/schema, invalid UTF-8, oversized input, missing/duplicate/self/cyclic dependencies and basic packs depending on premium packs. Return fixed content-error messages without untrusted metadata.
- The 256 KiB metadata, 256-pack and 64-dependency caps are conservative parser limits for this candidate contract, not approved corpus sizing or pack granularity decisions.

## Boundaries and remaining work

`src/content/contracts/manifest.ts` owns the candidate metadata shape; `src/content/verifyManifest.ts` owns verification ordering. This helper has no production caller yet. Dependency references are internal to one manifest. Pack hashes cover encrypted transfer bytes; encrypted envelope/asset indexing is not defined by this slice.

Signature verification is injected, with no default or permissive implementation. Tests use a fake verifier to exercise ordering and isolation; they do not prove cryptography. Real signing/canonical serialization, trust-key rotation, native verifier, previous-schema compatibility, trusted generation rollback protection, app-version admission, activation/entitlement checks, per-asset metadata, transfer authorization, download/hash verification, atomic installation and protected playback remain required. A valid manifest alone grants no access. Existing production locks remain in place.

## Tests

Targeted Jest: 14 tests passed, covering validation, graph inconsistencies, signature rejection before parsing, byte limits, asynchronous mutation and sanitized content/adapter errors. Mobile TypeScript, scoped ESLint and Prettier passed.

No device evidence, real signature proof or production end-to-end claim is made.

## Migration / rollback

No database/API migration, dependency, service provisioning or production behavior change. Remove the unused contract/helper/tests to roll back. No user data or pack cache must be deleted.

## Out of scope / documentation

No billing, AI, UI, content publication or release unlock. No root SOT/stack/ADR decision changed. README indexes this task; the owning protocol links this candidate boundary.
