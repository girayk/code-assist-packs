# How the rules were corrected

We corrected the rules in single steps. After each step, a script counted the wrong, right and unclear warnings again on the 1,909 repositories of the [main report](report.md). A step was kept only if fewer warnings were wrong and no warning that was right disappeared.

## Wrong warnings

| Step | Change | Wrong before | Wrong after | Right warnings lost | Decision |
|---:|---|---:|---:|---:|---|
| 1 | 9 rules only apply from the release that introduced the change, for example the release that deprecated a function | 1,700 | 1,389 | 0 | Kept |
| 2 | `NEXT-REVALIDATE-001` does not apply to Next.js 15 | 1,389 | 1,228 | 0 | Kept |
| 3 | Rules for SQL texts report only values that a parameter can carry, first version | 1,228 | 275 | 18 | Rejected |
| 4 | `NEST-QUEUE-004` reads every queue of `registerQueue()` | 1,228 | 1,218 | 0 | Kept |
| 5 | `TQ-QUERY-008` no longer checks `infiniteQueryOptions()` | 1,218 | 1,150 | 0 | Kept |
| 6 | `I18NEXT-007` and `I18NEXT-015` accept `init({ resources })` without `await`. `I18NEXT-008` was removed | 1,150 | 1,140 | 0 | Kept |
| 7 | `DRIZZLE-019` was removed | 1,140 | 1,018 | 0 | Kept |
| 8 | `SUPERTEST-004` accepts a request that `.end()` sends, `MYSQL2-007` accepts a release in `.then()` | 1,018 | 1,013 | 0 | Kept |
| 9 | Rules for SQL texts, repaired: they read lists, constants and helper functions | 1,013 | 15 | 0 | Kept |
| 10 | `ZOD-001` and `ZOD-004` do not apply to JavaScript from zod 4.4.0 on | 15 | 14 | 0 | Kept |
| 11 | `NEST-QUEUE-004` knows that a dynamic module can export what it registers | 14 | 13 | 0 | Kept |

The first count was 1,700. Before step 9, a second reading changed one verdict from wrong to unclear, so the report now says 1,699. The figures in the table are the ones measured at the time.

## Known mistakes

| Step | Change | Rules that caught no known mistake, before | After | Decision |
|---:|---|---:|---:|---|
| 1 | The test also changes `package.json` and uses newer projects. `MYSQL2-002` reports a name of an SSL profile that does not exist | 58 | 0 | Kept |
| 2 | Test in new projects: Code Assist reads a `next.config.js` that ends with `module.exports = config` | 2 | 0 | Kept |

The independent check then found that the report left out the tries without a report. We ran them with the real packages and counted every mistake that was not reported:

| Step | Change | Known mistakes missed, before | After | Decision |
|---:|---|---:|---:|---|
| 3 | `STRIPE-005`, `STRIPE-011`, `FASTIFY-017` and `DRIZZLE-023` report numbers and booleans. The test puts the examples for `SVELTEKIT-002`, `SVELTEKIT-003` and `NEXT-ROUTER-001` into files where these rules apply | 92 | 38 | Kept |

The changed rules account for 39 of these 54, the better test for 15.

In the same step, the rules for SQL texts stopped passing a text with an open table or column name, such as `SELECT * FROM ${table}`. No parameter can stand for a name, so these rules do not report it, but the name can come from a request. 870 checks that had passed are open now. No finding changed.

The first step is mostly a better test, not better rules. Of the 58 rules, 56 check `package.json`, which the first test never changed, and 2 were only tried with releases that are older than the rule. The one real gap was in `MYSQL2-002`, which caught other mistakes but missed an unknown SSL profile.

The second step also decided about 6,500 checks that stayed open before. It changed no finding.

## New projects

| Step | Change | Wrong before | Wrong after | Decision |
|---:|---|---:|---:|---|
| 1 | `CLERK-NEXT-011` only applies to projects that declare `next` | 13 | 0 | Kept |

These repositories are used now. The fair figure for new projects is the one from before this step: 13 of 109 findings were wrong. [Details](new-projects.md)

[Test report](report.md) · [Evidence for each rule](rules.md)
