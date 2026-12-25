# dtschust/drews-little-helpers

The scan reported no problems.

| | |
|---|---|
| Project | [dtschust/drews-little-helpers](https://github.com/dtschust/drews-little-helpers) |
| Commit | [`723947c`](https://github.com/dtschust/drews-little-helpers/tree/723947cca23cdeccacf46f3552677c8c66d2affa) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 37 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 41 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 40 | The rule does not concern this place or the installed version |
| **Total** | **41** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dtschust__drews-little-helpers.csv](dtschust__drews-little-helpers.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mongoose` | 8.1.0 | 0 | 0 | 0 | 32 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 8 |
| `fastify` | 5.6.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **40** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 0 | 0 | 14 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 0 | 0 | 15 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 3 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `mongoose` 8.1.0 (rules cover 9.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@fastify/formbody`, `@modelcontextprotocol/sdk`, `@slack/web-api`, `@types/http-proxy`, `@types/lodash`, `@types/node`, `@types/xml2js`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `diff`, `dotenv`, `dropbox`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-prettier`, `forever`, `form-data`, `http-proxy`, `innertext`, `lodash`, `prettier`, `puppeteer`, `slack-block-builder`, `tplink-smarthome-api`, `tsx`, `typescript`, `wifi-name`, `xml2js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dtschust/drews-little-helpers.git
cd drews-little-helpers
git checkout 723947cca23cdeccacf46f3552677c8c66d2affa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
