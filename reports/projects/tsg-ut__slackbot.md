# tsg-ut/slackbot

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [tsg-ut/slackbot](https://github.com/tsg-ut/slackbot) |
| Commit | [`a6f6cd8`](https://github.com/tsg-ut/slackbot/tree/a6f6cd80ec1778d59b85507eb857e2f7562361f2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 343 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 458 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 163 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 273 | The rule does not concern this place or the installed version |
| **Total** | **458** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tsg-ut__slackbot.csv](tsg-ut__slackbot.csv).

## Findings

### 1. Warning: `AXIOS-003`, 1 place

| | |
|---|---|
| Rule | `AXIOS-003` ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365)) |
| Severity | Warning |
| Library | `axios` 1.10.0 |
| Review | Confirmed by reading the code |

**Problem.** Every method alias of the default axios object (get, delete, head, options, post, put, patch, query, postForm, putForm, patchForm) and axios.request are async and return the promise from this.request(). Used as a bare statement the promise is discarded, so neither the response nor a rejection ever reaches the caller.

**Fix.** await the call, return it to the caller, or chain .then/.catch/.finally on it; use Promise.all([...]) with the returned promises for parallel requests.

<details>
<summary>The place</summary>

- [context-free/index.ts:211](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/context-free/index.ts#L211)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [\_\_mocks\_\_/scrape-it.ts:8](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/__mocks__/scrape-it.ts#L8) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [bin/intro-quiz-util.mts:172](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/bin/intro-quiz-util.mts#L172) | A condition decides whether axios#default.get runs |
| 3 | `AXIOS-008` | [\_\_mocks\_\_/scrape-it.ts:8](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/__mocks__/scrape-it.ts#L8) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 4 | `AXIOS-009` | [bin/intro-quiz-util.mts:172](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/bin/intro-quiz-util.mts#L172) | A condition decides whether axios#default.get runs |
| 5 | `AXIOS-011` | [\_\_mocks\_\_/scrape-it.ts:8](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/__mocks__/scrape-it.ts#L8) | Cannot verify axios#default validateStatus |
| 6 | `AXIOS-012` | [bin/intro-quiz-util.mts:172](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/bin/intro-quiz-util.mts#L172) | A condition decides whether axios#default.get runs |
| 7 | `FASTIFY-014` | [api/index.ts:21](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L21) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [api/index.ts:32](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L32) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [api/index.ts:37](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L37) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [api/index.ts:47](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L47) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [api/index.ts:60](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L60) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [bin/slack-verify.ts:17](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/bin/slack-verify.ts#L17) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-016` | [api/index.ts:21](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L21) | Cannot verify fastify#default bodyLimit |
| 14 | `FASTIFY-016` | [api/index.ts:32](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L32) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [api/index.ts:37](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L37) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [api/index.ts:47](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L47) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [api/index.ts:60](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L60) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [bin/slack-verify.ts:17](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/bin/slack-verify.ts#L17) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-021` | [api/index.ts:21](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L21) | Cannot verify fastify#default schema.body |
| 20 | `FASTIFY-021` | [api/index.ts:32](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L32) | Cannot verify fastify#default schema.body |
| 21 | `FASTIFY-021` | [api/index.ts:37](https://github.com/tsg-ut/slackbot/blob/a6f6cd80ec1778d59b85507eb857e2f7562361f2/api/index.ts#L37) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.10.0, 1.18.1 | 1 | 158 | 6 | 78 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 129 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 38 |
| `fastify` | 5.8.5 | 0 | 5 | 15 | 12 |
| `openai` | 6.45.0 | 0 | 0 | 0 | 10 |
| `redis` | 5.5.6 | 0 | 0 | 0 | 6 |
| **Total** | | **1** | **163** | **21** | **273** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 1 | 53 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 3 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 48 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 1 | 1 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 32 | 1 | 16 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 1 | 6 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 48 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 5 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 6 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 6 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 6 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 6 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 3 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 6 |
| [`OPENAI-008`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L676-L681) | 0 | 0 | 0 | 1 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 8 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 25 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 29 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 11 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 86 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `openai` 6.45.0 (rules cover 7.x), `redis` 5.5.6 (rules cover 6.x), `vitest` 4.1.9 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 140 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@discordjs/opus`, `@discordjs/voice`, `@distube/ytdl-core`, `@fastify/express`, `@fastify/formbody`, `@google-cloud/text-to-speech`, `@hakatashi/eslint-config`, `@hakatashi/riichi-core`, `@noble/ciphers`, `@octokit/webhooks`, `@sinonjs/fake-timers`, `@slack/bolt`, `@slack/events-api`, `@slack/interactive-messages`, `@slack/web-api`, `@snazzah/davey`, `@turf/turf`, `@types/byline`, `@types/common-tags`, `@types/concat-stream`, `@types/download`, `@types/encoding-japanese`, `@types/fs-extra`, `@types/js-yaml`, `@types/jsdom`, `@types/libmime`, `@types/lodash`, `@types/mustache`, `@types/node`, `@types/node-emoji`, `@types/node-persist`, `@types/node-schedule`, `@types/opentype.js`, `@types/qrcode`, `@types/redis`, `@types/sharp`, `@types/sinonjs__fake-timers`, `@types/suncalc`, `@types/twitter`, `@types/utf-8-validate`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native-preview`, `@vitest/coverage-v8`, `amae-koromo`, `async-mutex`, `aws-sdk`, `bcdice`, `bn.js`, `byline`, `canvas`, `cheerio`, `cloudinary`, `common-tags`, `concat-stream`, `csv-parse`, `d3`, `d3-cloud`, `dayjs`, `deepcopy`, `discord.js`, `dockerode`, `dotenv`, `download`, `eastasianwidth`, `ebisu-js`, `emoji-data-ts`, `encoding-japanese`, `eslint`, `eslint-config-google`, `eslint-config-prettier`, `eslint-formatter-rdjson`, `eslint-plugin-react`, `fast-levenshtein`, `fastify-plugin`, `firebase-admin`, `firebase-functions`, `firebase-functions-test`, `fs-extra`, `gifwrap`, `google-tts-api`, `googleapis`, `html-entities`, `iconv-lite`, `image-q`, `jaconv`, `japanese`, `jp-num`, `js-yaml`, `jsdom`, `jszip`, `kuromojin`, `libmime`, `lodash`, `mackerel`, `mailgun.js`, `microsoft-cognitiveservices-speech-sdk`, `miller-rabin`, `mobx`, `mobx-utils`, `mock-cloud-firestore`, `moment`, `moment-timezone`, `mp3-duration`, `mustache`, `node-emoji`, `node-persist`, `node-schedule`, `opentype.js`, `p-queue`, `pino-std-serializers`, `pluscodes`, `pm2`, `prettier-eslint-cli`, `primes-and-factors`, `prism-media`, `puppeteer`, `qrcode`, `rouge`, `scrape-it`, `sharp`, `shogi9.js`, `snapsvg`, `sql-template-strings`, `sqlite`, `sqlite3`, `suncalc`, `trie-prefix-tree`, `ts-node`, `ts-trueskill`, `tsx`, `twitter`, `typescript`, `utf-8-validate`, `wanakana`, `winston`, `winston-syslog`, `xml-js`, `yaml`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tsg-ut/slackbot.git
cd slackbot
git checkout a6f6cd80ec1778d59b85507eb857e2f7562361f2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
