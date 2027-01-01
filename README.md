# code-assist-packs

Declarative, evidence-backed framework and library packs for [code-assist](https://github.com/girayk/code-assist).

## Layout

Packs are organized by package ecosystem, package name, and major version line:

```text
npm/
  <package>/
    v<major>/
      pack.json                  # primary verified release and rule definitions
      releases/
        <exact-version>.json     # optional additional verified release pins
      docs/
        README.md                # summary and pinned upstream permalinks
        evidence.md              # optional evidence disposition table
```

- Scoped npm packages keep their namespace (`npm/@nestjs/core/v12/pack.json`).
- `docs/` stays in this repository for PR review and auditability; it is excluded from `index.json` and never downloaded at runtime. Do **not** copy full upstream documentation or source code verbatim into `docs/`.
- Do **not** inline `verifiedReleases` inside `pack.json`; put each additional pinned release in `releases/<version>.json`.

## What a pack contains

- **Blocking rules** stop an edit. They are only for code that certainly fails with the pinned release: it throws, does not resolve or start, or never completes.
- **Advisory rules** (`"advisory": true`) only warn. They cover code that runs but is risky, deprecated or has no effect.
- **Best practices** (`bestPractices`) are texts that a coding agent reads before it edits. `must` means that ignoring the advice breaks the program, loses data or opens a security hole. Everything else is `should`, `avoid` or `info`.

The engine repository documents [every pack key](https://github.com/girayk/code-assist/blob/main/docs/pack-reference.md) and the [best practices schema](https://github.com/girayk/code-assist/blob/main/docs/best-practices-schema.md). [CHANGELOG.md](CHANGELOG.md) lists what changed in each release.

## Test reports

[reports/report.md](reports/report.md) shows how the packs behave on public GitHub projects, with one page per project. [reports/FORMAT.md](reports/FORMAT.md) defines the format.

`code-assist` 0.1.0-pre.20 and older cannot load a clone that contains `reports/`. For local development with these versions, clone a release tag, as shown below. Normal use is not affected.

## Independent revisions

Revision-aware clients discover a signed [channel](https://raw.githubusercontent.com/girayk/code-assist-packs/catalog-v2/channel.json) after its first publication. Its Ed25519-signed UTF-8 payload identifies an immutable catalog tag, source commit and index SHA-256. Each signed index entry records the pack line (its path), independent pack version, exact source commit and runtime file hashes, parser minimum, format, and library and companion evidence. An unchanged line retains its original commit. A new revision appends to history so clients can still select an older compatible revision.

Ordinary updates require only this repository. An engine release is needed for a new capability. The revision catalog preserves the existing pack schema and evidence requirements. See [authoring and publication](CONTRIBUTING.md#independent-catalog-publication).

## Legacy validation and release index

Requires Node 22+:

```sh
node scripts/index.mjs --check
node scripts/index.mjs --out index.json --release vYYYY.MM.DD --commit "$(git rev-parse HEAD)"
```

When a new version section of `CHANGELOG.md` reaches `main`, the release workflow creates the tag and the release. Every release (`v*`) publishes `index.json` containing SHA-256 digests for every `pack.json` and `releases/*.json` file. The release workflow signs the index (`index.json.sig`, Ed25519). Clients download only the packs matching a workspace's dependencies and verify the signature and digests.

GitHub Latest points to the current signed format 2 catalog. Each pack revision declares its minimum engine version. Compatible readers can select an earlier revision when needed.

## Using with `code-assist`

Use a revision-aware client such as `v1.0.0-pre.4`. Format 1 clients may reject Latest during initialization. The last legacy release remains available at [v2026.12.28](https://github.com/girayk/code-assist-packs/releases/tag/v2026.12.28). Changing Latest does not rewrite existing project locks.

For local development inside a `code-assist` checkout:

```sh
git clone --branch v2026.12.25 https://github.com/girayk/code-assist-packs.git packs
```

Or pin a [release](https://github.com/girayk/code-assist-packs/releases) in `.code-assist/config.json`:

```json
{
  "enabled": true,
  "registry": {
    "url": "https://raw.githubusercontent.com/girayk/code-assist-packs/<release>",
    "release": "<release>",
    "indexSha256": "<sha256-of-index.json>",
    "autoSync": true
  }
}
```

## License

[MIT](LICENSE)
