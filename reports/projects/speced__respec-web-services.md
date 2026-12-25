# speced/respec-web-services

The scan reported no problems. 36 of the 133 checks stayed open.

| | |
|---|---|
| Project | [speced/respec-web-services](https://github.com/speced/respec-web-services), "respec.org website and HTTP APIs" |
| Commit | [`94b3d84`](https://github.com/speced/respec-web-services/tree/94b3d843e38689139bd44424de135dd8c91344ee) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 128 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 133 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 46 | The code follows the rule |
| Open | 36 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 51 | The rule does not concern this place or the installed version |
| **Total** | **133** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [speced__respec-web-services.csv](speced__respec-web-services.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 36 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **36** | |

<details>
<summary>All 36 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [app.ts:49](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L49) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [app.ts:50](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L50) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [app.ts:51](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L51) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [app.ts:52](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L52) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.ts:53](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L53) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.ts:54](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L54) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.ts:55](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L55) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.ts:56](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L56) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app.ts:57](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L57) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [app.ts:58](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L58) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [app.ts:59](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/app.ts#L59) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-022` | [routes/api/baseline/index.ts:13](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/api/baseline/index.ts#L13) | Unresolved argument of express#default.Router |
| 13 | `EXPRESS-022` | [routes/api/baseline/index.ts:17](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/api/baseline/index.ts#L17) | Unresolved argument of express#default.Router |
| 14 | `EXPRESS-022` | [routes/api/baseline/index.ts:21](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/api/baseline/index.ts#L21) | Unresolved argument of express#default.Router |
| 15 | `EXPRESS-022` | [routes/api/baseline/index.ts:25](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/api/baseline/index.ts#L25) | Unresolved argument of express#default.Router |
| 16 | `EXPRESS-022` | [routes/api/unicode/index.ts:14](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/api/unicode/index.ts#L14) | Unresolved argument of express#default.Router |
| 17 | `EXPRESS-022` | [routes/bibrefs/index.ts:32](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/bibrefs/index.ts#L32) | Unresolved argument of express#default.Router |
| 18 | `EXPRESS-022` | [routes/caniuse/index.ts:12](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/caniuse/index.ts#L12) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [routes/caniuse/index.ts:13](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/caniuse/index.ts#L13) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [routes/caniuse/index.ts:14](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/caniuse/index.ts#L14) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [routes/docs/index.ts:9](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/docs/index.ts#L9) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [routes/github/index.ts:10](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/github/index.ts#L10) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [routes/github/index.ts:11](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/github/index.ts#L11) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [routes/github/index.ts:12](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/github/index.ts#L12) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [routes/github/index.ts:13](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/github/index.ts#L13) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [routes/respec/index.ts:15](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/respec/index.ts#L15) | Unresolved argument of express#default.Router |
| 27 | `EXPRESS-022` | [routes/respec/index.ts:16](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/respec/index.ts#L16) | Unresolved argument of express#default.Router |
| 28 | `EXPRESS-022` | [routes/respec/index.ts:31](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/respec/index.ts#L31) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-022` | [routes/w3c/index.ts:10](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/w3c/index.ts#L10) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [routes/w3c/index.ts:11](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/w3c/index.ts#L11) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [routes/well-known/index.ts:7](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/well-known/index.ts#L7) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [routes/xref/index.ts:25](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/xref/index.ts#L25) | Unresolved argument of express#default.Router |
| 33 | `EXPRESS-022` | [routes/xref/index.ts:28](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/xref/index.ts#L28) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-022` | [routes/xref/index.ts:32](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/xref/index.ts#L32) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [routes/xref/index.ts:33](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/xref/index.ts#L33) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [routes/xref/index.ts:41](https://github.com/speced/respec-web-services/blob/94b3d843e38689139bd44424de135dd8c91344ee/routes/xref/index.ts#L41) | Unresolved argument of express#default.Router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 22 | 36 | 7 |
| `cors` | 2.8.6 | 0 | 9 | 0 | 44 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| **Total** | | **0** | **46** | **36** | **51** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 26 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 8 | 0 | 18 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 4 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 11 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 7 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 25 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@types/compression`, `@types/cors`, `@types/express`, `@types/jasmine`, `@types/morgan`, `@types/node`, `@types/split2`, `compression`, `express-rate-limit`, `jasmine`, `morgan`, `node-mocks-http`, `serialize-error`, `simple-git-hooks`, `split2`, `typescript`, `ucontent`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/speced/respec-web-services.git
cd respec-web-services
git checkout 94b3d843e38689139bd44424de135dd8c91344ee
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
