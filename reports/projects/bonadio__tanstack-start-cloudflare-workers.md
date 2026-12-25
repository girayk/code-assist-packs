# bonadio/tanstack-start-cloudflare-workers

The scan reported no problems. 1 of the 5 checks stayed open.

| | |
|---|---|
| Project | [bonadio/tanstack-start-cloudflare-workers](https://github.com/bonadio/tanstack-start-cloudflare-workers) |
| Commit | [`73ae9fd`](https://github.com/bonadio/tanstack-start-cloudflare-workers/tree/73ae9fd9b65eae40cc6452e6b543c306943af0ad) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 11 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **5** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bonadio__tanstack-start-cloudflare-workers.csv](bonadio__tanstack-start-cloudflare-workers.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-ROUTER-004` | [src/router.ts:6](https://github.com/bonadio/tanstack-start-cloudflare-workers/blob/73ae9fd9b65eae40cc6452e6b543c306943af0ad/src/router.ts#L6) | Cannot verify @tanstack/react-router#createRouter routeTree |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-router` | 1.121.12 | 0 | 3 | 1 | 0 |
| `drizzle-orm` | 0.43.1 | 0 | 0 | 0 | 1 |
| `@vitejs/plugin-react` | 4.4.1 | 0 | 0 | 0 | 0 |
| `react` | 19.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `vite` | 6.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **1** | **1** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 1 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.4.1 (rules cover 6.x), `drizzle-orm` 0.43.1 (rules cover 0.x), `vite` 6.3.5 (rules cover 8.x).
- **No matching code.** The rules for `react`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tanstack/react-start`, `@tanstack/zod-adapter`, `@types/react`, `@types/react-dom`, `drizzle-zod`, `typescript`, `vite-tsconfig-paths`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bonadio/tanstack-start-cloudflare-workers.git
cd tanstack-start-cloudflare-workers
git checkout 73ae9fd9b65eae40cc6452e6b543c306943af0ad
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
