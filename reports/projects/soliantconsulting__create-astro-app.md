# soliantconsulting/create-astro-app

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [soliantconsulting/create-astro-app](https://github.com/soliantconsulting/create-astro-app), "Create an Astro static site" |
| Commit | [`992f9c6`](https://github.com/soliantconsulting/create-astro-app/tree/992f9c63edceeae8fa34ea06f6b6a0070d5bfb5c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-acm`, `@aws-sdk/client-secrets-manager`, `@aws-sdk/client-sesv2`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@listr2/prompt-adapter-enquirer`, `@soliantconsulting/sld-dns-control-client`, `@soliantconsulting/starter-lib`, `@tsconfig/node26`, `@types/node`, `enquirer`, `lefthook`, `listr2`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/soliantconsulting/create-astro-app.git
cd create-astro-app
git checkout 992f9c63edceeae8fa34ea06f6b6a0070d5bfb5c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
