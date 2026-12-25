# venetanji/tetrilaunch

The scan reported no problems.

| | |
|---|---|
| Project | [venetanji/tetrilaunch](https://github.com/venetanji/tetrilaunch), "Tetrilaunch — marketing-only public site and D1 API; native game in app/." |
| Commit | [`2703fdd`](https://github.com/venetanji/tetrilaunch/tree/2703fdd574b1cbc53d7d87c67240a235f7a7c8d4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 179 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 77 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 68 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **77** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [venetanji__tetrilaunch.csv](venetanji__tetrilaunch.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `playwright` | 1.56.1 | 0 | 68 | 0 | 9 |
| `jose` | 6.2.10 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **68** | **0** | **9** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 5 | 0 | 9 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 14 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 14 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 35 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 5.4.21 (rules cover 8.x).
- **No matching code.** The rules for `jose` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@capacitor/android`, `@capacitor/assets`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/haptics`, `@capacitor/ios`, `@capacitor/screen-orientation`, `@capgo/capacitor-social-login`, `@cloudflare/workers-types`, `@revenuecat/purchases-capacitor`, `@revenuecat/purchases-capacitor-ui`, `@revenuecat/purchases-js`, `@types/matter-js`, `@types/node`, `electron`, `electron-builder`, `matter-js`, `steamworks.js`, `tsx`, `typescript`, `vite-plugin-pwa`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/venetanji/tetrilaunch.git
cd tetrilaunch
git checkout 2703fdd574b1cbc53d7d87c67240a235f7a7c8d4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
