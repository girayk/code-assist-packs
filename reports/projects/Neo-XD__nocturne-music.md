# Neo-XD/nocturne-music

The scan reported no problems.

| | |
|---|---|
| Project | [Neo-XD/nocturne-music](https://github.com/Neo-XD/nocturne-music) |
| Commit | [`7183e7c`](https://github.com/Neo-XD/nocturne-music/tree/7183e7c1282efefcaa8cb173bc2d90c7a8124d02) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 95 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 26 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **26** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Neo-XD__nocturne-music.csv](Neo-XD__nocturne-music.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 12 | 0 | 0 |
| `@sveltejs/kit` | 2.70.4 | 0 | 0 | 0 | 7 |
| `@vitejs/plugin-react` | 6.0.4 | 0 | 4 | 0 | 2 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `svelte` | 5.56.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2, 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.1.3, 8.1.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **17** | **0** | **9** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 5 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.4 (rules cover 3.x).
- **No matching code.** The rules for `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/dm-sans`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/inter`, `@fontsource-variable/montserrat`, `@fontsource-variable/outfit`, `@fontsource-variable/oxanium`, `@gsap/react`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@hugeicons/svelte`, `@internationalized/date`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/plugin-clipboard-manager`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@uimaxbai/am-lyrics`, `bits-ui`, `clsx`, `gsap`, `hls.js`, `mode-watcher`, `motion`, `ogl`, `oxlint`, `qrcode`, `shadcn-svelte`, `svelte-check`, `tailwind-merge`, `tailwind-variants`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Neo-XD/nocturne-music.git
cd nocturne-music
git checkout 7183e7c1282efefcaa8cb173bc2d90c7a8124d02
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
