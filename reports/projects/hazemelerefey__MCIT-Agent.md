# hazemelerefey/MCIT-Agent

The scan reported no problems. 1 of the 61 checks stayed open.

| | |
|---|---|
| Project | [hazemelerefey/MCIT-Agent](https://github.com/hazemelerefey/MCIT-Agent), "LobeHub - an open-source,comprehensive AI Agent framework that supports speech synthesis, multimodal, and extensible Function Call plugin system. Supports one-click free deployment of your private Cha" |
| Commit | [`7ce6a9c`](https://github.com/hazemelerefey/MCIT-Agent/tree/7ce6a9c540d9e05f970642d4bc0f4dfd29703bc5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16,263 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 61 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 60 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **61** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hazemelerefey__MCIT-Agent.csv](hazemelerefey__MCIT-Agent.csv).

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
| 1 | `VITE-007` | [apps/desktop/vite.shared.ts:33](https://github.com/hazemelerefey/MCIT-Agent/blob/7ce6a9c540d9e05f970642d4bc0f4dfd29703bc5/apps/desktop/vite.shared.ts#L33) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.3 | 0 | 58 | 0 | 0 |
| `vite` | 8.3.2 | 0 | 2 | 1 | 0 |
| `@aws-sdk/client-s3` | 3.932.0 | 0 | 0 | 0 | 0 |
| `drizzle-orm` | 0.45.3 | 0 | 0 | 0 | 0 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **60** | **1** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 11 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 32 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 13 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.2 (rules cover 27.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `drizzle-orm`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `@aws-sdk/client-s3`, `@tanstack/react-query`, `@testing-library/react`, `@testing-library/user-event`, `@trpc/server`, `@vitejs/plugin-react`, `better-auth`, `drizzle-orm`, `hono`, `i18next`, `ioredis`, `jose`, `next`, `nodemailer`, `openai`, `openapi-fetch`, `pg`, `playwright`, `react`, `react-dom`, `react-i18next`, `react-router`, `resend`, `stripe`, `vite`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 385 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aiden0z/pptx-renderer`, `@alint-js/cli`, `@ant-design/cssinjs`, `@anthropic-ai/claude-agent-sdk`, `@anthropic-ai/sandbox-runtime`, `@atlaskit/pragmatic-drag-and-drop`, `@atlaskit/pragmatic-drag-and-drop-hitbox`, `@auv-js/cli`, `@auv-js/sdk`, `@aws-sdk/client-bedrock-runtime`, `@aws-sdk/s3-request-presigner`, `@azure-rest/ai-inference`, `@azure/core-auth`, `@base-ui/react`, `@better-auth/expo`, `@better-auth/passkey`, `@cfworker/json-schema`, `@chat-adapter/discord`, `@chat-adapter/slack`, `@chat-adapter/state-ioredis`, `@chat-adapter/telegram`, `@cloudflare/vite-plugin`, `@codemirror/streamparser`, `@codesandbox/sandpack-react`, `@commitlint/cli`, `@composio/core`, `@cucumber/cucumber`, `@discordjs/rest`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@edge-runtime/vm`, `@electric-sql/pglite`, `@electron-toolkit/eslint-config-prettier`, `@electron-toolkit/eslint-config-ts`, `@electron-toolkit/preload`, `@electron-toolkit/tsconfig`, `@electron-toolkit/utils`, `@emoji-mart/data`, `@emoji-mart/react`, `@emotion/react`, `@fal-ai/client`, `@floating-ui/react`, `@formkit/auto-animate`, `@google/genai`, `@henrygd/queue`, `@hey-api/openapi-ts`, `@hono/standard-validator`, `@hono/zod-validator`, `@hpke/core`, `@hpke/dhkem-x25519`, `@huggingface/inference`, `@huggingface/tasks`, `@icons-pack/react-simple-icons`, `@inquirer/prompts`, `@khmyznikov/pwa-install`, `@larksuiteoapi/node-sdk`, `@lexical/utils`, `@lobehub/analytics`, `@lobehub/charts`, `@lobehub/editor`, `@lobehub/fluent-emoji`, `@lobehub/i18n-cli`, `@lobehub/icons`, `@lobehub/lint`, `@lobehub/market-sdk`, `@lobehub/market-types`, `@lobehub/seo-cli`, `@lobehub/tts`, `@lobehub/ui`, `@lydell/node-pty`, `@modelcontextprotocol/sdk`, `@mozilla/readability`, `@neondatabase/serverless`, `@next/third-parties`, `@noble/curves`, `@noble/hashes`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-jaeger`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@opentelemetry/winston-transport`, `@peculiar/webcrypto`, `@pierre/trees`, `@playwright/test`, `@prettier/sync`, `@react-pdf/renderer`, `@react-router/dev`, `@react-three/drei`, `@react-three/fiber`, `@rolldown/plugin-transform-imports`, `@saintno/comfyui-sdk`, `@scalar/hono-api-reference`, `@semantic-release/exec`, `@sentry/electron`, `@sentry/vite-plugin`, `@t3-oss/env-core`, `@t3-oss/env-nextjs`, `@testing-library/jest-dom`, `@thi.ng/base-n`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/async-retry`, `@types/chroma-js`, `@types/concat-stream`, `@types/crypto-js`, `@types/d3-dsv`, `@types/debug`, `@types/formidable`, `@types/fs-extra`, `@types/html-to-text`, `@types/ip`, `@types/json-schema`, `@types/keygrip`, `@types/node`, `@types/nodemailer`, `@types/numeral`, `@types/oidc-provider`, `@types/papaparse`, `@types/pdf-parse`, `@types/pdfkit`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/resolve`, `@types/rtl-detect`, `@types/semver`, `@types/set-cookie-parser`, `@types/three`, `@types/ua-parser-js`, `@types/unist`, `@types/ws`, `@types/xast`, `@types/yauzl`, `@typescript/native-preview`, `@upstash/qstash`, `@upstash/workflow`, `@vanilla-extract/css`, `@vanilla-extract/vite-plugin`, `@vercel/analytics`, `@vercel/edge-config`, `@vercel/functions`, `@vercel/otel`, `@vercel/speed-insights`, `@virtuoso.dev/masonry`, `@vitejs/devtools`, `@vitest/coverage-v8`, `@xmldom/xmldom`, `@xterm/addon-fit`, `@xterm/addon-web-links`, `@xterm/addon-webgl`, `@xterm/xterm`, `@xyflow/react`, `@zumer/snapdom`, `ahooks`, `ajv`, `ajv-keywords`, `anser`, `antd`, `antd-style`, `async-retry`, `bcryptjs`, `brotli-wasm`, `buffer.js`, `builder-util-runtime`, `chat`, `chroma-js`, `class-variance-authority`, `cmdk`, `code-inspector-plugin`, `comlink`, `commander`, `commitlint`, `concat-stream`, `consola`, `cookie`, `countries-and-timezones`, `cron-parser`, `cross-env`, `crypto-js`, `d3-dsv`, `dayjs`, `dbdocs`, `debug`, `diff`, `discord-api-types`, `docx-preview`, `dompurify`, `dotenv`, `dotenv-expand`, `dpdm-fast`, `drizzle-dbml-generator`, `drizzle-kit`, `drizzle-zod`, `electron`, `electron-builder`, `electron-log`, `electron-sparkle-updater`, `electron-store`, `electron-updater`, `electron-window-state`, `entities`, `epub2`, `es-toolkit`, `esbuild`, `eslint`, `eslint-plugin-mdx`, `exceljs`, `execa`, `expo-server-sdk`, `fake-indexeddb`, `fast-deep-equal`, `fast-glob`, `fetch-socks`, `fflate`, `ffmpeg-static`, `file-type`, `font-list`, `formidable`, `fs-extra`, `fuse.js`, `get-port-please`, `get-windows`, `glob`, `gpt-tokenizer`, `gray-matter`, `happy-dom`, `hono-openapi`, `html-to-text`, `http-proxy-agent`, `https-proxy-agent`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `ignore`, `immer`, `import-in-the-middle`, `isbot`, `js-sha256`, `jsondiffpatch`, `jsonl-parse-stringify`, `just-diff`, `keygrip`, `knip`, `langfuse`, `langfuse-core`, `lexical`, `linkedom`, `lint-staged`, `lodash`, `lucide-react`, `magic-string`, `mammoth`, `markdown-table`, `marked`, `mathjs`, `mcp-hello-world`, `mdast-util-to-markdown`, `mesurer`, `mime`, `motion`, `mppx`, `nanoid`, `nerdamer-prime`, `next-mdx-remote`, `next-themes`, `nextjs-toploader`, `node-addon-api`, `node-fetch`, `node-gyp`, `node-html-markdown`, `node-machine-id`, `node-screenshots`, `numeral`, `nuqs`, `octokit`, `officeparser`, `ogl`, `oidc-provider`, `ollama`, `openapi-typescript`, `ora`, `p-map`, `papaparse`, `partial-json`, `path-browserify-esm`, `pathe`, `pdf-parse`, `pdfjs-dist`, `pdfkit`, `picocolors`, `picospinner`, `pinyin-pro`, `plaiceholder`, `polished`, `prettier`, `pure-rand`, `pwa-install-handler`, `pyodide`, `query-string`, `random-words`, `raw-loader`, `rc-util`, `react-confetti`, `react-fast-marquee`, `react-hotkeys-hook`, `react-lazy-load`, `react-markdown`, `react-pdf`, `react-responsive`, `react-rnd`, `react-scan`, `react-virtuoso`, `react-wrap-balancer`, `remark`, `remark-cjk-friendly`, `remark-cli`, `remark-frontmatter`, `remark-gfm`, `remark-html`, `remark-mdx`, `remark-parse`, `remove-markdown`, `replicate`, `request-filtering-agent`, `require-in-the-middle`, `resolve`, `resolve-accept-language`, `rtl-detect`, `s3rver`, `semantic-release`, `semver`, `set-cookie-parser`, `sf-symbols-typescript`, `sharp`, `shiki`, `silk-wasm`, `standardwebhooks`, `strip-ansi`, `stylelint`, `superjson`, `svix`, `swr`, `three`, `tinyexec`, `tokenx`, `tree-kill`, `ts-md5`, `tsdown`, `tsup`, `tsx`, `type-fest`, `typescript`, `ua-parser-js`, `undici`, `unified`, `unist-builder`, `unist-util-visit`, `url-join`, `use-merge-value`, `uuid`, `virtua`, `vite-plugin-pwa`, `vite-tsconfig-paths`, `vitest-canvas-mock`, `word-extractor`, `wrangler`, `ws`, `xast-util-to-xml`, `xastscript`, `xlsx`, `yaml`, `yauzl`, `zod-compiler`, `zustand-utils`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hazemelerefey/MCIT-Agent.git
cd MCIT-Agent
git checkout 7ce6a9c540d9e05f970642d4bc0f4dfd29703bc5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
