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

## Independent catalog publication

Keep a rule ID for the same meaning across revisions. Assign a fresh ID for a different condition. Review semantics even when the declaration path is unchanged. The publisher rejects duplicate IDs, reuse after retirement and changes to the recorded pack line, declaration role or selector identifiers. The signed rule ledger binds these checks to the prior index. It records the declaration and its ancestors, including nested predicate objects, ordered arrays and checked field names. Object key order is immaterial. A rule’s test URL is evidence, while an argument contract’s test tree is executable and participates in identity. To correct a changed condition, retire the old ID, assign a fresh ID, and update the release evidence and fixtures. Before first publication regenerate any local test snapshots with this ledger format. Never reset an existing published history to bypass a mismatch. Changes to prose or severity alone preserve identity.

`scripts/compatibility.json` declares the parser baseline and per-path overrides under `lines`. For a new capability, first pin a released parser tag and its peeled SHA alongside the existing checkout in the catalog check action. Compile it with its lockfile and include its directory in both check and signing commands. Set the affected line's `minEngineVersion` and `packFormat` with the changed runtime files. Every line must pass its own minimum parser, including all release pins. Missing access, unknown schema keys and skipped parsers stop the job. Do not change compatibility on an unchanged revision.

### First reader prerequisite

Bootstrap and every publication are blocked while `reader.commit` in `scripts/compatibility.json` is null. After a new reader is published, verify the release and record the full peeled tag commit in a reviewed packs change. The catalog action checks the published release, exact checkout SHA and package version, then compiles the reader and validates the index with it. The baseline and prior reader remain pinned for existing content. `v1.0.0-pre.4` adds optional publisher `ruleDefaults`; only a line that uses new schema keys should declare the new minimum engine version. Existing pack revisions and compatibility are preserved. No prospective tag, branch or local build may stand in for the release.

From this repository with the compiled minimum engine in a sibling directory, run the following commands. Append `../prior-reader ../reader` to the check command once pinned.

```sh
node --test scripts/revision-index.test.mjs
node scripts/catalog.mjs check catalog-2000.01.01.0 "$(git rev-parse HEAD)" - ../engine
```

For an owner-approved publication after the reader ships, dispatch **Release pack index** on main with an increasing `catalog-YYYY.MM.DD.N` tag. Select bootstrap only for the initial reviewed tree when the channel branch is absent. Protect that branch against deletion and force pushes. The workflow requires the existing Ed25519 signing key and engine read access. It verifies the prior signed state, starts new lines at 1.0.0 and increments only the patch of each changed runtime payload (including release evidence). Documentation is excluded. It publishes each catalog snapshot as a prerelease, checks that any existing snapshot is also a prerelease, verifies that the previous Latest has not moved, downloads and compares both assets, then advances the channel and its signed history in one fast-forward Git update. After the push it promotes the verified catalog to a regular GitHub release and checks Latest. If promotion fails after the push, verify the signed channel and both assets, then run `gh release edit "$TAG" --prerelease=false --latest` for the current channel tag only. A failed pre-publication verification leaves the prior channel in place. Retry an interrupted upload only from the identical commit and tag with identical assets. Never replace a published snapshot. The legacy dated release route remains separate.

Keep producer tests under `scripts/`. Released engine catalog runners parse every file in `tests/` as a JSON pack fixture.

### Daily renewal

At 04:23 UTC the scheduled release workflow (with a recovery window at 11:47 UTC) surveys stable npm versions from the earliest exact pin on each supported major. It ignores dist-tags and prereleases. If GitHub misses a schedule, dispatch **Release pack index** on main with **daily** enabled and leave the catalog and bootstrap inputs unset. Both trigger paths run the same checks, report and proposal; a same-day run advances the serial only for a new verified revision. Recover any pending merge before staging another. For reviewed manual publication keep **daily** off. To reproduce the read-only survey run `node scripts/daily.mjs survey` or append one pack name. Four workers fetch fresh metadata and up to six exact candidates rotate daily through proof triage. The isolated verifier derives controls for compatible declarations, runs [recorded examples](docs/daily-renewal.md#recorded-examples) for other shapes and uses explicit fixtures for other reviewed behaviors. See [automatic discovery](docs/daily-renewal.md#automatic-discovery). A missing ref, unverified companion, changed proof, missing runtime test or lookup failure always stays open.

See [daily reports on catalog-v2](https://github.com/girayk/code-assist-packs/tree/catalog-v2/daily) for signed revision changes since the last report (initial baseline catalog-2026.12.31.0), automatic verification results and outstanding items. The report is operational documentation. Only the signed index establishes published revisions. A review item never changes the project's installed version.

The [daily design](docs/daily-renewal.md) describes how to add reviewed npm verification profiles. Run `node scripts/verify.mjs verify resend 6.51.3` from the authoring tree before that pin exists, or use the survey for new releases. Local Linux verification requires user and network namespaces plus bubblewrap. GitHub uses a read-only, network-disabled Docker container. Never run verify.cjs directly. Review changes to the pack, dependency lock or upstream anchors before expanding eligibility.

The proposal job needs permission to create PRs, dispatch validation and request a normal protected merge. Profiled lines rotate daily with a maximum of six attempts and up to three independent verified additions per run. If blocked, use the survey summary and the existing manual pin workflow. Automation requires the exact generated bot head and tree, successful required checks, an independent offline replay, active PR protection and a clean merge state. Otherwise review the job summary and confirm checks on the exact head before manual merge. If a merge succeeds but its main dispatch fails, run Validate packs on main before the next publication. A successful dispatch alone is insufficient. In the same run the publisher waits for main validation and checks the merged PR and an isolated replay of the merged evidence. Only the matching bot PR validation may be started automatically after independent checks pass. Other changes require reviewed catalog dispatch. Below-floor versions remain unsupported. A conflicting tag or incomplete draft requires inspection without overwriting assets.

Run `node scripts/coverage.mjs --json` to see each package line and its next verification requirement. The daily workflow includes the summary and line inventory.
