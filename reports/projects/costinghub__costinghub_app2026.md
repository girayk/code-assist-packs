# costinghub/costinghub_app2026

The scan reported no problems. 21 of the 892 checks stayed open.

| | |
|---|---|
| Project | [costinghub/costinghub_app2026](https://github.com/costinghub/costinghub_app2026) |
| Commit | [`f602276`](https://github.com/costinghub/costinghub_app2026/tree/f602276f9be2d75ae026dec8f1e4b3285be96246) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 307 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 892 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 26 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 845 | The rule does not concern this place or the installed version |
| **Total** | **892** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [costinghub__costinghub_app2026.csv](costinghub__costinghub_app2026.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server.ts:369](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L369) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [server.ts:366](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L366) | A condition decides whether express#default runs |
| 3 | `EXPRESS-005` | [server.ts:369](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L369) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [server.ts:109](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L109) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [server.ts:112](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L112) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [server.ts:150](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L150) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [server.ts:239](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L239) | A condition decides whether express#default runs |
| 8 | `EXPRESS-014` | [server.ts:371](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L371) | A condition decides whether express#default runs |
| 9 | `EXPRESS-019` | [server.ts:369](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L369) | A condition decides whether express#default.static runs |
| 10 | `EXPRESS-021` | [server.ts:371](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L371) | A condition decides whether express#default runs |
| 11 | `EXPRESS-022` | [server.ts:370](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/server.ts#L370) | A condition decides whether express#default runs |
| 12 | `SUPABASE-002` | [functions/api/\[\[path\]\].ts:89](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/functions/api/%5B%5Bpath%5D%5D.ts#L89) | Unresolved argument of @supabase/supabase-js#createClient |
| 13 | `SUPABASE-002` | [functions/api/\[\[route\]\].ts:71](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/functions/api/%5B%5Broute%5D%5D.ts#L71) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-002` | [functions/provision-subscription.ts:83](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/functions/provision-subscription.ts#L83) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-002` | [services/supabaseService.ts:47](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/services/supabaseService.ts#L47) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-002` | [src/services/supabaseService.ts:47](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/src/services/supabaseService.ts#L47) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-003` | [functions/api/\[\[path\]\].ts:89](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/functions/api/%5B%5Bpath%5D%5D.ts#L89) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-003` | [functions/api/\[\[route\]\].ts:71](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/functions/api/%5B%5Broute%5D%5D.ts#L71) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-003` | [functions/provision-subscription.ts:83](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/functions/provision-subscription.ts#L83) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-003` | [services/supabaseService.ts:47](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/services/supabaseService.ts#L47) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-003` | [src/services/supabaseService.ts:47](https://github.com/costinghub/costinghub_app2026/blob/f602276f9be2d75ae026dec8f1e4b3285be96246/src/services/supabaseService.ts#L47) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 812 |
| `express` | 5.2.1 | 0 | 15 | 11 | 1 |
| `@supabase/supabase-js` | 2.106.1 | 0 | 11 | 10 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 20 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 4 |
| `vite` | 6.4.2 | 0 | 0 | 0 | 2 |
| `hono` | 4.12.27 | 0 | 0 | 0 | 0 |
| `pg` | 8.19.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **26** | **21** | **845** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 20 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 2 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 5 | 4 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 8 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 201 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 187 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 424 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 2 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 2 | 5 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 2 | 5 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 7 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `date-fns` 3.6.0 (rules cover 4.x), `hono` 4.12.27 (rules cover 5.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.2 (rules cover 8.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@google/genai`, `@types/express`, `@types/pg`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `chart.js`, `chartjs-plugin-datalabels`, `dotenv`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `lucide-react`, `motion`, `postcss`, `react-chartjs-2`, `react-is`, `recharts`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/costinghub/costinghub_app2026.git
cd costinghub_app2026
git checkout f602276f9be2d75ae026dec8f1e4b3285be96246
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
