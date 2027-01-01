# Daily pack renewal

A UTC run surveys fresh npm version lists once per dependency. Compare stable exact versions against each supported major's base and explicit release files. Report every unpinned version from the earliest explicit pin, including gaps below a later pin, and every higher unsupported major. Never change installed dependencies or infer support from a range, latest tag or successful download.

## Evidence and authority

Only complete proof for an immutable upstream commit, explicit companion versions, successful candidate mapping and reproducible failure and working controls for every blocking rule on the exact published package can qualify a release. Run untrusted packages only in isolated disposable jobs without credentials, write permissions, signing material or shared caches. Never execute their output in privileged jobs.

### Catalog-wide checks

The required validation job checks every pack for paired failing and working examples and runs the pinned released reader against the catalog examples and generated advisory cases. New packs join by convention. Run `node scripts/corpus.mjs` for the structural audit. Reader results establish rule behavior in the analyzer. Publication still requires isolated behavior checks against the actual npm version.

### Automatic discovery

The daily queue scans pack declarations and paired blocking and nonblocking examples in the catalog. A line needs no verification directory when every blocking selector has a supported call, decorator or import contract. The current generator handles presence, non-nullish values, constructors, arrays, missing public functions and unexported package subpaths. Removed APIs must be unavailable through both CommonJS and ES modules while the package itself loads successfully. The complete upstream exports map supplies the public contract for these rules. It declines unsupported shapes, companion requirements and incomplete evidence. Explicit profiles and fixture-only decisions take precedence.

For these shapes the runner builds calls from structured selector data. It never executes example source text. Other shapes use recorded examples, described below. Both checks compare each failure and working control on the original npm package and the candidate under isolation. Error names and messages must agree. Both installs use the same dependency graph except for the package under test. The graph is resolved without scripts, restricted to integrity-pinned npm registry archives and bound to the proposal by digest. Every independent replay must reproduce that digest.

Without a test link, the verifier searches the original file and cited implementation files for the named API declaration. It requires a distinct contract range and compares both anchors to the release. A missing declaration or changed text stops publication. A changelog source may move by the exact length of an added prefix only when the complete previous file is an unchanged suffix. Any other source, test or contract text may move only when the exact block occurs once in the reviewed file and once in the release. Repeated text stays in review. The proposal binds every offset and independent replay checks it again.

Signed npm provenance identifies the source commit when the release has it. The verifier checks that the signed statement names the exact package, version and archive digest, and that the signing certificate names the repository the pack cites. The commit comes from that certificate. `npm audit signatures` then verifies the certificate chain and the public transparency log for the installed package. A release without provenance needs a `gitHead` that matches its release tag, and the manifest in its package directory must have the exact name and version. An npm source commit may also be the sole parent of a release commit whose only differences are the version fields in package.json and package-lock.json. Other mismatches fail.

Use `node scripts/coverage.mjs --json` to find generated keys. Run `node scripts/verify.mjs fixture <key>` for a single baseline or `node scripts/verify.mjs generated` for a rotating sample of up to sixteen. The daily candidate queue always performs its own checks.

### Recorded examples

Most rule shapes need no generator, because the catalog already holds a failing and a working example for each blocking rule. `node scripts/verify.mjs record npm/<package>/v<major>` runs all examples of a line against the published baseline in the sandbox, twice. It adds the line to `scripts/examples.json` only when every blocking rule has upstream evidence, one example that fails and one that works. Nothing is recorded for a partly covered line.

Review the recorded error of each rule before you commit it. It must be the failure that the rule describes. A release passes only when the same example raises exactly that error and the working example still runs. An edit to either example or to the set of blocking rules disables the entry until it is recorded again. The tests report such a line.

- An example is one source file that needs only the package and its dependencies. TypeScript compiles it on the host with the locked version in `scripts/transpiler`. Only the sandbox executes it.
- Exported functions are called. Parameters receive two unlike placeholders in separate processes, and an error that differs between them is rejected.
- A working example counts only when every function in it ran.
- Closed networking, the read-only disk and missing packages count as environment failures, never as rule failures.

To add a line, run the command and read the rejected rules. Usually a working example needs to call its own code. Add such an example to `tests/<pack>.json`.

### Adding a verification profile

Add a directory under `verification/<key>` with a stable lowercase key. Use the existing profiles as examples. No workflow changes are needed for the npm-offline strategy.

