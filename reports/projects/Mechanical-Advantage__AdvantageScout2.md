# Mechanical-Advantage/AdvantageScout2

The scan reported no problems. 2 of the 2 checks stayed open.

| | |
|---|---|
| Project | [Mechanical-Advantage/AdvantageScout2](https://github.com/Mechanical-Advantage/AdvantageScout2) |
| Commit | [`06710c3`](https://github.com/Mechanical-Advantage/AdvantageScout2/tree/06710c3fef214fa0712ce3ae89ac276166cf9535) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 26 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Mechanical-Advantage__AdvantageScout2.csv](Mechanical-Advantage__AdvantageScout2.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/main.ts:9](https://github.com/Mechanical-Advantage/AdvantageScout2/blob/06710c3fef214fa0712ce3ae89ac276166cf9535/src/main.ts#L9) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-008` | [src/main.ts:12](https://github.com/Mechanical-Advantage/AdvantageScout2/blob/06710c3fef214fa0712ce3ae89ac276166cf9535/src/main.ts#L12) | A condition decides whether svelte#unmount runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.57.0 | 0 | 0 | 2 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **2** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 6.4.3 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@capacitor-community/bluetooth-le`, `@capacitor/android`, `@capacitor/app`, `@capacitor/assets`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/filesystem`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@tsconfig/svelte`, `concurrently`, `daisyui`, `sharp`, `svelte-check`, `svelte-spa-router`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mechanical-Advantage/AdvantageScout2.git
cd AdvantageScout2
git checkout 06710c3fef214fa0712ce3ae89ac276166cf9535
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
