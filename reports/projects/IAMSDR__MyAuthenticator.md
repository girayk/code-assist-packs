# IAMSDR/MyAuthenticator

The scan reported no problems.

| | |
|---|---|
| Project | [IAMSDR/MyAuthenticator](https://github.com/IAMSDR/MyAuthenticator) |
| Commit | [`e57b330`](https://github.com/IAMSDR/MyAuthenticator/tree/e57b3305fac8cab9c320d8daf18829787ee714e9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 64 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 64 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **64** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IAMSDR__MyAuthenticator.csv](IAMSDR__MyAuthenticator.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 63 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 1 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.6.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.45 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **64** | **0** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 45 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `ioredis`, `nuxt`, `tailwindcss`, `vite`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@iconify-json/lucide`, `@nuxt/devtools`, `@nuxt/eslint`, `@nuxt/ui`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@upstash/redis`, `@vite-pwa/nuxt`, `@vueuse/nuxt`, `bcryptjs`, `eslint`, `idb-keyval`, `long`, `nuxt-auth-utils`, `otpauth`, `protobufjs`, `qrcode.vue`, `reflect-metadata`, `typescript`, `uncrypto`, `vue-qrcode-reader`, `vue-sonner`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IAMSDR/MyAuthenticator.git
cd MyAuthenticator
git checkout e57b3305fac8cab9c320d8daf18829787ee714e9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
