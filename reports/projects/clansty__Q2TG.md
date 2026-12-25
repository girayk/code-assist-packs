# clansty/Q2TG

The scan reported no problems. 10 of the 76 checks stayed open.

| | |
|---|---|
| Project | [clansty/Q2TG](https://github.com/clansty/Q2TG) |
| Commit | [`86829b2`](https://github.com/clansty/Q2TG/tree/86829b22f5eba24f259f3def28c52bbf0873d8db) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 100 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 76 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 55 | The rule does not concern this place or the installed version |
| **Total** | **76** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [clansty__Q2TG.csv](clansty__Q2TG.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [main/src/services/ForwardService.ts:206](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/services/ForwardService.ts#L206) | A condition decides whether axios#default.post runs |
| 2 | `AXIOS-010` | [main/src/services/ForwardService.ts:206](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/services/ForwardService.ts#L206) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-013` | [main/src/services/ForwardService.ts:206](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/services/ForwardService.ts#L206) | A condition decides whether axios#default.post runs |
| 4 | `DATEFNS-008` | [main/src/api/richHeader.tsx:67](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/api/richHeader.tsx#L67) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [main/src/api/richHeader.tsx:178](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/api/richHeader.tsx#L178) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [main/src/api/richHeader.tsx:182](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/api/richHeader.tsx#L182) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [main/src/api/richHeader.tsx:186](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/api/richHeader.tsx#L186) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [main/src/services/InChatCommandsService.ts:56](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/main/src/services/InChatCommandsService.ts#L56) | A condition decides whether date-fns#format runs |
| 9 | `VUE-005` | [ui/src/main.ts:7](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/ui/src/main.ts#L7) | Unresolved argument of vue#createApp |
| 10 | `VUE-007` | [ui/src/main.ts:7](https://github.com/clansty/Q2TG/blob/86829b22f5eba24f259f3def28c52bbf0873d8db/ui/src/main.ts#L7) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.24.1 | 0 | 0 | 0 | 39 |
| `@prisma/client` | 6.1.0 | 0 | 0 | 0 | 8 |
| `axios` | 1.7.9 | 0 | 4 | 3 | 1 |
| `date-fns` | 3.6.0, 4.1.0 | 0 | 1 | 5 | 2 |
| `vue` | 3.5.13 | 0 | 6 | 2 | 0 |
| `elysia` | 1.1.26 | 0 | 0 | 0 | 5 |
| `vite` | 5.4.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **11** | **10** | **55** |

<details>
<summary>Results by rule (26 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 5 | 2 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 5 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 1 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 4 |
| [`ZOD-055`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L497-L506) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 32 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.1.0 (rules cover 7.x), `date-fns` 3.6.0 (rules cover 4.x), `vite` 5.4.11 (rules cover 8.x), `zod` 3.24.1 (rules cover 4.x).
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bogeychan/elysia-polyfills`, `@elysiajs/eden`, `@elysiajs/html`, `@icqqjs/icqq`, `@kitajs/ts-html-plugin`, `@types/cli-progress`, `@types/dockerode`, `@types/ejs`, `@types/fluent-ffmpeg`, `@types/lodash`, `@types/markdown-escape`, `@types/mime-types`, `@types/node`, `@types/probe-image-size`, `@types/prompts`, `@types/tmp`, `@unocss/reset`, `@vitejs/plugin-vue-jsx`, `@vueuse/core`, `big-integer`, `canvas`, `cli-progress`, `dockerode`, `dotenv`, `esbuild`, `eviltransform`, `file-type`, `fluent-ffmpeg`, `image-size`, `linkify-string`, `lodash`, `log4js`, `mime-types`, `naive-ui`, `node-napcat-ts`, `nodejs-base64`, `posthog-node`, `prisma`, `prompts`, `quote-api`, `reconnecting-websocket`, `sass`, `sharp`, `silk-sdk`, `telegram`, `tmp-promise`, `tsx`, `typescript`, `undici`, `unocss`, `vue-router`, `vue-tg`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/clansty/Q2TG.git
cd Q2TG
git checkout 86829b22f5eba24f259f3def28c52bbf0873d8db
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
