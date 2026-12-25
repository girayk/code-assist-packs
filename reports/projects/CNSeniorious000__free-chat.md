# CNSeniorious000/free-chat

The scan reported no problems.

| | |
|---|---|
| Project | [CNSeniorious000/free-chat](https://github.com/CNSeniorious000/free-chat) |
| Commit | [`fb5f44a`](https://github.com/CNSeniorious000/free-chat/tree/fb5f44ae61f201c09ebfc30d84bfcc51efcf161c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CNSeniorious000__free-chat.csv](CNSeniorious000__free-chat.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.5.3 | 0 | 1 | 0 | 0 |
| `svelte` | 5.63.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `svelte`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@astrojs/netlify`, `@astrojs/node`, `@astrojs/solid-js`, `@astrojs/svelte`, `@astrojs/vercel`, `@iconify/json`, `@joplin/turndown-plugin-gfm`, `@julr/unocss-preset-heropatterns`, `@lobehub/icons-static-svg`, `@solid-primitives/clipboard`, `@solid-primitives/event-listener`, `@solid-primitives/keyboard`, `@solid-primitives/scheduled`, `@solid-primitives/spring`, `@sveltejs/vite-plugin-svelte`, `@types/markdown-it`, `@types/reveal.js`, `@types/turndown`, `@typescript-eslint/parser`, `@unocss/astro`, `@unocss/core`, `@unocss/eslint-config`, `@unocss/extractor-svelte`, `@unocss/reset`, `@vite-pwa/astro`, `@xsai/stream-text`, `bits-ui`, `eslint`, `eslint-plugin-astro`, `eslint-plugin-format`, `eslint-plugin-svelte`, `eventsource-parser`, `highlight.js`, `katex`, `lenis`, `markdown-it`, `markdown-it-cjk-friendly`, `markdown-it-highlightjs`, `markdown-it-katex`, `number-flow`, `partial-json`, `reveal.js`, `solid-js`, `solid-toast`, `svelte-inview`, `svelte-persisted-state`, `svelte-ripple-action`, `svelte-sonner`, `tiktoken`, `turndown`, `typescript`, `unocss`, `unocss-preset-scrollbar`, `vite-plugin-devtools-json`, `vite-plugin-pwa`, `xsfetch`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CNSeniorious000/free-chat.git
cd free-chat
git checkout fb5f44ae61f201c09ebfc30d84bfcc51efcf161c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
