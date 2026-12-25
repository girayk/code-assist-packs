# Cabeda/audiobook-generator

The scan reported no problems. 2 of the 126 checks stayed open.

| | |
|---|---|
| Project | [Cabeda/audiobook-generator](https://github.com/Cabeda/audiobook-generator) |
| Commit | [`4ade95b`](https://github.com/Cabeda/audiobook-generator/tree/4ade95b3fd34525d0441162e230bb2aed2690abb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 233 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 126 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 124 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **126** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cabeda__audiobook-generator.csv](Cabeda__audiobook-generator.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/main.ts:8](https://github.com/Cabeda/audiobook-generator/blob/4ade95b3fd34525d0441162e230bb2aed2690abb/src/main.ts#L8) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [src/prototype/main.ts:6](https://github.com/Cabeda/audiobook-generator/blob/4ade95b3fd34525d0441162e230bb2aed2690abb/src/prototype/main.ts#L6) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.5 | 0 | 124 | 0 | 0 |
| `svelte` | 5.57.2 | 0 | 0 | 2 | 0 |
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **124** | **2** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 56 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 9 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 53 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@diffusionstudio/vits-web`, `@eslint/js`, `@mediabunny/aac-encoder`, `@mediabunny/mp3-encoder`, `@mozilla/readability`, `@playwright/test`, `@sveltejs/vite-plugin-svelte`, `@types/html-to-text`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native-preview`, `@vitest/coverage-v8`, `@vitest/ui`, `epubjs`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `fake-indexeddb`, `franc-min`, `globals`, `html-to-text`, `husky`, `jsdom`, `jszip`, `kokoro-js`, `lint-staged`, `mediabunny`, `onnxruntime-web`, `pdfjs-dist`, `phonemizer`, `prettier`, `prettier-plugin-svelte`, `svelte-check`, `svelte-eslint-parser`, `typescript`, `vite-plugin-pwa`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cabeda/audiobook-generator.git
cd audiobook-generator
git checkout 4ade95b3fd34525d0441162e230bb2aed2690abb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
