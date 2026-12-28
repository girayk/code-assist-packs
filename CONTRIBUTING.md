# Contributing to code-assist-packs

Thank you for contributing packs for [code-assist](https://github.com/girayk/code-assist). Every pack in this repository is strictly declarative JSON and backed by pinned upstream evidence.

## Evidence standard

- **Blocking rules** are only for code that certainly fails with the pinned release: it throws, does not resolve or start, or never completes. Reproduce the failure with the real package, and check that the closest working variants do not trigger the rule. Cite the upstream line that rejects the code, with the upstream test when there is one, or the changelog entry for an API that is gone from the published package.
- **Advisory rules** (`"advisory": true`) cover everything that still runs: warnings, deprecations, documented guidance, removed options that are silently ignored, and declared version ranges such as `engines.node`. An official requirement alone is not enough to block.
- **Test the real form.** Write the failing code as an application writes it: inside a bootstrap function, a test callback, a builder chain, or through a driver package. A rule that fires only on the shortest call protects nobody.
- **Keep the cases.** Every new blocking rule needs failing code (`"blocks": true`) and working code (`"blocks": false`) in `tests/<pack name>.json`. The engine runs them with `npm run test:catalog`. An advisory rule outside `selectors` and `manifest` needs the same with `"warns": true` and `"warns": false`.
- **Best practices are facts.** Run each claim and example against the pinned package. Use `must` only when ignoring the advice breaks the program, loses data or opens a security hole.
- **Never** invent rules from lint conventions, local habits, or unverified assumptions.
- Every `source` and optional `test` URL must be a pinned `https://` GitHub permalink referencing the exact release tag or commit SHA and line numbers.

## Layout

Place packs under `npm/<package>/v<major>/`:

- `pack.json` — primary pinned `version` and rule definitions (`format: 1`, `type`: `"framework"`, `"library"`, `"integration"`, or `"orm"`).
- `releases/<exact-version>.json` — optional additional verified release pins (never inline `verifiedReleases` inside `pack.json`). They may list only blocking rules, so remove an ID there when its rule becomes advisory.
- `docs/README.md` — concise summary and links written in your own words. **Do not** copy full upstream documentation or source code verbatim.
- `docs/evidence.md` — Markdown table listing each rule, status (`Document`, `Manifest`, `Paired`, `Supported`, or `Hold`), and supporting evidence. `Manifest` and `Hold` rules are advisory.

## Local checks

Requires Node 22+:

```sh
node scripts/index.mjs --check
```

This check covers the layout, not the full schema. The engine validates every key; see its [pack reference](https://github.com/girayk/code-assist/blob/main/docs/pack-reference.md).

The evidence anchors are checked against GitHub, so this one needs the network:

```sh
node scripts/anchors.mjs                              # every pinned permalink of the catalog
node scripts/anchors.mjs --pack openai                # one pack and its releases/
node scripts/anchors.mjs --pack openai --to v7.82.1   # where the anchors land in a newer release
```

The first two forms fail when a cited file is missing at its commit or when an anchor is outside that file. `--to` names the anchors whose cited lines moved or changed since the pin, with the new line range, and fails when there is one. Downloads are cached in the system temp folder; pass `--cache ""` to disable the cache and `--json anchors.json` for the raw result.

To pin a newer release of a pack, `scripts/upstream.mjs` builds the candidate release file and lists what still needs a person:

```sh
node scripts/upstream.mjs survey                                # packs behind the npm registry
node scripts/upstream.mjs candidate --pack openai --version 7.82.1 --ref v7.82.1
node scripts/upstream.mjs candidate --pack nestjs --version 12.7.6 --ref v12.7.6 \
  --requires @nestjs/common=12.7.6 --contracts-from npm/@nestjs/core/v12/releases/12.6.3.json
```

`candidate` exits 0 when every blocking rule is pinned, 2 when the review list is not empty (a rule without test or contract, a cited block that changed, a missing companion version) and 1 on an error; `--write` writes the file into `releases/`. A companion package does not always follow the version of the pack, so every package in `requires` needs its own `--requires <package>=<version>`. The same command runs from the **Pin an upstream release** workflow (`workflow_dispatch`, inputs pack, version, ref, requires, contracts_from, write).

Do **not** commit generated `index.json` or `index.json.sig` files — GitHub Actions builds and signs the release index automatically when a new version section of `CHANGELOG.md` reaches `main`, or when a `v*` tag is pushed.

## Pull requests

- Keep PRs focused (one pack or a small related update per PR).
- Use unique rule IDs across the entire catalog.
- Add an entry to `CHANGELOG.md` under `[Unreleased]`. Name the rule IDs whose outcome changes.
- Never include private code, local paths, or secrets.
- Write all pack descriptions, docs, and commit messages in English.
