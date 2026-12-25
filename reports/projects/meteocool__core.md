# meteocool/core

The scan reported no problems. 7 of the 77 checks stayed open.

| | |
|---|---|
| Project | [meteocool/core](https://github.com/meteocool/core) |
| Commit | [`4d86159`](https://github.com/meteocool/core/tree/4d8615964457ec89ce2da88d94463d90a9c491eb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 788 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 77 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 62 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **77** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [meteocool__core.csv](meteocool__core.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/lib/lightningChart.ts:30](https://github.com/meteocool/core/blob/4d8615964457ec89ce2da88d94463d90a9c491eb/src/lib/lightningChart.ts#L30) | A condition decides whether date-fns#format runs |
| 2 | `SVELTE-006` | [src/entrypoints/android.ts:38](https://github.com/meteocool/core/blob/4d8615964457ec89ce2da88d94463d90a9c491eb/src/entrypoints/android.ts#L38) | A condition decides whether svelte#mount runs |
| 3 | `SVELTE-006` | [src/entrypoints/archive.ts:27](https://github.com/meteocool/core/blob/4d8615964457ec89ce2da88d94463d90a9c491eb/src/entrypoints/archive.ts#L27) | A condition decides whether svelte#mount runs |
| 4 | `SVELTE-006` | [src/entrypoints/ios.ts:40](https://github.com/meteocool/core/blob/4d8615964457ec89ce2da88d94463d90a9c491eb/src/entrypoints/ios.ts#L40) | A condition decides whether svelte#mount runs |
| 5 | `SVELTE-006` | [src/entrypoints/main.ts:48](https://github.com/meteocool/core/blob/4d8615964457ec89ce2da88d94463d90a9c491eb/src/entrypoints/main.ts#L48) | A condition decides whether svelte#mount runs |
| 6 | `SVELTE-006` | [src/entrypoints/meteoair.ts:47](https://github.com/meteocool/core/blob/4d8615964457ec89ce2da88d94463d90a9c491eb/src/entrypoints/meteoair.ts#L47) | A condition decides whether svelte#mount runs |
| 7 | `SVELTE-006` | [src/lib/studio/flightPage.ts:83](https://github.com/meteocool/core/blob/4d8615964457ec89ce2da88d94463d90a9c491eb/src/lib/studio/flightPage.ts#L83) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-fetch` | 0.17.0 | 0 | 62 | 0 | 4 |
| `svelte` | 5.57.0 | 0 | 0 | 6 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 4 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| **Total** | | **0** | **62** | **7** | **8** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 58 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 2 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 6 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 2 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.8 (rules cover 8.x).
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@dagrejs/dagre`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@playwright/test`, `@shoelace-style/shoelace`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `cf`, `chart.js`, `earcut`, `eslint`, `eslint-plugin-svelte`, `globals`, `idb`, `javascript-state-machine`, `maplibre-gl`, `ol`, `openapi-typescript`, `prettier`, `prettier-plugin-svelte`, `socket.io-client`, `svelte-check`, `svelte-i18n`, `typescript`, `typescript-eslint`, `vite-plugin-pwa`, `vite-plugin-static-copy`, `workbox-cacheable-response`, `workbox-core`, `workbox-expiration`, `workbox-precaching`, `workbox-routing`, `workbox-strategies`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/meteocool/core.git
cd core
git checkout 4d8615964457ec89ce2da88d94463d90a9c491eb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
