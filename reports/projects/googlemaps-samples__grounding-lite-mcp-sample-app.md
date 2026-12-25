# googlemaps-samples/grounding-lite-mcp-sample-app

The scan reported no problems. 7 of the 67 checks stayed open.

| | |
|---|---|
| Project | [googlemaps-samples/grounding-lite-mcp-sample-app](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app) |
| Commit | [`bb6fd96`](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/tree/bb6fd96ae268d68497a89d6fc81d54d802d277c3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 67 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 55 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **67** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [googlemaps-samples__grounding-lite-mcp-sample-app.csv](googlemaps-samples__grounding-lite-mcp-sample-app.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [api/previewHandler.ts:54](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/blob/bb6fd96ae268d68497a89d6fc81d54d802d277c3/api/previewHandler.ts#L54) | A condition decides whether axios#default.get runs |
| 2 | `AXIOS-009` | [api/previewHandler.ts:54](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/blob/bb6fd96ae268d68497a89d6fc81d54d802d277c3/api/previewHandler.ts#L54) | A condition decides whether axios#default.get runs |
| 3 | `AXIOS-012` | [api/previewHandler.ts:54](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/blob/bb6fd96ae268d68497a89d6fc81d54d802d277c3/api/previewHandler.ts#L54) | A condition decides whether axios#default.get runs |
| 4 | `EXPRESS-005` | [start.ts:178](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/blob/bb6fd96ae268d68497a89d6fc81d54d802d277c3/start.ts#L178) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-007` | [start.ts:121](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/blob/bb6fd96ae268d68497a89d6fc81d54d802d277c3/start.ts#L121) | A condition decides whether express#default runs |
| 6 | `EXPRESS-014` | [start.ts:189](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/blob/bb6fd96ae268d68497a89d6fc81d54d802d277c3/start.ts#L189) | Unresolved argument of express#default |
| 7 | `EXPRESS-021` | [start.ts:189](https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app/blob/bb6fd96ae268d68497a89d6fc81d54d802d277c3/start.ts#L189) | Unresolved argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 31 | 0 | 0 |
| `express` | 5.2.1 | 0 | 17 | 4 | 1 |
| `axios` | 1.21.1 | 0 | 7 | 3 | 2 |
| `vite` | 6.4.6 | 0 | 0 | 0 | 2 |
| `tailwindcss` | 4.1.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **55** | **7** | **5** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 8 | 1 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 6 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 20 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 6.4.6 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@modelcontextprotocol/sdk`, `@tailwindcss/vite`, `@types/cheerio`, `@types/express`, `@types/marked`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `cheerio`, `concurrently`, `dotenv`, `eslint`, `eslint-plugin-lit`, `lit`, `marked`, `nodemon`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/googlemaps-samples/grounding-lite-mcp-sample-app.git
cd grounding-lite-mcp-sample-app
git checkout bb6fd96ae268d68497a89d6fc81d54d802d277c3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
