# charlielockyer-rice/cabt-viewer

The scan reported no problems. 28 of the 64 checks stayed open.

| | |
|---|---|
| Project | [charlielockyer-rice/cabt-viewer](https://github.com/charlielockyer-rice/cabt-viewer), "Svelte viewer for CABT battle states and replays." |
| Commit | [`5bfcc21`](https://github.com/charlielockyer-rice/cabt-viewer/tree/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 122 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 64 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **64** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [charlielockyer-rice__cabt-viewer.csv](charlielockyer-rice__cabt-viewer.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **28** | |

<details>
<summary>All 28 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/App.clipMode.dom.test.ts:49](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.clipMode.dom.test.ts#L49) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [src/App.dom.test.ts:120](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.dom.test.ts#L120) | Cannot verify svelte#mount target, anchor, renderer |
| 3 | `SVELTE-006` | [src/App.dom.test.ts:281](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.dom.test.ts#L281) | Cannot verify svelte#mount target, anchor, renderer |
| 4 | `SVELTE-006` | [src/App.dom.test.ts:307](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.dom.test.ts#L307) | Cannot verify svelte#mount target, anchor, renderer |
| 5 | `SVELTE-006` | [src/App.dom.test.ts:330](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.dom.test.ts#L330) | Cannot verify svelte#mount target, anchor, renderer |
| 6 | `SVELTE-006` | [src/App.dom.test.ts:404](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.dom.test.ts#L404) | Cannot verify svelte#mount target, anchor, renderer |
| 7 | `SVELTE-006` | [src/App.handStability.dom.test.ts:116](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.handStability.dom.test.ts#L116) | Cannot verify svelte#mount target, anchor, renderer |
| 8 | `SVELTE-006` | [src/App.stability.dom.test.ts:103](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.stability.dom.test.ts#L103) | Cannot verify svelte#mount target, anchor, renderer |
| 9 | `SVELTE-006` | [src/lib/components/ClipBrowser.dom.test.ts:26](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ClipBrowser.dom.test.ts#L26) | Cannot verify svelte#mount target, anchor, renderer |
| 10 | `SVELTE-006` | [src/lib/components/ClipBrowser.dom.test.ts:45](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ClipBrowser.dom.test.ts#L45) | Cannot verify svelte#mount target, anchor, renderer |
| 11 | `SVELTE-006` | [src/lib/components/ClipPanel.dom.test.ts:88](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ClipPanel.dom.test.ts#L88) | Cannot verify svelte#mount target, anchor, renderer |
| 12 | `SVELTE-006` | [src/lib/components/ClipPanel.dom.test.ts:124](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ClipPanel.dom.test.ts#L124) | Cannot verify svelte#mount target, anchor, renderer |
| 13 | `SVELTE-006` | [src/lib/components/ImportScreen.dom.test.ts:40](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ImportScreen.dom.test.ts#L40) | Cannot verify svelte#mount target, anchor, renderer |
| 14 | `SVELTE-006` | [src/lib/components/ImportScreen.dom.test.ts:59](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ImportScreen.dom.test.ts#L59) | Cannot verify svelte#mount target, anchor, renderer |
| 15 | `SVELTE-006` | [src/lib/components/ImportScreen.dom.test.ts:70](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ImportScreen.dom.test.ts#L70) | Cannot verify svelte#mount target, anchor, renderer |
| 16 | `SVELTE-006` | [src/lib/components/QuickPlayScreen.dom.test.ts:35](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/QuickPlayScreen.dom.test.ts#L35) | Cannot verify svelte#mount target, anchor, renderer |
| 17 | `SVELTE-006` | [src/lib/components/SearchInspector.dom.test.ts:8](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/SearchInspector.dom.test.ts#L8) | Cannot verify svelte#mount target, anchor, renderer |
| 18 | `SVELTE-006` | [src/lib/components/prompts/ChooseCardsPrompt.dom.test.ts:49](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/prompts/ChooseCardsPrompt.dom.test.ts#L49) | Cannot verify svelte#mount target, anchor, renderer |
| 19 | `SVELTE-006` | [src/main.ts:11](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/main.ts#L11) | Cannot verify svelte#mount target, anchor, renderer |
| 20 | `SVELTE-008` | [src/App.clipMode.dom.test.ts:38](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.clipMode.dom.test.ts#L38) | A condition decides whether svelte#unmount runs |
| 21 | `SVELTE-008` | [src/App.dom.test.ts:33](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.dom.test.ts#L33) | A condition decides whether svelte#unmount runs |
| 22 | `SVELTE-008` | [src/App.handStability.dom.test.ts:25](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.handStability.dom.test.ts#L25) | A condition decides whether svelte#unmount runs |
| 23 | `SVELTE-008` | [src/App.stability.dom.test.ts:27](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/App.stability.dom.test.ts#L27) | A condition decides whether svelte#unmount runs |
| 24 | `SVELTE-008` | [src/lib/components/ClipBrowser.dom.test.ts:10](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ClipBrowser.dom.test.ts#L10) | A condition decides whether svelte#unmount runs |
| 25 | `SVELTE-008` | [src/lib/components/ClipPanel.dom.test.ts:59](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ClipPanel.dom.test.ts#L59) | A condition decides whether svelte#unmount runs |
| 26 | `SVELTE-008` | [src/lib/components/ImportScreen.dom.test.ts:10](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/ImportScreen.dom.test.ts#L10) | A condition decides whether svelte#unmount runs |
| 27 | `SVELTE-008` | [src/lib/components/QuickPlayScreen.dom.test.ts:10](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/QuickPlayScreen.dom.test.ts#L10) | A condition decides whether svelte#unmount runs |
| 28 | `SVELTE-008` | [src/lib/components/prompts/ChooseCardsPrompt.dom.test.ts:11](https://github.com/charlielockyer-rice/cabt-viewer/blob/5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b/src/lib/components/prompts/ChooseCardsPrompt.dom.test.ts#L11) | A condition decides whether svelte#unmount runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.9 | 0 | 0 | 0 | 33 |
| `svelte` | 5.56.3 | 0 | 2 | 28 | 0 |
| `vite` | 8.0.16 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **3** | **28** | **33** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 19 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 1 | 9 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 6 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 21 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.9 (rules cover 5.x).
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sveltejs/vite-plugin-svelte`, `@types/node`, `happy-dom`, `sirv-cli`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/charlielockyer-rice/cabt-viewer.git
cd cabt-viewer
git checkout 5bfcc21e27289cd0bb40cc3e8efcbd083b6c8b3b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
