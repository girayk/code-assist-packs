# Niek/chatgpt-web

The scan reported no problems. 1 of the 1 checks stayed open.

| | |
|---|---|
| Project | [Niek/chatgpt-web](https://github.com/Niek/chatgpt-web) |
| Commit | [`b5a9ae5`](https://github.com/Niek/chatgpt-web/tree/b5a9ae5c0303d555724bf01fc777b20589858087) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 7 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Niek__chatgpt-web.csv](Niek__chatgpt-web.csv).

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
| 1 | `SVELTE-006` | [src/main.ts:6](https://github.com/Niek/chatgpt-web/blob/b5a9ae5c0303d555724bf01fc777b20589858087/src/main.ts#L6) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.63.0 | 0 | 0 | 1 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **1** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fullhuman/postcss-purgecss`, `@humanspeak/svelte-markdown`, `@microsoft/fetch-event-source`, `@rollup/plugin-dsv`, `@sveltejs/vite-plugin-svelte`, `@tauri-apps/cli`, `@tsconfig/svelte`, `@types/node`, `bulma`, `bulma-prefers-dark`, `copy-to-clipboard`, `dexie`, `dompurify`, `eslint`, `eslint-plugin-svelte`, `flourite`, `globals`, `gpt-tokenizer`, `postcss`, `sass`, `stacking-order`, `svelte-check`, `svelte-eslint-parser`, `svelte-fa`, `svelte-highlight`, `svelte-local-storage-store`, `svelte-modals`, `svelte-spa-router`, `svelte-typeahead`, `svelte-use-click-outside`, `tslib`, `typescript`, `typescript-eslint`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Niek/chatgpt-web.git
cd chatgpt-web
git checkout b5a9ae5c0303d555724bf01fc777b20589858087
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
