# comfy-addons/comfy-station

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [comfy-addons/comfy-station](https://github.com/comfy-addons/comfy-station) |
| Commit | [`8959254`](https://github.com/comfy-addons/comfy-station/tree/8959254b3b19c7d75d702475f720f9763a1468be) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 270 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@mikro-orm/core`, `@tanstack/react-query`, `@trpc/server`, `cors`, `elysia`, `ioredis`, `jsonwebtoken`, `next`, `next-auth`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 106 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/plugin-proposal-class-properties`, `@babel/plugin-proposal-decorators`, `@babel/plugin-transform-private-methods`, `@babel/plugin-transform-private-property-in-object`, `@elysiajs/bearer`, `@elysiajs/cron`, `@elysiajs/swagger`, `@heroicons/react`, `@hookform/resolvers`, `@langchain/core`, `@langchain/openai`, `@mikro-orm/cli`, `@mikro-orm/libsql`, `@mikro-orm/reflection`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@saintno/comfyui-sdk`, `@saintno/needed-tools`, `@tanstack/react-virtual`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/bun`, `@types/cors`, `@types/dagre`, `@types/file-saver`, `@types/jsonwebtoken`, `@types/lodash`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/uuid`, `@xterm/addon-fit`, `@xterm/xterm`, `@xyflow/react`, `autoprefixer`, `babel-plugin-react-compiler`, `babel-plugin-transform-typescript-metadata`, `citty`, `class-variance-authority`, `clsx`, `cmdk`, `dagre`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `fast-fuzzy`, `file-saver`, `framer-motion`, `httpsnippet`, `javascript-time-ago`, `jszip`, `libsql`, `lightgallery`, `lru-cache`, `lucide-react`, `mime`, `next-intl`, `npm-run-all2`, `perf_hooks`, `postcss`, `prettier`, `react-dropzone`, `react-idle-timer`, `react-photo-view`, `react-sortablejs`, `react-syntax-highlighter`, `react-winbox`, `react-zoom-pan-pinch`, `reflect-metadata`, `sass`, `sharp`, `source-map-support`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tailwindcss-animated`, `trpc-bun-adapter`, `ts-node`, `ts-results`, `tslib`, `typescript`, `ua-parser-js`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/comfy-addons/comfy-station.git
cd comfy-station
git checkout 8959254b3b19c7d75d702475f720f9763a1468be
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
