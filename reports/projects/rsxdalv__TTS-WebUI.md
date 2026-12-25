# rsxdalv/TTS-WebUI

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI) |
| Commit | [`ecc55de`](https://github.com/rsxdalv/TTS-WebUI/tree/ecc55def8151592a9e2e22e07c630fab6b35984c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 849 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `react`, `react-dom`, `tailwindcss`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/abstract`, `@dnd-kit/dom`, `@dnd-kit/react`, `@emotion/css`, `@emotion/react`, `@fontsource/inter`, `@material-design-icons/svg`, `@radix-ui/react-accordion`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@tailwindcss/vite`, `@types/node`, `@types/path-browserify`, `@types/react`, `@types/react-dom`, `@waveform-playlist/annotations`, `@waveform-playlist/browser`, `@waveform-playlist/core`, `@waveform-playlist/playout`, `@waveform-playlist/recording`, `@waveform-playlist/ui-components`, `@xyflow/react`, `class-variance-authority`, `clsx`, `cmdk`, `country-flag-icons`, `lucide-react`, `path-browserify`, `playwright-core`, `react-dropzone`, `react-markdown`, `react-router-dom`, `remark-gfm`, `sonner`, `spessasynth_core`, `spessasynth_lib`, `styled-components`, `tailwind-merge`, `tailwindcss-animate`, `tone`, `typescript`, `wavesurfer.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rsxdalv/TTS-WebUI.git
cd TTS-WebUI
git checkout ecc55def8151592a9e2e22e07c630fab6b35984c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
