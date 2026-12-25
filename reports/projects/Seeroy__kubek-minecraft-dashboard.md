# Seeroy/kubek-minecraft-dashboard

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Seeroy/kubek-minecraft-dashboard](https://github.com/Seeroy/kubek-minecraft-dashboard) |
| Commit | [`97424bf`](https://github.com/Seeroy/kubek-minecraft-dashboard/tree/97424bfc790878d5f18fe6045cb96cf61990140e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,862 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@nestjs/cli`, `@nestjs/core`, `@nestjs/schedule`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/websockets`, `@tanstack/react-query`, `multer`, `next`, `react`, `react-dom`, `react-hook-form`, `rxjs`, `socket.io`, `tailwindcss`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 88 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@eslint/js`, `@grammyjs/auto-retry`, `@grammyjs/ratelimiter`, `@grammyjs/runner`, `@hloth/minecraft-query`, `@hookform/resolvers`, `@kubekpanel/blueprint-sdk`, `@kubekpanel/extension-sdk`, `@modelcontextprotocol/sdk`, `@monaco-editor/react`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@scalar/nestjs-api-reference`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@tanstack/react-virtual`, `@types/bcryptjs`, `@types/bun`, `@types/dockerode`, `@types/express`, `@types/gamedig`, `@types/multer`, `@types/node`, `@types/os-utils`, `@types/public-ip`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@xhmikosr/decompress`, `@xterm/headless`, `anser`, `bcryptjs`, `bun-types`, `chalk`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `compressing`, `cron`, `cross-env`, `dockerode`, `escape-carriage`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `framer-motion`, `ftpd`, `gamedig`, `globals`, `grammy`, `jimp`, `ky`, `lucide-react`, `mime-types`, `monaco-editor`, `next-themes`, `node-machine-id`, `openapi-typescript`, `ora`, `os-utils`, `otplib`, `pidusage`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `public-ip`, `qrcode`, `react-grid-layout`, `react-markdown`, `reflect-metadata`, `remark-gfm`, `shadcn`, `skullet`, `socket.io-client`, `source-map-support`, `tailwind-merge`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tw-animate-css`, `typescript`, `typescript-eslint`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Seeroy/kubek-minecraft-dashboard.git
cd kubek-minecraft-dashboard
git checkout 97424bfc790878d5f18fe6045cb96cf61990140e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
