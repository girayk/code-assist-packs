# Contributing to code-assist-packs

Thank you for contributing packs for [code-assist](https://github.com/girayk/code-assist). Every pack in this repository is strictly declarative JSON and backed by pinned upstream evidence.

## Evidence standard

- **Blocking rules** require either an explicit official requirement for the pinned release (such as a release changelog documenting a removed API, an official contract, or `engines.node`) or an actual framework rejection corroborated by an upstream test.
- **Advisory rules** (`"advisory": true`) cover warnings, deprecations, and documented guidance that does not throw on its own.
- **Never** invent rules from lint conventions, local habits, or unverified assumptions.
- Every `source` and optional `test` URL must be a pinned `https://` GitHub permalink referencing the exact release tag or commit SHA and line numbers.

## Layout

Place packs under `npm/<package>/v<major>/`:

- `pack.json` — primary pinned `version` and rule definitions (`format: 1`, `type`: `"framework"`, `"library"`, `"integration"`, or `"orm"`).
- `releases/<exact-version>.json` — optional additional verified release pins (never inline `verifiedReleases` inside `pack.json`).
- `docs/README.md` — concise summary and links written in your own words. **Do not** copy full upstream documentation or source code verbatim.
- `docs/evidence.md` — Markdown table listing each rule, status (`Document`, `Manifest`, `Paired`, `Supported`, or `Hold`), and supporting evidence.

## Local checks

Requires Node 22+:

```sh
node scripts/index.mjs --check
```

Do **not** commit generated `index.json` or `index.json.sig` files — GitHub Actions builds and signs the release index automatically when a `v*` tag is pushed.

## Pull requests

- Keep PRs focused (one pack or a small related update per PR).
- Use unique rule IDs across the entire catalog.
- Never include private code, local paths, or secrets.
- Write all pack descriptions, docs, and commit messages in English.
