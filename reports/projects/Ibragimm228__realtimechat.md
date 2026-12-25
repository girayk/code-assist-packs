# Ibragimm228/realtimechat

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Ibragimm228/realtimechat](https://github.com/Ibragimm228/realtimechat) |
| Commit | [`11e2660`](https://github.com/Ibragimm228/realtimechat/tree/11e2660d7ac7005311c7fcc4ba86578d2e80ea39) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 78 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-query`, `date-fns`, `elysia`, `next`, `react`, `react-dom`, `tailwindcss`, `zod`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/eden`, `@getmaapp/signal-wasm`, `@signalapp/libsignal-client`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/ratelimit`, `@upstash/realtime`, `@upstash/redis`, `babel-plugin-react-compiler`, `baseline-browser-mapping`, `eslint`, `eslint-config-next`, `nanoid`, `qrcode-generator`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ibragimm228/realtimechat.git
cd realtimechat
git checkout 11e2660d7ac7005311c7fcc4ba86578d2e80ea39
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
