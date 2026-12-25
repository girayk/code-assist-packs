# Anixapp-Community/anixapp

The scan reported no problems. 7 of the 7 checks stayed open.

| | |
|---|---|
| Project | [Anixapp-Community/anixapp](https://github.com/Anixapp-Community/anixapp), "Быстрый клиент для просмотра аниме на базе Anixart API" |
| Commit | [`fd033d9`](https://github.com/Anixapp-Community/anixapp/tree/fd033d9e61d563b13613b9f6c7994d6d2c7b447c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 460 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Anixapp-Community__anixapp.csv](Anixapp-Community__anixapp.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/main.ts:40](https://github.com/Anixapp-Community/anixapp/blob/fd033d9e61d563b13613b9f6c7994d6d2c7b447c/src/main.ts#L40) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [src/overview-video-editor-main.ts:10](https://github.com/Anixapp-Community/anixapp/blob/fd033d9e61d563b13613b9f6c7994d6d2c7b447c/src/overview-video-editor-main.ts#L10) | A condition decides whether svelte#mount runs |
| 3 | `SVELTE-006` | [src/player-main.ts:14](https://github.com/Anixapp-Community/anixapp/blob/fd033d9e61d563b13613b9f6c7994d6d2c7b447c/src/player-main.ts#L14) | Cannot verify svelte#mount target, anchor, renderer |
| 4 | `VITE-004` | [vite.config.mts:21](https://github.com/Anixapp-Community/anixapp/blob/fd033d9e61d563b13613b9f6c7994d6d2c7b447c/vite.config.mts#L21) | A condition decides whether vite#loadEnv runs |
| 5 | `VITE-004` | [vite.config.mts:25](https://github.com/Anixapp-Community/anixapp/blob/fd033d9e61d563b13613b9f6c7994d6d2c7b447c/vite.config.mts#L25) | A condition decides whether vite#loadEnv runs |
| 6 | `VITE-007` | [vite.config.mts:21](https://github.com/Anixapp-Community/anixapp/blob/fd033d9e61d563b13613b9f6c7994d6d2c7b447c/vite.config.mts#L21) | A condition decides whether vite#loadEnv runs |
| 7 | `VITE-007` | [vite.config.mts:25](https://github.com/Anixapp-Community/anixapp/blob/fd033d9e61d563b13613b9f6c7994d6d2c7b447c/vite.config.mts#L25) | A condition decides whether vite#loadEnv runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vite` | 8.3.6 | 0 | 0 | 4 | 0 |
| `svelte` | 5.57.3 | 0 | 0 | 3 | 0 |
| `playwright` | 1.65.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **7** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 3 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 2 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@capacitor/android`, `@capacitor/app`, `@capacitor/cli`, `@capacitor/core`, `@electron/rebuild`, `@eneris/push-receiver`, `@eslint/compat`, `@eslint/js`, `@sveltejs/vite-plugin-svelte`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@xhayper/discord-rpc`, `anime4k-webgpu`, `anixapi`, `binauralfir`, `concurrently`, `cross-env`, `dashjs`, `electron`, `electron-builder`, `esbuild`, `eslint`, `eslint-plugin-svelte`, `ffmpeg-static`, `flag-icons`, `globals`, `gsap`, `hls.js`, `html-to-image`, `lottie-web`, `lucide`, `png2icons`, `postcss-html`, `sass`, `stylelint`, `stylelint-config-recommended-scss`, `svelte-check`, `typescript`, `wait-on`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Anixapp-Community/anixapp.git
cd anixapp
git checkout fd033d9e61d563b13613b9f6c7994d6d2c7b447c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
