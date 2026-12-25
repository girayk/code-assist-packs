# adminsyspro/proxcenter-ui

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [adminsyspro/proxcenter-ui](https://github.com/adminsyspro/proxcenter-ui) |
| Commit | [`8e9b48f`](https://github.com/adminsyspro/proxcenter-ui/tree/8e9b48f68440ca2e622cf46b17bce331017caf93) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6,739 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `@testing-library/react`, `@testing-library/user-event`, `jose`, `next`, `next-auth`, `pg`, `react`, `react-dom`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 102 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/lang-yaml`, `@dagrejs/dagre`, `@emotion/cache`, `@emotion/react`, `@emotion/styled`, `@floating-ui/react`, `@fontsource/atkinson-hyperlegible`, `@fontsource/fira-sans`, `@fontsource/ibm-plex-sans`, `@fontsource/inter`, `@fontsource/jetbrains-mono`, `@fontsource/nunito`, `@fontsource/orbitron`, `@fontsource/poppins`, `@fontsource/rajdhani`, `@fontsource/source-sans-3`, `@iconify/json`, `@iconify/tools`, `@iconify/utils`, `@kubernetes/client-node`, `@mui/lab`, `@mui/material`, `@mui/material-nextjs`, `@mui/utils`, `@mui/x-data-grid`, `@mui/x-tree-view`, `@novnc/novnc`, `@peculiar/asn1-schema`, `@peculiar/x509`, `@prisma/adapter-pg`, `@scalar/api-reference-react`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/d3-sankey`, `@types/leaflet`, `@types/node`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/ssh2`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@xterm/addon-attach`, `@xterm/addon-fit`, `@xyflow/react`, `asn1js`, `autoprefixer`, `classnames`, `concurrently`, `cron-parser`, `d3-array`, `d3-sankey`, `dequal`, `dompurify`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-import`, `exceljs`, `flatted`, `form-data`, `html-to-image`, `jpeg-js`, `jsdom`, `leaflet`, `msw`, `nanoid`, `next-intl`, `otplib`, `postcss`, `postcss-styled-syntax`, `prettier`, `prisma`, `qrcode`, `react-colorful`, `react-grid-layout`, `react-leaflet`, `react-markdown`, `react-perfect-scrollbar`, `react-resizable`, `react-use`, `recharts`, `reflect-metadata`, `remark-gfm`, `server-only`, `ssh2`, `stylelint`, `stylelint-plugin-logical-css`, `stylis`, `stylis-plugin-rtl`, `swr`, `tailwindcss-logical`, `tar-stream`, `tsx`, `undici`, `ws`, `xterm`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/adminsyspro/proxcenter-ui.git
cd proxcenter-ui
git checkout 8e9b48f68440ca2e622cf46b17bce331017caf93
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
