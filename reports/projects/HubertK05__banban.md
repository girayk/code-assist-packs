# HubertK05/banban

The scan reported no problems. 1 of the 2 checks stayed open.

| | |
|---|---|
| Project | [HubertK05/banban](https://github.com/HubertK05/banban) |
| Commit | [`067de63`](https://github.com/HubertK05/banban/tree/067de63f579f5fbb02f645889bf477cd5b99b8b4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HubertK05__banban.csv](HubertK05__banban.csv).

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
| 1 | `SVELTE-006` | [src/main.ts:14](https://github.com/HubertK05/banban/blob/067de63f579f5fbb02f645889bf477cd5b99b8b4/src/main.ts#L14) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.19.9 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 1 |
| `vite` | 6.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **1** | **1** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 6.2.0 (rules cover 8.x).
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@floating-ui/dom`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@humanspeak/svelte-markdown`, `@skeletonlabs/skeleton`, `@skeletonlabs/tw-plugin`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/typography`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-shell`, `@tsconfig/svelte`, `@types/node`, `autoprefixer`, `postcss`, `postcss-load-config`, `prettier`, `prettier-plugin-svelte`, `svelte-check`, `svelte-dnd-action`, `svelte-fa`, `svelte-preprocess`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HubertK05/banban.git
cd banban
git checkout 067de63f579f5fbb02f645889bf477cd5b99b8b4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
