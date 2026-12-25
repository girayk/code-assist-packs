# ninoseki/mitaka

The scan reported no problems. 30 of the 49 checks stayed open.

| | |
|---|---|
| Project | [ninoseki/mitaka](https://github.com/ninoseki/mitaka), "A browser extension for searching IP, domain, URL, hash, etc. via the context menu." |
| Commit | [`d924ab8`](https://github.com/ninoseki/mitaka/tree/d924ab81722eb61096e517e03e4ee7e06d4f1a20) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 137 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 49 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 19 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **49** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ninoseki__mitaka.csv](ninoseki__mitaka.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 27 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/entrypoints/background/index.ts:65](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/entrypoints/background/index.ts#L65) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/scanner/hybridanalysis.ts:56](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/scanner/hybridanalysis.ts#L56) | A condition decides whether valibot#parse runs |
| 3 | `VALIBOT-006` | [src/scanner/hybridanalysis.ts:60](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/scanner/hybridanalysis.ts#L60) | Cannot verify valibot#parse ~run |
| 4 | `VALIBOT-006` | [src/scanner/urlscan.ts:72](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/scanner/urlscan.ts#L72) | A condition decides whether valibot#parse runs |
| 5 | `VALIBOT-006` | [src/scanner/urlscan.ts:76](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/scanner/urlscan.ts#L76) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [src/scanner/virustotal.ts:72](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/scanner/virustotal.ts#L72) | A condition decides whether valibot#parse runs |
| 7 | `VALIBOT-006` | [src/scanner/virustotal.ts:76](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/scanner/virustotal.ts#L76) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [src/selector.ts:34](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/selector.ts#L34) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-006` | [src/storage.ts:15](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/storage.ts#L15) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [src/storage.ts:17](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/storage.ts#L17) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [src/storage.ts:24](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/storage.ts#L24) | Cannot verify valibot#parse ~run |
| 12 | `VALIBOT-006` | [src/storage.ts:26](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/storage.ts#L26) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [src/storage.ts:32](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/storage.ts#L32) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [src/storage.ts:37](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/storage.ts#L37) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [src/storage.ts:38](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/storage.ts#L38) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [tests/selector.spec.ts:228](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/tests/selector.spec.ts#L228) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-015` | [src/schemas.ts:4](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L4) | Cannot verify valibot#optional ~run |
| 18 | `VALIBOT-015` | [src/schemas.ts:5](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L5) | Cannot verify valibot#optional ~run |
| 19 | `VALIBOT-015` | [src/schemas.ts:6](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L6) | Cannot verify valibot#optional ~run |
| 20 | `VALIBOT-015` | [src/schemas.ts:7](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L7) | Cannot verify valibot#optional ~run |
| 21 | `VALIBOT-015` | [src/schemas.ts:21](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L21) | Cannot verify valibot#optional ~run |
| 22 | `VALIBOT-015` | [src/schemas.ts:22](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L22) | Cannot verify valibot#array ~run |
| 23 | `VALIBOT-015` | [src/schemas.ts:22](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L22) | Cannot verify valibot#optional ~run |
| 24 | `VALIBOT-015` | [src/schemas.ts:23](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L23) | Cannot verify valibot#array ~run |
| 25 | `VALIBOT-015` | [src/schemas.ts:23](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L23) | Cannot verify valibot#optional ~run |
| 26 | `VALIBOT-015` | [src/schemas.ts:24](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L24) | Cannot verify valibot#optional ~run |
| 27 | `VALIBOT-015` | [src/schemas.ts:33](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L33) | Cannot verify valibot#optional ~run |
| 28 | `VALIBOT-015` | [src/schemas.ts:34](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L34) | Cannot verify valibot#optional ~run |
| 29 | `VALIBOT-015` | [src/schemas.ts:35](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/schemas.ts#L35) | Cannot verify valibot#optional ~run |
| 30 | `VUE-005` | [src/entrypoints/options/main.ts:5](https://github.com/ninoseki/mitaka/blob/d924ab81722eb61096e517e03e4ee7e06d4f1a20/src/entrypoints/options/main.ts#L5) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 17 | 29 | 0 |
| `vue` | 3.5.47 | 0 | 2 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **19** | **30** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 16 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 3 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 13 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 14 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@github/mini-throttle`, `@ninoseki/eslint-plugin-neverthrow`, `@tailwindcss/vite`, `@types/chrome`, `@types/node`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `@vue/eslint-config-typescript`, `@webext-core/messaging`, `@wxt-dev/auto-icons`, `@wxt-dev/module-vue`, `coveralls`, `daisyui`, `eslint`, `eslint-plugin-oxlint`, `eslint-plugin-regexp`, `eslint-plugin-simple-import-sort`, `eslint-plugin-vue`, `husky`, `ioc-extractor`, `js-base64`, `js-sha256`, `just-truncate`, `lint-staged`, `neverthrow`, `npm-run-all2`, `oxfmt`, `tsx`, `typescript`, `typescript-eslint`, `vue-tsc`, `wxt`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ninoseki/mitaka.git
cd mitaka
git checkout d924ab81722eb61096e517e03e4ee7e06d4f1a20
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
