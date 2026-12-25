# help-14/magma

The scan reported no problems. 18 of the 56 checks stayed open.

| | |
|---|---|
| Project | [help-14/magma](https://github.com/help-14/magma) |
| Commit | [`b65051b`](https://github.com/help-14/magma/tree/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 66 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 56 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 27 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **56** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [help-14__magma.csv](help-14__magma.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-015` | [src/lib/remotes/button.remote.ts:5](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/button.remote.ts#L5) | Cannot verify valibot#array ~run |
| 2 | `VALIBOT-015` | [src/lib/remotes/claude.remote.ts:95](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/claude.remote.ts#L95) | Cannot verify valibot#optional ~run |
| 3 | `VALIBOT-015` | [src/lib/remotes/docker.remote.ts:7](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/docker.remote.ts#L7) | Cannot verify valibot#optional ~run |
| 4 | `VALIBOT-015` | [src/lib/remotes/fetch.remote.ts:17](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/fetch.remote.ts#L17) | Cannot verify valibot#optional ~run |
| 5 | `VALIBOT-015` | [src/lib/remotes/fetch.remote.ts:18](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/fetch.remote.ts#L18) | Cannot verify valibot#optional ~run |
| 6 | `VALIBOT-015` | [src/lib/remotes/fetch.remote.ts:19](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/fetch.remote.ts#L19) | Cannot verify valibot#optional ~run |
| 7 | `VALIBOT-015` | [src/lib/remotes/rss.remote.ts:90](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/rss.remote.ts#L90) | Cannot verify valibot#optional ~run |
| 8 | `VALIBOT-015` | [src/lib/remotes/rss.remote.ts:91](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/rss.remote.ts#L91) | Cannot verify valibot#optional ~run |
| 9 | `VALIBOT-015` | [src/lib/remotes/stocks.remote.ts:95](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/stocks.remote.ts#L95) | Cannot verify valibot#optional ~run |
| 10 | `VALIBOT-015` | [src/lib/remotes/stocks.remote.ts:99](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/stocks.remote.ts#L99) | Cannot verify valibot#optional ~run |
| 11 | `VALIBOT-015` | [src/lib/remotes/weather.remote.ts:17](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/weather.remote.ts#L17) | Cannot verify valibot#optional ~run |
| 12 | `VALIBOT-015` | [src/lib/remotes/weather.remote.ts:18](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/weather.remote.ts#L18) | Cannot verify valibot#optional ~run |
| 13 | `VALIBOT-015` | [src/lib/remotes/weather.remote.ts:19](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/weather.remote.ts#L19) | Cannot verify valibot#optional ~run |
| 14 | `VALIBOT-015` | [src/lib/remotes/weather.remote.ts:20](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/weather.remote.ts#L20) | Cannot verify valibot#optional ~run |
| 15 | `VALIBOT-015` | [src/lib/remotes/weather.remote.ts:21](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/weather.remote.ts#L21) | Cannot verify valibot#optional ~run |
| 16 | `VALIBOT-015` | [src/lib/remotes/weather.remote.ts:22](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/weather.remote.ts#L22) | Cannot verify valibot#optional ~run |
| 17 | `VALIBOT-015` | [src/lib/remotes/youtube.remote.ts:6](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/youtube.remote.ts#L6) | Cannot verify valibot#array ~run |
| 18 | `VALIBOT-015` | [src/lib/remotes/youtube.remote.ts:61](https://github.com/help-14/magma/blob/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b/src/lib/remotes/youtube.remote.ts#L61) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.2 | 0 | 27 | 18 | 0 |
| `@sveltejs/kit` | 2.70.2 | 0 | 0 | 0 | 11 |
| `svelte` | 5.56.9 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **27** | **18** | **11** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 9 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 18 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 25 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.2 (rules cover 3.x).
- **No matching code.** The rules for `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/geist`, `@inlang/paraglide-js`, `@internationalized/date`, `@lucide/svelte`, `@simplewebauthn/server`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/node`, `bits-ui`, `clsx`, `fast-xml-parser`, `mode-watcher`, `oxfmt`, `oxlint`, `shadcn-svelte`, `svelte-check`, `svelte-dnd-action`, `svelte-sonner`, `tailwind-merge`, `tailwind-variants`, `tw-animate-css`, `typescript`, `vitepress`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/help-14/magma.git
cd magma
git checkout b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
