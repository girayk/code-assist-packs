# Bobliuuu/shopify-monolith

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Bobliuuu/shopify-monolith](https://github.com/Bobliuuu/shopify-monolith) |
| Commit | [`fbb334c`](https://github.com/Bobliuuu/shopify-monolith/tree/fbb334ccd1b6eb0096deba0e9e101ecd334755e7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-24 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 134 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 53 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 40 | The rule does not concern this place or the installed version |
| **Total** | **134** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Bobliuuu__shopify-monolith.csv](Bobliuuu__shopify-monolith.csv).

## Findings

### 1. Warning: `SEQUELIZE-002`, 1 place

| | |
|---|---|
| Rule | `SEQUELIZE-002` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619)) |
| Severity | Warning |
| Library | `sequelize` 6.37.7 |
| Review | Confirmed by reading the code |

**Problem.** sequelize.query() sends the SQL text to the database as given: only values that arrive through options.replacements or options.bind are escaped. Runtime values interpolated into the string reach the server verbatim.

**Fix.** Use bind or replacements instead of interpolation, for example sequelize.query('SELECT * FROM users WHERE id = $1', { bind: [id] }).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 38 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-007` | [store/src/server.ts:521](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L521) | Unresolved argument of express#default |
| 2 | `EXPRESS-007` | [store/src/server.ts:537](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L537) | Unresolved argument of express#default |
| 3 | `EXPRESS-007` | [store/src/server.ts:545](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L545) | Unresolved argument of express#default |
| 4 | `EXPRESS-007` | [store/src/server.ts:553](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L553) | Unresolved argument of express#default |
| 5 | `EXPRESS-007` | [store/src/server.ts:557](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L557) | Unresolved argument of express#default |
| 6 | `EXPRESS-007` | [store/src/server.ts:567](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L567) | Unresolved argument of express#default |
| 7 | `EXPRESS-007` | [store/src/server.ts:576](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L576) | Unresolved argument of express#default |
| 8 | `EXPRESS-007` | [store/src/server.ts:588](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L588) | Unresolved argument of express#default |
| 9 | `EXPRESS-007` | [store/src/server.ts:602](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L602) | Unresolved argument of express#default |
| 10 | `EXPRESS-007` | [store/src/server.ts:631](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L631) | Unresolved argument of express#default |
| 11 | `EXPRESS-007` | [store/src/server.ts:650](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L650) | Unresolved argument of express#default |
| 12 | `EXPRESS-007` | [store/src/server.ts:746](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L746) | Unresolved argument of express#default |
| 13 | `EXPRESS-007` | [store/src/server.ts:753](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L753) | Unresolved argument of express#default |
| 14 | `EXPRESS-007` | [store/src/server.ts:768](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L768) | Unresolved argument of express#default |
| 15 | `EXPRESS-007` | [store/src/server.ts:777](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L777) | Unresolved argument of express#default |
| 16 | `EXPRESS-007` | [store/src/server.ts:794](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L794) | Unresolved argument of express#default |
| 17 | `EXPRESS-007` | [store/src/server.ts:804](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L804) | Unresolved argument of express#default |
| 18 | `EXPRESS-007` | [store/src/server.ts:820](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L820) | Unresolved argument of express#default |
| 19 | `EXPRESS-007` | [store/src/server.ts:839](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L839) | Unresolved argument of express#default |
| 20 | `EXPRESS-007` | [store/src/server.ts:863](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L863) | Unresolved argument of express#default |
| 21 | `EXPRESS-007` | [store/src/server.ts:866](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L866) | Unresolved argument of express#default |
| 22 | `EXPRESS-007` | [store/src/server.ts:895](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L895) | Unresolved argument of express#default |
| 23 | `EXPRESS-007` | [store/src/server.ts:908](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L908) | Unresolved argument of express#default |
| 24 | `EXPRESS-007` | [store/src/server.ts:912](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L912) | Unresolved argument of express#default |
| 25 | `EXPRESS-007` | [store/src/server.ts:921](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L921) | Unresolved argument of express#default |
| 26 | `EXPRESS-007` | [store/src/server.ts:925](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L925) | Unresolved argument of express#default |
| 27 | `REACT-DOM-001` | [store/src/frontend.tsx:21](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/frontend.tsx#L21) | A condition decides whether react-dom/client#createRoot runs |
| 28 | `REACT-DOM-001` | [store/src/frontend.tsx:25](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/frontend.tsx#L25) | A condition decides whether react-dom/client#createRoot runs |
| 29 | `SEQUELIZE-002` | [store/src/scripts/reset-db.ts:39](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/scripts/reset-db.ts#L39) | Unresolved argument of sequelize#Sequelize |
| 30 | `SEQUELIZE-002` | [store/src/scripts/reset-db.ts:44](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/scripts/reset-db.ts#L44) | Unresolved argument of sequelize#Sequelize |
| 31 | `SEQUELIZE-005` | [store/src/scripts/reset-db.ts:55](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/scripts/reset-db.ts#L55) | Cannot verify sequelize#Sequelize operatorsAliases |
| 32 | `SEQUELIZE-005` | [store/src/server.ts:32](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L32) | Cannot verify sequelize#Sequelize operatorsAliases |
| 33 | `SEQUELIZE-008` | [store/src/scripts/reset-db.ts:39](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/scripts/reset-db.ts#L39) | Cannot verify sequelize#Sequelize replacements |
| 34 | `SEQUELIZE-008` | [store/src/scripts/reset-db.ts:44](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/scripts/reset-db.ts#L44) | Cannot verify sequelize#Sequelize replacements |
| 35 | `SEQUELIZE-008` | [store/src/server.ts:785](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L785) | Cannot verify sequelize#Sequelize replacements |
| 36 | `SEQUELIZE-008` | [store/src/server.ts:880](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L880) | Cannot verify sequelize#Sequelize replacements |
| 37 | `SEQUELIZE-009` | [store/src/scripts/reset-db.ts:55](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/scripts/reset-db.ts#L55) | Cannot verify sequelize#Sequelize dialect |
| 38 | `SEQUELIZE-009` | [store/src/server.ts:32](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L32) | Cannot verify sequelize#Sequelize dialect |
| 39 | `SEQUELIZE-010` | [store/src/scripts/reset-db.ts:55](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/scripts/reset-db.ts#L55) | Cannot verify sequelize#Sequelize timezone |
| 40 | `SEQUELIZE-010` | [store/src/server.ts:32](https://github.com/Bobliuuu/shopify-monolith/blob/fbb334ccd1b6eb0096deba0e9e101ecd334755e7/store/src/server.ts#L32) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `sequelize` | 6.37.7 | 1 | 27 | 12 | 29 |
| `express` | 5.1.0 | 0 | 22 | 26 | 2 |
| `stripe` | 18.4.0 | 0 | 0 | 0 | 7 |
| `react` | 19.1.1 | 0 | 4 | 0 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.1.1 | 0 | 0 | 2 | 0 |
| `axios` | 1.11.0 | 0 | 0 | 0 | 0 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **53** | **40** | **40** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 26 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 18 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 1 | 12 | 2 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 15 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 1 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 0 | 0 | 15 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 4 | 11 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 1 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 1 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.1.0 (rules cover 9.x), `stripe` 18.4.0 (rules cover 23.x).
- **No matching code.** The rules for `axios`, `jsonwebtoken`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@stripe/react-stripe-js`, `@stripe/stripe-js`, `@types/bun`, `@types/cors`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `bcryptjs`, `concurrently`, `dotenv`, `express-rate-limit`, `express-validator`, `morgan`, `nodemon`, `pg-hstore`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Bobliuuu/shopify-monolith.git
cd shopify-monolith
git checkout fbb334ccd1b6eb0096deba0e9e101ecd334755e7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
