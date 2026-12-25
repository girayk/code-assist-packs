# marklai1998/graphql-guard

The scan reported no problems. 75 of the 173 checks stayed open.

| | |
|---|---|
| Project | [marklai1998/graphql-guard](https://github.com/marklai1998/graphql-guard), "GraphQL Server permissions as another layer of abstraction!" |
| Commit | [`0e8652e`](https://github.com/marklai1998/graphql-guard/tree/0e8652e5600b9a3c48dbc247252259d60b2c4871) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 72 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 173 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 98 | The code follows the rule |
| Open | 75 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **173** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [marklai1998__graphql-guard.csv](marklai1998__graphql-guard.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 69 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **75** | |

<details>
<summary>All 75 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `GRAPHQL-014` | [src/constructors.ts:90](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/src/constructors.ts#L90) | A condition decides whether graphql#GraphQLError runs |
| 2 | `GRAPHQL-014` | [src/guard.ts:22](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/src/guard.ts#L22) | A condition decides whether graphql#GraphQLError runs |
| 3 | `GRAPHQL-014` | [src/rules.ts:68](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/src/rules.ts#L68) | A condition decides whether graphql#GraphQLError runs |
| 4 | `GRAPHQL-015` | [src/constructors.ts:90](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/src/constructors.ts#L90) | A condition decides whether graphql#GraphQLError runs |
| 5 | `GRAPHQL-015` | [src/guard.ts:22](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/src/guard.ts#L22) | A condition decides whether graphql#GraphQLError runs |
| 6 | `GRAPHQL-015` | [src/rules.ts:68](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/src/rules.ts#L68) | A condition decides whether graphql#GraphQLError runs |
| 7 | `GRAPHQL-021` | [performance/fixtures.ts:266](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/performance/fixtures.ts#L266) | Cannot verify graphql#execute schema, document |
| 8 | `GRAPHQL-021` | [tests/subscription.test.ts:47](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/subscription.test.ts#L47) | Cannot verify graphql#subscribe schema, document |
| 9 | `GRAPHQL-021` | [tests/subscription.test.ts:115](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/subscription.test.ts#L115) | Cannot verify graphql#subscribe schema, document |
| 10 | `GRAPHQL-021` | [tests/subscription.test.ts:168](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/subscription.test.ts#L168) | Cannot verify graphql#subscribe schema, document |
| 11 | `GRAPHQL-021` | [tests/sync.test.ts:23](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/sync.test.ts#L23) | Cannot verify graphql#execute schema, document |
| 12 | `GRAPHQL-023` | [tests/cache.test.ts:52](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L52) | Cannot verify graphql#graphql schema, source |
| 13 | `GRAPHQL-023` | [tests/cache.test.ts:114](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L114) | Cannot verify graphql#graphql schema, source |
| 14 | `GRAPHQL-023` | [tests/cache.test.ts:190](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L190) | Cannot verify graphql#graphql schema, source |
| 15 | `GRAPHQL-023` | [tests/cache.test.ts:258](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L258) | Cannot verify graphql#graphql schema, source |
| 16 | `GRAPHQL-023` | [tests/cache.test.ts:320](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L320) | Cannot verify graphql#graphql schema, source |
| 17 | `GRAPHQL-023` | [tests/cache.test.ts:384](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L384) | Cannot verify graphql#graphql schema, source |
| 18 | `GRAPHQL-023` | [tests/cache.test.ts:455](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L455) | Cannot verify graphql#graphql schema, source |
| 19 | `GRAPHQL-023` | [tests/cache.test.ts:517](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L517) | Cannot verify graphql#graphql schema, source |
| 20 | `GRAPHQL-023` | [tests/cache.test.ts:551](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L551) | Cannot verify graphql#graphql schema, source |
| 21 | `GRAPHQL-023` | [tests/cache.test.ts:557](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L557) | Cannot verify graphql#graphql schema, source |
| 22 | `GRAPHQL-023` | [tests/cache.test.ts:582](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L582) | Cannot verify graphql#graphql schema, source |
| 23 | `GRAPHQL-023` | [tests/cache.test.ts:606](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L606) | Cannot verify graphql#graphql schema, source |
| 24 | `GRAPHQL-023` | [tests/cache.test.ts:645](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L645) | Cannot verify graphql#graphql schema, source |
| 25 | `GRAPHQL-023` | [tests/cache.test.ts:657](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L657) | Cannot verify graphql#graphql schema, source |
| 26 | `GRAPHQL-023` | [tests/cache.test.ts:660](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/cache.test.ts#L660) | Cannot verify graphql#graphql schema, source |
| 27 | `GRAPHQL-023` | [tests/fallback.test.ts:60](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L60) | Cannot verify graphql#graphql schema, source |
| 28 | `GRAPHQL-023` | [tests/fallback.test.ts:107](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L107) | Cannot verify graphql#graphql schema, source |
| 29 | `GRAPHQL-023` | [tests/fallback.test.ts:158](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L158) | Cannot verify graphql#graphql schema, source |
| 30 | `GRAPHQL-023` | [tests/fallback.test.ts:205](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L205) | Cannot verify graphql#graphql schema, source |
| 31 | `GRAPHQL-023` | [tests/fallback.test.ts:259](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L259) | Cannot verify graphql#graphql schema, source |
| 32 | `GRAPHQL-023` | [tests/fallback.test.ts:291](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L291) | Cannot verify graphql#graphql schema, source |
| 33 | `GRAPHQL-023` | [tests/fallback.test.ts:307](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L307) | Cannot verify graphql#graphql schema, source |
| 34 | `GRAPHQL-023` | [tests/fallback.test.ts:331](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L331) | Cannot verify graphql#graphql schema, source |
| 35 | `GRAPHQL-023` | [tests/fallback.test.ts:386](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L386) | Cannot verify graphql#graphql schema, source |
| 36 | `GRAPHQL-023` | [tests/fallback.test.ts:435](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L435) | Cannot verify graphql#graphql schema, source |
| 37 | `GRAPHQL-023` | [tests/fallback.test.ts:475](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L475) | Cannot verify graphql#graphql schema, source |
| 38 | `GRAPHQL-023` | [tests/fallback.test.ts:513](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L513) | Cannot verify graphql#graphql schema, source |
| 39 | `GRAPHQL-023` | [tests/fallback.test.ts:586](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L586) | Cannot verify graphql#graphql schema, source |
| 40 | `GRAPHQL-023` | [tests/fallback.test.ts:624](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L624) | Cannot verify graphql#graphql schema, source |
| 41 | `GRAPHQL-023` | [tests/fallback.test.ts:637](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L637) | Cannot verify graphql#graphql schema, source |
| 42 | `GRAPHQL-023` | [tests/fallback.test.ts:663](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L663) | Cannot verify graphql#graphql schema, source |
| 43 | `GRAPHQL-023` | [tests/fallback.test.ts:704](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L704) | Cannot verify graphql#graphql schema, source |
| 44 | `GRAPHQL-023` | [tests/fallback.test.ts:724](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L724) | Cannot verify graphql#graphql schema, source |
| 45 | `GRAPHQL-023` | [tests/fallback.test.ts:748](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/fallback.test.ts#L748) | Cannot verify graphql#graphql schema, source |
| 46 | `GRAPHQL-023` | [tests/generator.test.ts:51](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L51) | Cannot verify graphql#graphql schema, source |
| 47 | `GRAPHQL-023` | [tests/generator.test.ts:112](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L112) | Cannot verify graphql#graphql schema, source |
| 48 | `GRAPHQL-023` | [tests/generator.test.ts:173](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L173) | Cannot verify graphql#graphql schema, source |
| 49 | `GRAPHQL-023` | [tests/generator.test.ts:248](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L248) | Cannot verify graphql#graphql schema, source |
| 50 | `GRAPHQL-023` | [tests/generator.test.ts:333](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L333) | Cannot verify graphql#graphql schema, source |
| 51 | `GRAPHQL-023` | [tests/generator.test.ts:367](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L367) | Cannot verify graphql#graphql schema, source |
| 52 | `GRAPHQL-023` | [tests/generator.test.ts:369](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L369) | Cannot verify graphql#graphql schema, source |
| 53 | `GRAPHQL-023` | [tests/generator.test.ts:388](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L388) | Cannot verify graphql#graphql schema, source |
| 54 | `GRAPHQL-023` | [tests/generator.test.ts:407](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/generator.test.ts#L407) | Cannot verify graphql#graphql schema, source |
| 55 | `GRAPHQL-023` | [tests/logic.test.ts:51](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L51) | Cannot verify graphql#graphql schema, source |
| 56 | `GRAPHQL-023` | [tests/logic.test.ts:107](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L107) | Cannot verify graphql#graphql schema, source |
| 57 | `GRAPHQL-023` | [tests/logic.test.ts:184](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L184) | Cannot verify graphql#graphql schema, source |
| 58 | `GRAPHQL-023` | [tests/logic.test.ts:264](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L264) | Cannot verify graphql#graphql schema, source |
| 59 | `GRAPHQL-023` | [tests/logic.test.ts:316](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L316) | Cannot verify graphql#graphql schema, source |
| 60 | `GRAPHQL-023` | [tests/logic.test.ts:394](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L394) | Cannot verify graphql#graphql schema, source |
| 61 | `GRAPHQL-023` | [tests/logic.test.ts:447](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L447) | Cannot verify graphql#graphql schema, source |
| 62 | `GRAPHQL-023` | [tests/logic.test.ts:474](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L474) | Cannot verify graphql#graphql schema, source |
| 63 | `GRAPHQL-023` | [tests/logic.test.ts:512](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L512) | Cannot verify graphql#graphql schema, source |
| 64 | `GRAPHQL-023` | [tests/logic.test.ts:579](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/logic.test.ts#L579) | Cannot verify graphql#graphql schema, source |
| 65 | `GRAPHQL-023` | [tests/review-hardening.test.ts:24](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/review-hardening.test.ts#L24) | Cannot verify graphql#graphql schema, source |
| 66 | `GRAPHQL-023` | [tests/review-hardening.test.ts:72](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/review-hardening.test.ts#L72) | Cannot verify graphql#graphql schema, source |
| 67 | `GRAPHQL-023` | [tests/review-hardening.test.ts:97](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/review-hardening.test.ts#L97) | Cannot verify graphql#graphql schema, source |
| 68 | `GRAPHQL-023` | [tests/review-hardening.test.ts:130](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/review-hardening.test.ts#L130) | Cannot verify graphql#graphql schema, source |
| 69 | `GRAPHQL-023` | [tests/review-hardening.test.ts:149](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/review-hardening.test.ts#L149) | Cannot verify graphql#graphql schema, source |
| 70 | `GRAPHQL-023` | [tests/review-hardening.test.ts:189](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/review-hardening.test.ts#L189) | Cannot verify graphql#graphql schema, source |
| 71 | `GRAPHQL-023` | [tests/review-hardening.test.ts:213](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/review-hardening.test.ts#L213) | Cannot verify graphql#graphql schema, source |
| 72 | `GRAPHQL-023` | [tests/rule-tree.test.ts:16](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/rule-tree.test.ts#L16) | Cannot verify graphql#graphql schema, source |
| 73 | `GRAPHQL-023` | [tests/unhashable-parent.test.ts:36](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/unhashable-parent.test.ts#L36) | Cannot verify graphql#graphql schema, source |
| 74 | `GRAPHQL-023` | [tests/unhashable-parent.test.ts:58](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/unhashable-parent.test.ts#L58) | Cannot verify graphql#graphql schema, source |
| 75 | `GRAPHQL-023` | [tests/validation.test.ts:197](https://github.com/marklai1998/graphql-guard/blob/0e8652e5600b9a3c48dbc247252259d60b2c4871/tests/validation.test.ts#L197) | Cannot verify graphql#graphql schema, source |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 17.1.0 | 0 | 95 | 75 | 0 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 0 |
| `@apollo/server` | 6.0.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **98** | **75** | **0** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 2 | 3 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 2 | 3 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 7 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 7 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 7 | 0 | 0 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 5 | 0 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 5 | 0 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 64 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 64 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `graphql`, `jsonwebtoken`, so their rules did not run.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/aws-lambda`, `@biomejs/biome`, `@commitlint/cli`, `@graphql-tools/schema`, `@graphql-tools/utils`, `@marklai/shared-config-biome`, `@marklai/shared-config-commitlint`, `@marklai/shared-config-typescript`, `@types/aws-lambda`, `@types/jsonwebtoken`, `@types/node`, `@types/object-hash`, `@vitest/coverage-v8`, `bcryptjs`, `graphql-middleware`, `graphql-shield`, `graphql-yoga`, `lefthook`, `nexus`, `object-hash`, `tsdown`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/marklai1998/graphql-guard.git
cd graphql-guard
git checkout 0e8652e5600b9a3c48dbc247252259d60b2c4871
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
