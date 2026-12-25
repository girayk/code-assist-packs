# CartagoGit/api-source-tanit

The scan reported no problems.

| | |
|---|---|
| Project | [CartagoGit/api-source-tanit](https://github.com/CartagoGit/api-source-tanit), "Tanit — API Source Discovery. Detects your API from source code across 25 frameworks and exports to Postman, Insomnia, Bruno, HAR, OpenAPI, cURL." |
| Commit | [`8b9897b`](https://github.com/CartagoGit/api-source-tanit/tree/8b9897b9f663f8333b327e6d9b2bf1073a0238ad) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 909 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 494 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 415 | The rule does not concern this place or the installed version |
| **Total** | **909** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CartagoGit__api-source-tanit.csv](CartagoGit__api-source-tanit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 493 | 0 | 0 |
| `vitest` | 4.1.11, 4.1.12 | 0 | 0 | 0 | 415 |
| `svelte` | 5.59.2 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **494** | **0** | **415** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 76 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 283 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 7 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 31 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 16 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 83 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 29 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 69 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 308 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11, 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `@nestjs/core`, `@nestjs/passport`, `@nestjs/swagger`, `@trpc/server`, `express`, `fastify`, `graphql`, `hono`, `next`, `passport`, `react`, `react-dom`, `rxjs`, `zod`, so their rules did not run.
- **Not checked:** `tests/smoke-fixtures/bun-modern-mini` (tests/smoke-fixtures/bun-modern-mini/bun.lock cannot be read).
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@analogjs/vite-plugin-angular`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@babel/parser`, `@babel/types`, `@fastify/cors`, `@hono/zod-validator`, `@nestjs/common`, `@nestjs/platform-express`, `@oxc-project/runtime`, `@tauri-apps/cli`, `@types/bun`, `@types/node`, `@vitest/coverage-v8`, `@vue/compiler-dom`, `class-transformer`, `class-validator`, `joi`, `jsdom`, `reflect-metadata`, `resedit`, `tslib`, `typescript`, `ws`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CartagoGit/api-source-tanit.git
cd api-source-tanit
git checkout 8b9897b9f663f8333b327e6d9b2bf1073a0238ad
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
