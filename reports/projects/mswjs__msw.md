# mswjs/msw

The scan reported no problems. 11 of the 80 checks stayed open.

| | |
|---|---|
| Project | [mswjs/msw](https://github.com/mswjs/msw), "The industry standard for API mocking in JavaScript." |
| Commit | [`e78b1ea`](https://github.com/mswjs/msw/tree/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 461 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 80 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 55 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **80** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mswjs__msw.csv](mswjs__msw.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `GRAPHQL-016` | [src/graphql/graphql-handler.ts:174](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/src/graphql/graphql-handler.ts#L174) | A condition decides whether graphql#parse runs |
| 2 | `GRAPHQL-016` | [test/support/graphql.ts:85](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/support/graphql.ts#L85) | A condition decides whether graphql#parse runs |
| 3 | `GRAPHQL-017` | [src/graphql/graphql-handler.ts:174](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/src/graphql/graphql-handler.ts#L174) | A condition decides whether graphql#parse runs |
| 4 | `GRAPHQL-017` | [test/support/graphql.ts:85](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/support/graphql.ts#L85) | A condition decides whether graphql#parse runs |
| 5 | `GRAPHQL-018` | [src/graphql/graphql-handler.ts:174](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/src/graphql/graphql-handler.ts#L174) | A condition decides whether graphql#parse runs |
| 6 | `GRAPHQL-018` | [test/support/graphql.ts:85](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/support/graphql.ts#L85) | A condition decides whether graphql#parse runs |
| 7 | `GRAPHQL-023` | [test/protocols/graphql/batched-queries.batched-execute.node.test.ts:74](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/protocols/graphql/batched-queries.batched-execute.node.test.ts#L74) | Cannot verify graphql#graphql schema, source |
| 8 | `GRAPHQL-023` | [test/protocols/graphql/batched-queries.batched-execute.node.test.ts:161](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/protocols/graphql/batched-queries.batched-execute.node.test.ts#L161) | Cannot verify graphql#graphql schema, source |
| 9 | `GRAPHQL-023` | [test/protocols/graphql/compatibility.node.test.ts:22](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/protocols/graphql/compatibility.node.test.ts#L22) | Cannot verify graphql#graphql schema, source |
| 10 | `GRAPHQL-023` | [test/protocols/graphql/extensions.node.test.ts:22](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/protocols/graphql/extensions.node.test.ts#L22) | Cannot verify graphql#graphql schema, source |
| 11 | `GRAPHQL-023` | [test/protocols/graphql/response-patching.node.test.ts:48](https://github.com/mswjs/msw/blob/e78b1ea0ae9bd9470b8ab859b5d50158fececb7b/test/protocols/graphql/response-patching.node.test.ts#L48) | Cannot verify graphql#graphql schema, source |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 17.1.0 | 0 | 42 | 11 | 0 |
| `axios` | 1.22.0 | 0 | 6 | 0 | 11 |
| `express` | 5.3.0 | 0 | 5 | 0 | 3 |
| `fastify` | 5.12.8 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **55** | **11** | **14** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 3 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 3 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 3 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 12 | 2 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 12 | 2 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 12 | 2 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 5 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 5 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `vitest`, so their rules did not run.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@epic-web/test-server`, `@fastify/websocket`, `@graphql-typed-document-node/core`, `@inquirer/confirm`, `@msw/url`, `@mswjs/interceptors`, `@ossjs/release`, `@playwright/test`, `@types/express`, `@types/json-bigint`, `@types/node`, `@types/serviceworker`, `@types/ws`, `@vitest/browser-playwright`, `@web/dev-server`, `commitizen`, `cookie`, `cross-env`, `cz-conventional-changelog`, `esbuild`, `fs-teardown`, `glob`, `graphql-ws`, `graphql-yoga`, `headers-polyfill`, `is-node-process`, `jsdom`, `json-bigint`, `knip`, `lint-staged`, `outvariant`, `oxlint`, `page-with`, `prettier`, `publint`, `rettime`, `rimraf`, `simple-git-hooks`, `tough-cookie`, `tsdown`, `type-fest`, `typescript`, `until-async`, `ws`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mswjs/msw.git
cd msw
git checkout e78b1ea0ae9bd9470b8ab859b5d50158fececb7b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
