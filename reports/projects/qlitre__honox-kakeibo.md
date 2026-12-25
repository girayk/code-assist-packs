# qlitre/honox-kakeibo

The scan reported no problems. 1 of the 101 checks stayed open.

| | |
|---|---|
| Project | [qlitre/honox-kakeibo](https://github.com/qlitre/honox-kakeibo) |
| Commit | [`455f5b6`](https://github.com/qlitre/honox-kakeibo/tree/455f5b60449b97e8adc8ae77ecdf0be774544066) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 131 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 101 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 67 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **101** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [qlitre__honox-kakeibo.csv](qlitre__honox-kakeibo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `HONO-016` | [app/routes/login.tsx:129](https://github.com/qlitre/honox-kakeibo/blob/455f5b60449b97e8adc8ae77ecdf0be774544066/app/routes/login.tsx#L129) | A condition decides whether hono/cookie#setCookie runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 65 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 33 |
| `hono` | 5.0.3 | 0 | 2 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **67** | **1** | **33** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 1 | 1 | 0 |
| [`HONO-019`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L263-L265) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 5 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 12 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 8 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 8 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 10 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 54 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vitest-pool-workers`, `@cloudflare/workers-oauth-provider`, `@cloudflare/workers-types`, `@hono/firebase-auth`, `@hono/vite-build`, `@hono/vite-dev-server`, `@hono/zod-validator`, `@modelcontextprotocol/server`, `@tailwindcss/forms`, `@tailwindcss/vite`, `@vitest/coverage-istanbul`, `@vitest/ui`, `chart.js`, `firebase`, `honox`, `jsdom`, `knip`, `prettier`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/qlitre/honox-kakeibo.git
cd honox-kakeibo
git checkout 455f5b60449b97e8adc8ae77ecdf0be774544066
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
