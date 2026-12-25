# sooomoo/nuxt-web

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [sooomoo/nuxt-web](https://github.com/sooomoo/nuxt-web), "vuepkg更新后,需要删除node_modules, lock file之后重新安装" |
| Commit | [`f046020`](https://github.com/sooomoo/nuxt-web/tree/f0460204729a0b3cc25ce9ce419f162bc0241385) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `nuxt`, `vue`, so their rules did not run.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@juanelas/base64`, `@msgpack/msgpack`, `@noble/ciphers`, `@noble/curves`, `@noble/hashes`, `@nuxt/eslint`, `@nuxt/test-utils`, `@pinia/nuxt`, `@unhead/vue`, `eslint`, `eslint-config-prettier`, `json-with-bigint`, `nuxi`, `pinia`, `prettier`, `sass`, `typescript`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sooomoo/nuxt-web.git
cd nuxt-web
git checkout f0460204729a0b3cc25ce9ce419f162bc0241385
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
