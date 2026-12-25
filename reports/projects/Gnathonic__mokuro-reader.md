# Gnathonic/mokuro-reader

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Gnathonic/mokuro-reader](https://github.com/Gnathonic/mokuro-reader) |
| Commit | [`01685b0`](https://github.com/Gnathonic/mokuro-reader/tree/01685b0e4a81d4147b5474e0746f7caab225fe27) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 962 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,308 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 2,298 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **2,308** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Gnathonic__mokuro-reader.csv](Gnathonic__mokuro-reader.csv).

## Findings

### 1. Warning: `SVELTEKIT-010`, 1 place

| | |
|---|---|
| Rule | `SVELTEKIT-010` ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186)) |
| Severity | Warning |
| Library | `@sveltejs/kit` 3.5.0 |
| Review | Confirmed by reading the code |

**Problem.** json() and text() are deprecated in SvelteKit 3.

**Fix.** Return Response.json(data, init) or new Response(text, init) from endpoints.

<details>
<summary>The place</summary>

- [src/lib/server/gdrive-auth/http.ts:53](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/server/gdrive-auth/http.ts#L53)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VITEST-002` | [src/lib/components/Reader/Edit/\_\_tests\_\_/EditOverlay.test.ts:71](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/Edit/__tests__/EditOverlay.test.ts#L71) | Unresolved argument of vitest#afterEach |
| 2 | `VITEST-002` | [src/lib/components/Reader/Edit/\_\_tests\_\_/EditToolbar.test.ts:8](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/Edit/__tests__/EditToolbar.test.ts#L8) | Unresolved argument of vitest#afterEach |
| 3 | `VITEST-002` | [src/lib/components/Reader/Edit/\_\_tests\_\_/EditableBlock.grid.test.ts:116](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/Edit/__tests__/EditableBlock.grid.test.ts#L116) | Unresolved argument of vitest#afterEach |
| 4 | `VITEST-002` | [src/lib/components/Reader/Layers/\_\_tests\_\_/LayerNameModal.test.ts:21](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/Layers/__tests__/LayerNameModal.test.ts#L21) | Unresolved argument of vitest#afterEach |
| 5 | `VITEST-002` | [src/lib/components/Reader/Layers/\_\_tests\_\_/LayerPicker.test.ts:8](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/Layers/__tests__/LayerPicker.test.ts#L8) | Unresolved argument of vitest#afterEach |
| 6 | `VITEST-002` | [src/lib/components/Reader/\_\_tests\_\_/QuickActions.svelte.test.ts:9](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/__tests__/QuickActions.svelte.test.ts#L9) | Unresolved argument of vitest#afterEach |
| 7 | `VITEST-002` | [src/lib/components/Reader/\_\_tests\_\_/TextBoxContextMenu.test.ts:5](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/__tests__/TextBoxContextMenu.test.ts#L5) | Unresolved argument of vitest#afterEach |
| 8 | `VITEST-002` | [src/lib/components/Reader/\_\_tests\_\_/TextBoxes.test.ts:87](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/Reader/__tests__/TextBoxes.test.ts#L87) | Unresolved argument of vitest#afterEach |
| 9 | `VITEST-002` | [src/lib/components/\_\_tests\_\_/PositionOfferChip.test.ts:49](https://github.com/Gnathonic/mokuro-reader/blob/01685b0e4a81d4147b5474e0746f7caab225fe27/src/lib/components/__tests__/PositionOfferChip.test.ts#L49) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 2,295 | 9 | 0 |
| `@sveltejs/kit` | 3.5.0 | 1 | 1 | 0 | 0 |
| `svelte` | 5.60.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **2,298** | **9** | **0** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 1 | 0 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 246 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 721 | 9 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 229 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 960 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 138 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/msal-browser`, `@changesets/changelog-github`, `@changesets/cli`, `@eslint/js`, `@playwright/test`, `@sveltejs/adapter-vercel`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testing-library/svelte`, `@types/gapi`, `@types/gapi.client.drive-v3`, `@types/google.accounts`, `@types/google.picker`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/analytics`, `@vitest/coverage-v8`, `@zip.js/zip.js`, `autoprefixer`, `caniuse-lite`, `chart.js`, `cropperjs`, `dexie`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `fake-indexeddb`, `flowbite`, `flowbite-svelte`, `flowbite-svelte-icons`, `husky`, `jsdom`, `lint-staged`, `megajs`, `onnxruntime-web`, `onnxruntime-web-single`, `page-flip`, `pica`, `postcss`, `postcss-load-config`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `sass`, `svelte-check`, `svelte-easy-crop`, `tslib`, `typescript`, `webdav`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Gnathonic/mokuro-reader.git
cd mokuro-reader
git checkout 01685b0e4a81d4147b5474e0746f7caab225fe27
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
