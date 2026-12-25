# BoundingBears/PersimmonReddit

The scan reported no problems.

| | |
|---|---|
| Project | [BoundingBears/PersimmonReddit](https://github.com/BoundingBears/PersimmonReddit) |
| Commit | [`37d3c16`](https://github.com/BoundingBears/PersimmonReddit/tree/37d3c16e7c83f3a3ebebcf9a7d61ef9c53b25e33) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 88 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 40 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 40 | The rule does not concern this place or the installed version |
| **Total** | **40** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BoundingBears__PersimmonReddit.csv](BoundingBears__PersimmonReddit.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 2.59.0 | 0 | 0 | 0 | 32 |
| `vitest` | 4.1.5 | 0 | 0 | 0 | 8 |
| `svelte` | 5.55.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.10 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **40** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTEKIT-004`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/stores.js#L1-L20) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 22 |
| [`SVELTEKIT-011`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2858-L2886) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 0 | 0 | 4 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 0 | 0 | 4 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 5 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.59.0 (rules cover 3.x), `vitest` 4.1.5 (rules cover 5.x).
- **No matching code.** The rules for `svelte`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@capacitor/android`, `@capacitor/app`, `@capacitor/assets`, `@capacitor/browser`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/filesystem`, `@capacitor/haptics`, `@capacitor/ios`, `@capacitor/preferences`, `@capacitor/share`, `@capacitor/splash-screen`, `@capacitor/status-bar`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@types/dompurify`, `dompurify`, `hls.js`, `jsdom`, `m3-svelte`, `marked`, `sharp`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BoundingBears/PersimmonReddit.git
cd PersimmonReddit
git checkout 37d3c16e7c83f3a3ebebcf9a7d61ef9c53b25e33
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
