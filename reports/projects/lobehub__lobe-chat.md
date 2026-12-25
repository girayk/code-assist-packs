# lobehub/lobe-chat

The scan reported no problems. 1 of the 73 checks stayed open.

| | |
|---|---|
| Project | [lobehub/lobe-chat](https://github.com/lobehub/lobe-chat), "LobeHub - an open-source,comprehensive AI Agent framework that supports speech synthesis, multimodal, and extensible Function Call plugin system. Supports one-click free deployment of your private Cha" |
| Commit | [`aa353a2`](https://github.com/lobehub/lobe-chat/tree/aa353a26ebdca8d076ae9ee96c3ee8f7fbdfd889) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 14,190 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 73 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 72 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **73** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lobehub__lobe-chat.csv](lobehub__lobe-chat.csv).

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
| 1 | `VITE-007` | [apps/desktop/vite.shared.ts:33](https://github.com/lobehub/lobe-chat/blob/aa353a26ebdca8d076ae9ee96c3ee8f7fbdfd889/apps/desktop/vite.shared.ts#L33) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 70 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 2 | 1 | 0 |
| `@aws-sdk/client-s3` | 3.932.0 | 0 | 0 | 0 | 0 |
| `drizzle-orm` | 0.45.3 | 0 | 0 | 0 | 0 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **72** | **1** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 14 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 40 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 14 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.2 (rules cover 27.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `drizzle-orm`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `@trpc/server`, `@vitejs/plugin-react`, `drizzle-orm`, `hono`, `i18next`, `jose`, `next`, `openai`, `pg`, `playwright`, `react`, `react-dom`, `react-i18next`, `react-router`, `vite`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **Large repository.** 2 packages were left out because the repository is over the size limit.
- **Not checked:** `root package` (too much source for one run (50 MB)).
- **Not checked:** `packages/const` (too much source for one run (1 MB)).
- **No rule pack.** 422 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aiden0z/pptx-renderer`, `@alint-js/cli`, `@anthropic-ai/claude-agent-sdk`, `@anthropic-ai/sandbox-runtime`, `@atlaskit/pragmatic-drag-and-drop`, `@atlaskit/pragmatic-drag-and-drop-hitbox`, `@auv-js/cli`, `@auv-js/sdk`, `@aws-sdk/client-bedrock-runtime`, `@aws-sdk/s3-request-presigner`, `@azure-rest/ai-inference`, `@azure/core-auth`, `@base-ui/react`, `@better-auth/expo`, `@better-auth/passkey`, `@breezystack/lamejs`, `@cfworker/json-schema`, `@chat-adapter/discord`, `@chat-adapter/slack`, `@chat-adapter/state-ioredis`, `@chat-adapter/telegram`, `@cloudflare/vite-plugin`, `@codemirror/streamparser`, `@codesandbox/sandpack-react`, `@commitlint/cli`, `@composio/core`, `@cucumber/cucumber`, `@discordjs/rest`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@edge-runtime/vm`, `@electric-sql/pglite`, `@electron-toolkit/eslint-config-prettier`, `@electron-toolkit/eslint-config-ts`, `@electron-toolkit/preload`, `@electron-toolkit/tsconfig`, `@electron-toolkit/utils`, `@emoji-mart/data`, `@emoji-mart/react`, `@emotion/react`, `@fal-ai/client`, `@floating-ui/react`, `@formkit/auto-animate`, `@google/genai`, `@henrygd/queue`, `@hey-api/openapi-ts`, `@hono/standard-validator`, `@hono/zod-validator`, `@hpke/core`, `@hpke/dhkem-x25519`, `@huggingface/inference`, `@huggingface/tasks`, `@icons-pack/react-simple-icons`, `@inquirer/prompts`, `@khmyznikov/pwa-install`, `@larksuiteoapi/node-sdk`, `@lexical/list`, `@lexical/rich-text`, `@lexical/table`, `@lexical/utils`, `@lobehub/a2ui`, `@lobehub/analytics`, `@lobehub/charts`, `@lobehub/commitlint-config`, `@lobehub/edge-contract`, `@lobehub/editor`, `@lobehub/fluent-emoji`, `@lobehub/i18n-cli`, `@lobehub/icons`, `@lobehub/market-sdk`, `@lobehub/market-types`, `@lobehub/oxlint-config`, `@lobehub/prettier-config`, `@lobehub/remarklint-config`, `@lobehub/semantic-release-config`, `@lobehub/seo-cli`, `@lobehub/stylelint-config`, `@lobehub/tts`, `@lobehub/ui`, `@lydell/node-pty`, `@modelcontextprotocol/client`, `@modelcontextprotocol/ext-apps`, `@modelcontextprotocol/node`, `@modelcontextprotocol/server`, `@mozilla/readability`, `@neondatabase/serverless`, `@noble/curves`, `@noble/hashes`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-jaeger`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@opentelemetry/winston-transport`, `@peculiar/webcrypto`, `@pierre/highlights`, `@pierre/trees`, `@playwright/test`, `@prettier/sync`, `@prometheus-io/client`, `@react-navigation/native`, `@react-pdf/renderer`, `@react-router/dev`, `@react-three/drei`, `@react-three/fiber`, `@rolldown/plugin-transform-imports`, `@saintno/comfyui-sdk`, `@scalar/hono-api-reference`, `@semantic-release/exec`, `@sentry/electron`, `@sentry/vite-plugin`, `@stylexjs/stylex`, `@stylexjs/unplugin`, `@t3-oss/env-core`, `@t3-oss/env-nextjs`, `@testing-library/jest-dom`, `@thi.ng/base-n`, `@trpc/client`, `@trpc/react-query`, `@types/async-retry`, `@types/chroma-js`, `@types/concat-stream`, `@types/crypto-js`, `@types/d3-dsv`, `@types/debug`, `@types/formidable`, `@types/fs-extra`, `@types/html-to-text`, `@types/ip`, `@types/json-schema`, `@types/keygrip`, `@types/node`, `@types/nodemailer`, `@types/numeral`, `@types/oidc-provider`, `@types/papaparse`, `@types/pdf-parse`, `@types/pdfkit`, `@types/pg`, `@types/proxy-from-env`, `@types/react`, `@types/react-dom`, `@types/resolve`, `@types/rtl-detect`, `@types/semver`, `@types/set-cookie-parser`, `@types/shell-quote`, `@types/three`, `@types/ua-parser-js`, `@types/unist`, `@types/write-file-atomic`, `@types/ws`, `@types/xast`, `@types/yauzl`, `@upstash/qstash`, `@upstash/workflow`, `@vanilla-extract/css`, `@vanilla-extract/vite-plugin`, `@virtuoso.dev/masonry`, `@vitejs/devtools`, `@vitest/coverage-v8`, `@xmldom/xmldom`, `@xterm/addon-fit`, `@xterm/addon-serialize`, `@xterm/addon-web-links`, `@xterm/addon-webgl`, `@xterm/headless`, `@xterm/xterm`, `@xyflow/react`, `@zumer/snapdom`, `acorn`, `acorn-walk`, `ahooks`, `ajv`, `ajv-keywords`, `anser`, `async-retry`, `bcryptjs`, `boxide`, `brotli-wasm`, `buffer.js`, `builder-util-runtime`, `chat`, `chroma-js`, `class-variance-authority`, `cmdk`, `comlink`, `commander`, `commitlint`, `concat-stream`, `consola`, `cookie`, `countries-and-timezones`, `cron-parser`, `cross-env`, `crypto-js`, `d3-dsv`, `dayjs`, `dbdocs`, `debug`, `diff`, `discord-api-types`, `docx-preview`, `dompurify`, `dotenv`, `dotenv-expand`, `dpdm-fast`, `drizzle-dbml-generator`, `drizzle-kit`, `drizzle-zod`, `electron`, `electron-builder`, `electron-log`, `electron-sparkle-updater`, `electron-store`, `electron-updater`, `electron-window-state`, `entities`, `epub2`, `es-toolkit`, `esbuild`, `eslint`, `exceljs`, `execa`, `expo`, `expo-router`, `expo-server-sdk`, `fake-indexeddb`, `fast-deep-equal`, `fast-glob`, `fetch-socks`, `fflate`, `file-type`, `font-list`, `formidable`, `fs-extra`, `fuse.js`, `get-port-please`, `get-windows`, `glob`, `gpt-tokenizer`, `gray-matter`, `happy-dom`, `hono-openapi`, `html-to-text`, `htmlparser2`, `http-proxy-agent`, `https-proxy-agent`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `ignore`, `immer`, `import-in-the-middle`, `ipaddr.js`, `isbot`, `js-sha256`, `jsondiffpatch`, `jsonl-parse-stringify`, `just-diff`, `katex`, `keygrip`, `knip`, `langfuse`, `langfuse-core`, `lexical`, `linkedom`, `lint-staged`, `local-replica`, `lodash`, `lucide-react`, `magic-string`, `mammoth`, `maplibre-gl`, `markdown-table`, `marked`, `masonic`, `mathjs`, `mcp-hello-world`, `mdast-util-to-markdown`, `mesurer`, `mime`, `motion`, `mppx`, `nanoid`, `nerdamer-prime`, `next-themes`, `nextjs-toploader`, `node-addon-api`, `node-datachannel`, `node-fetch`, `node-gyp`, `node-html-markdown`, `node-machine-id`, `node-screenshots`, `numeral`, `nuqs`, `octokit`, `officeparser`, `ogl`, `oidc-provider`, `ollama`, `openapi-typescript`, `ora`, `oxlint`, `p-map`, `papaparse`, `partial-json`, `path-browserify-esm`, `pathe`, `pdf-parse`, `pdfjs-dist`, `pdfkit`, `pele`, `picocolors`, `picospinner`, `pinyin-pro`, `plaiceholder`, `polished`, `postcss`, `postcss-selector-parser`, `postcss-value-parser`, `prettier`, `proxy-from-env`, `pure-rand`, `pwa-install-handler`, `pyodide`, `query-string`, `random-words`, `raw-loader`, `rc-util`, `react-confetti`, `react-fast-marquee`, `react-hotkeys-hook`, `react-lazy-load`, `react-markdown`, `react-native`, `react-pdf`, `react-responsive`, `react-rnd`, `react-scan`, `react-virtuoso`, `react-wrap-balancer`, `reflect-metadata`, `remark`, `remark-cjk-friendly`, `remark-cli`, `remark-frontmatter`, `remark-gfm`, `remark-html`, `remark-mdx`, `remark-parse`, `remove-markdown`, `replicate`, `request-filtering-agent`, `require-in-the-middle`, `resolve`, `resolve-accept-language`, `rtl-detect`, `s3rver`, `selfsigned`, `semantic-release`, `semver`, `set-cookie-parser`, `sf-symbols-typescript`, `sharp`, `shell-quote`, `shiki`, `silk-wasm`, `standardwebhooks`, `strip-ansi`, `stylelint`, `superjson`, `svix`, `swr`, `three`, `thumbhash`, `tinyexec`, `tldts`, `tokenx`, `tree-kill`, `ts-md5`, `tsdown`, `tsrs`, `tsup`, `tsx`, `type-fest`, `typescript`, `ua-parser-js`, `undici`, `unified`, `unist-builder`, `unist-util-visit`, `url-join`, `use-merge-value`, `uuid`, `virtua`, `vite-node`, `vite-plugin-pwa`, `vite-tsconfig-paths`, `vitest-canvas-mock`, `word-extractor`, `wrangler`, `write-file-atomic`, `ws`, `xast-util-to-xml`, `xastscript`, `xlsx`, `yaml`, `yauzl`, `yjs`, `zod-compiler`, `zustand-utils`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lobehub/lobe-chat.git
cd lobe-chat
git checkout aa353a26ebdca8d076ae9ee96c3ee8f7fbdfd889
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
