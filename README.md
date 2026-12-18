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

## Validation and release index

Requires Node 22+:

```sh
node scripts/index.mjs --check
node scripts/index.mjs --out index.json --release v2026.12.18 --commit "$(git rev-parse HEAD)"
```

Every tagged release (`v*`) publishes `index.json` containing SHA-256 digests for every `pack.json` and `releases/*.json` file. Clients download only the packs matching a workspace's dependencies and verify digests against the pinned release.

## Using with `code-assist`

For local development inside a `code-assist` checkout:

```sh
git clone https://github.com/girayk/code-assist-packs.git packs
```

Or configure a pinned release in `.code-assist/config.json`:

```json
{
  "enabled": true,
  "registry": {
    "url": "https://raw.githubusercontent.com/girayk/code-assist-packs/v2026.12.18",
    "release": "v2026.12.18",
    "indexSha256": "<sha256-of-index.json>",
    "autoSync": true
  }
}
```

## License

[MIT](LICENSE)
