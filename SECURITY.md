# Security Policy

## Supply-Chain Model

- Packs in this repository are strictly declarative JSON (`pack.json` and `releases/*.json`) and are never executed by `code-assist`.
- Tagged releases (`v*`) publish `index.json` (with SHA-256 digests for every pack file) and an Ed25519 signature (`index.json.sig`) generated in CI.
- `code-assist` clients reject mismatched digests, invalid signatures, and non-HTTPS registry URLs.

## Reporting a Vulnerability

Please **do not** open a public issue for security or supply-chain issues (such as tampered pack references, signature verification bypasses, or unsafe URLs).

Report privately via [GitHub Private Vulnerability Reporting](https://github.com/girayk/code-assist-packs/security/advisories/new) with affected pack paths, release tags, and minimal reproduction details.
