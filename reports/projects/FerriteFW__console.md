# FerriteFW/console

The scan reported no problems. 3 of the 4 checks stayed open.

| | |
|---|---|
| Project | [FerriteFW/console](https://github.com/FerriteFW/console), "Ferrite Console: live view, remote keys and (next) channel programming for Ferrite on the Radtel RT-950 Pro" |
| Commit | [`d5bc81b`](https://github.com/FerriteFW/console/tree/d5bc81b6be6cf329631c4ae65c9e86fa5944b42c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 260 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FerriteFW__console.csv](FerriteFW__console.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/main.ts:36](https://github.com/FerriteFW/console/blob/d5bc81b6be6cf329631c4ae65c9e86fa5944b42c/src/main.ts#L36) | A condition decides whether svelte#mount runs |
| 2 | `SVELTE-006` | [src/main.ts:38](https://github.com/FerriteFW/console/blob/d5bc81b6be6cf329631c4ae65c9e86fa5944b42c/src/main.ts#L38) | A condition decides whether svelte#mount runs |
| 3 | `VITE-007` | [vite.config.js:142](https://github.com/FerriteFW/console/blob/d5bc81b6be6cf329631c4ae65c9e86fa5944b42c/vite.config.js#L142) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.60.2 | 0 | 0 | 2 | 0 |
| `vite` | 8.3.4 | 0 | 1 | 1 | 0 |
| **Total** | | **0** | **1** | **3** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 2 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@playwright/test`, `@sveltejs/vite-plugin-svelte`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `leaflet`, `subset-font`, `vite-plugin-singlefile`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FerriteFW/console.git
cd console
git checkout d5bc81b6be6cf329631c4ae65c9e86fa5944b42c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