- In `manifest.json` set the npm line, SHA-256 of the reviewed pack.json, GitHub repository, tag prefix (v or empty) and sorted blocking rule IDs. The profile is authoring metadata, separate from the signed pack schema.
- Pin the package and any test harness dependencies to exact versions in package.json and generate package-lock.json with npm install --package-lock-only --ignore-scripts. Review transitive sources and integrity. A changed dependency graph requires another review.
- Add verify.cjs with passing and failing controls for every blocking rule. Print the comma-separated IDs followed by ` verified` only after all assertions. Run `node scripts/verify.mjs fixture <key>` to exercise the locked package in isolation. This never grants publication evidence.
- Run `node scripts/verify.mjs verify <key> <version>` on a candidate. The runner checks the reviewed pack fingerprint, exact package, integrity, upstream commit, source and test anchors, and isolated controls. A conflicting npm gitHead, shifted anchor, missing test or companion requirement blocks automatic publication. Unsupported strategies need separate review.

When a proof moves, inspect both revisions and rerun the behavioral controls. A reviewed profile can set an optional `anchors` array in its manifest. Each entry identifies an existing blocking rule by `id`, its `field` (source or test), the reviewed 40-character commit `ref`, and inclusive `start` and `end` lines. Repository and file always come from the original rule. Include enough surrounding lines to distinguish repeated examples. Only the temporary verification copy uses these locations. Staging and replay derive the same links, and subsequent shifts or changed text still block publication.

For monorepos with package-scoped tags, use the full npm name followed by `@` as the tag prefix and set `packageDirectory` to the relative package directory. The registry directory must match and the manifest at the resolved commit must have the exact name and version. A changed dependency graph still needs lock review.

Use `strategy: "fixture-only"` with only `line`, `packSha256` and `rules` for runtime controls without a supported proof mapping. Pin the original pack version. These fixtures are excluded from candidate selection and rejected by the publication target resolver. Express spans repositories, Valibot includes unnumbered anchors, and the NestJS MikroORM integration lacks a matching release tag.

The Package controls workflow tests changed fixture directories on pull requests and main. It installs without lifecycle scripts, then runs each control in a read-only container with networking disabled.

## Discovery, batching and cache

Run `node scripts/coverage.mjs` for the current inventory or append `--json` for rule IDs requiring review. A profile records the availability of controls. Publication still requires matching upstream identity and a successful replay. A monorepo with a placeholder root version needs a separate identity review.

Four discovery workers share one fresh npm lookup per dependency. The two daily UTC windows advance by a full attempt window each, reserving one slot for older gaps when available. If the first six yield nothing, the runner can try up to six distinct candidates from the next window until one passes. It starts no new checks after twenty minutes. A failed candidate stays in the report. A batch takes up to three successes, one per line. Its branch is derived from the canonical list of profile keys, versions, source commits and npm integrity values. Require exactly the expected added files. A missing proof or failed replay blocks the entire proposed batch.

Each survey samples up to four rotating historical source anchors even on quiet days. This measures availability without granting release evidence. Only the survey restores public source files keyed by repository, immutable commit and full path. Mutable refs and missing files are never cached. Never reuse an npm lookup, a test verdict or an installation as evidence. Validation and post-merge replay use private temporary directories. Publication reconstructs and checks every file digest and the full unchanged prefix of signed history.

## Publication

Use the existing release workflow and signed catalog-v2 branch. Record a dated Markdown changelog there with verified exact versions and revisions, unsupported or pending items with reasons, and explicit no-change status. A successful daily snapshot advances catalog-YYYY.MM.DD.0 even with no new evidence. Keep historical source commits and packVersion intact. Require successful main validation at the exact source SHA. Stop on unapproved payload drift, stale heads, conflicting tags or unavailable permissions. Promote the verified release to Latest after advancing the channel. Retry only identical snapshots. Never push directly to main.

Verified changes need protected PRs and required checks on the exact expected head. GITHUB_TOKEN-created PRs cannot be assumed to run checks. Queue for maintainer action if creation, checks or merge authority are missing. No new credentials, engine work or owner policy.


The proposal job reconstructs the proposed releases from validated values and explicitly dispatches validation. After independent validation, only the exact same-repository bot PR validation run may receive CI approval. A protected squash merge is attempted only on a clean same-repository Actions bot PR with one exact additive commit. Require the active PR and status-check rules, all named checks and an independent offline evidence replay on the exact head. Check main immediately before requesting the merge with its expected head SHA. GitHub enforces the live rules. Missing permissions, stale heads and inconclusive results require human review. Explicitly dispatch main validation after a token merge. In the same run a read-only job independently replays runtime tests and checks each merged file. An interrupted merge is rechecked before another proposal. The publisher checks the merged PR file and successful head and main validations. Each addition must match the corresponding verified package, empty companion set and next revision. All other content must match signed history.

Each snapshot receives at most one durable report. A reverified addition increments the same-day serial. An unchanged same-day retry skips publication. The report cursor hashes the corresponding prefix of signed entries for consistency only. It confers no authority. Main is sampled immediately before the fast-forward. A race after sampling cannot retarget the immutable snapshot. A changed channel rejects a divergent push. Stop for manual recovery if an existing draft lacks a matching immutable tag, target, prerelease flag or both exact assets.
