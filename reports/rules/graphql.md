# Rules for graphql

This page shows the evidence for each of the 28 rules for `graphql`. The rules were reviewed for release 17.1.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 6 |
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 14 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`GRAPHQL-001`](#graphql-001) | Warning | Catches known mistakes, decides in real code | 256 | 0 | 0 | 0 | 0 | 5 of 5 |
| [`GRAPHQL-002`](#graphql-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 30 of 30 |
| [`GRAPHQL-003`](#graphql-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 20 of 20 |
| [`GRAPHQL-004`](#graphql-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 20 of 20 |
| [`GRAPHQL-005`](#graphql-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 20 of 20 |
| [`GRAPHQL-006`](#graphql-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 40 of 40 |
| [`GRAPHQL-007`](#graphql-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`GRAPHQL-008`](#graphql-008) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`GRAPHQL-009`](#graphql-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`GRAPHQL-010`](#graphql-010) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`GRAPHQL-011`](#graphql-011) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 40 of 40 |
| [`GRAPHQL-012`](#graphql-012) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`GRAPHQL-013`](#graphql-013) | Error | Catches known mistakes, no decision in real code | 0 | 5 | 0 | 0 | 0 | 15 of 15 |
| [`GRAPHQL-014`](#graphql-014) | Warning | Catches known mistakes, decides in real code | 436 | 271 | 0 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-015`](#graphql-015) | Warning | Confirmed in real code | 408 | 295 | 4 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-016`](#graphql-016) | Warning | Confirmed in real code | 1,934 | 102 | 1 | 0 | 0 | 6 of 6 |
| [`GRAPHQL-017`](#graphql-017) | Warning | Catches known mistakes, decides in real code | 1,976 | 103 | 0 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-018`](#graphql-018) | Warning | Catches known mistakes, decides in real code | 1,976 | 103 | 0 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-019`](#graphql-019) | Warning | Catches known mistakes, decides in real code | 68 | 1 | 0 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-020`](#graphql-020) | Warning | Catches known mistakes, decides in real code | 64 | 5 | 0 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-021`](#graphql-021) | Error | Catches known mistakes, no decision in real code | 0 | 387 | 0 | 0 | 0 | 70 of 70 |
| [`GRAPHQL-022`](#graphql-022) | Warning | Catches known mistakes, decides in real code | 370 | 17 | 0 | 0 | 0 | 30 of 30 |
| [`GRAPHQL-023`](#graphql-023) | Warning | Catches known mistakes, no decision in real code | 0 | 502 | 0 | 0 | 0 | 20 of 20 |
| [`GRAPHQL-024`](#graphql-024) | Warning | Confirmed in real code | 0 | 0 | 6 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-025`](#graphql-025) | Warning | Confirmed in real code | 0 | 0 | 8 | 0 | 0 | 10 of 10 |
| [`GRAPHQL-026`](#graphql-026) | Warning | Confirmed in real code | 0 | 0 | 2 | 0 | 0 | 20 of 20 |
| [`GRAPHQL-027`](#graphql-027) | Warning | Confirmed in real code | 27 | 6 | 50 | 0 | 0 | 30 of 30 |
| [`GRAPHQL-028`](#graphql-028) | Warning | Catches known mistakes, decides in real code | 495 | 0 | 0 | 0 | 0 | 5 of 5 |

## GRAPHQL-001

graphql 17.1.0 declares engines.node ^22.0.0 \|\| ^24.0.0 \|\| >=26.0.0; the consumer package.json engines.node range must overlap a Node.js line the package supports. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 256 checks passed and 0 stayed open. The rule reached a decision in 55 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 5 of 5 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 1 of 1, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 1 of 1, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 1 of 1, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 1 of 1).

## GRAPHQL-002

graphql 17 dropped the deprecated `graphql/subscription` compatibility subpath; the published package has no subscription module file, so this specifier fails to resolve at build or load time. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L244-L251))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 30 of 30 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 6 of 6, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 6 of 6, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 6 of 6, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 6 of 6, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 6 of 6).

## GRAPHQL-003

graphql 17 folded the schema-change utilities into `graphql/utilities/findSchemaChanges`; there is no `findBreakingChanges` module file left to import. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L1054-L1057))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 4 of 4, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 4 of 4, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 4 of 4, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 4 of 4).

## GRAPHQL-004

graphql 17 removed the `graphql/utilities/assertValidName` file together with `assertValidName()` and `isValidNameError()`; the file-level import no longer resolves. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L1058-L1061))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 4 of 4, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 4 of 4, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 4 of 4, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 4 of 4).

## GRAPHQL-005

graphql 17 folded `graphql/execution/subscribe` into `graphql/execution/execute`; the old file-level specifier no longer resolves. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L1048-L1050))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 4 of 4, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 4 of 4, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 4 of 4, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 4 of 4).

## GRAPHQL-006

graphql 17 removed `formatError()` and `printError()`; the error barrel now exports only GraphQLError, syntaxError and locatedError, so these file-level specifiers no longer resolve. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/index.ts#L8-L18))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 40 of 40 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 8 of 8, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 8 of 8, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 8 of 8, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 8 of 8, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 8 of 8).

## GRAPHQL-007

`formatError()` was removed in graphql 17 and is no longer exported by the package; calling it can only happen against a stale v16 import. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L861-L864))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 3 of 3, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 3 of 3, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 3 of 3, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 3 of 3).

## GRAPHQL-008

`printError()` was removed in graphql 17 and is no longer exported by the package. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L861-L864))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 3 of 3, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 3 of 3, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 3 of 3, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 3 of 3).

## GRAPHQL-009

`assertValidExecutionArguments()` was removed in graphql 17; execution argument checking now lives in `validateExecutionArgs()` and schema checking in `assertValidSchema()`. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L858-L859))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 3 of 3, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 3 of 3, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 3 of 3, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 3 of 3).

## GRAPHQL-010

`getOperationRootType()` was removed in graphql 17; the schema now resolves root types itself. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L860-L860))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 3 of 3, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 3 of 3, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 3 of 3, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 3 of 3).

## GRAPHQL-011

`assertValidName()` and `isValidNameError()` were removed in graphql 17; a named import does not load and a namespace call throws a TypeError. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L857-L857))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 40 of 40 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 8 of 8, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 8 of 8, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 8 of 8, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 8 of 8, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 8 of 8).

## GRAPHQL-012

`getVisitFn()` was removed in graphql 17 and replaced by `getEnterLeaveForKind()`, which is the only visitor lookup exported by the package. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/website/pages/upgrade-guides/v16-v17.mdx#L768-L775))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 3 of 3, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 3 of 3, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 3 of 3, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 3 of 3).

## GRAPHQL-013

createSourceEventStream() accepts only the ValidatedSubscriptionArgs returned by validateSubscriptionArgs(); an ExecutionArgs object ({ schema, document }) throws `Passing ExecutionArgs to createSourceEventStream() was removed in graphql-js@17.0.0`. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L645-L652))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 5 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 3 of 3, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 3 of 3, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 3 of 3, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 3 of 3).

## GRAPHQL-014

graphql 17 removed the positional GraphQLError constructor: the second parameter is destructured as a GraphQLErrorOptions object, so a positional nodes array is silently dropped (and an explicit null throws a destructuring TypeError). ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 436 checks passed and 271 stayed open. The rule reached a decision in 30 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-015

`GraphQLErrorOptions.originalError` is deprecated in graphql 17 in favour of the standard Error `cause` option; it is kept only as a migration bridge and is removed in v18. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56))

- **Verdict:** Confirmed in real code.
- **Real code:** 408 checks passed and 295 stayed open. The rule reached a decision in 30 repositories.
- **Findings:** 4 right.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-016

`maxTokens` is a deprecated alias of the `maxLexicalTokens` parser option (removed in v18); when both are set `maxLexicalTokens` wins, so the alias is dead weight. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107))

- **Verdict:** Confirmed in real code.
- **Applies from** release 17.1.0 on.
- **Real code:** 1,934 checks passed and 102 stayed open. The rule reached a decision in 23 repositories.
- **Findings:** 1 right.
- **Corrected:** with v2026.12.24, 3 findings were wrong. Now it is 0.
- **Known mistakes:** 6 of 6 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).
- **Not counted:** 4 tries, because the rule starts with release 17.1.0.

## GRAPHQL-017

The parser only honours `noLocation` when it is exactly `true` (`this._options.noLocation !== true`), so a truthy non-boolean value silently keeps AST locations. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,976 checks passed and 103 stayed open. The rule reached a decision in 29 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-018

`allowEmptySelectionSets` is deprecated. `true` is the default and has no effect; `false` still makes parse() reject an empty selection set in graphql 17. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,976 checks passed and 103 stayed open. The rule reached a decision in 29 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-019

`ValidationOptions.allowEmptySelectionSets` is deprecated in graphql 17. `true` is the default and has no effect; `false` still makes validate() report an empty selection set. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 68 checks passed and 1 stayed open. The rule reached a decision in 18 repositories.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-020

validate() maps the third argument as a rule array (`rules.map((rule) => rule(context))`); a single rule function or an object throws a TypeError, and an explicit null overrides the `specifiedRules` default. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 64 checks passed and 5 stayed open. The rule reached a decision in 17 repositories.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-021

execute(), executeSync() and subscribe() take one ExecutionArgs object. Without `schema`, execute() throws a TypeError when it reads schema.getDirective, and executeSync() and subscribe() throw `Expected undefined to be a GraphQL schema.`; without `document` all three throw a TypeError when they iterate `document.definitions`. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 387 stayed open. The rule reached no decision.
- **Known mistakes:** 70 of 70 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 14 of 14, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 14 of 14, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 14 of 14, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 14 of 14, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 14 of 14).

## GRAPHQL-022

ExecutionArgs has no `source` member: execute(), executeSync() and subscribe() read `document` only, so a source string is ignored while `document` stays undefined. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 370 checks passed and 17 stayed open. The rule reached a decision in 10 repositories.
- **Known mistakes:** 30 of 30 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 6 of 6, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 6 of 6, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 6 of 6, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 6 of 6, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 6 of 6).

## GRAPHQL-023

graphql() and graphqlSync() parse `source` (string or Source) and validate `schema` on every call; GraphQLArgs omits `document`, so passing only a document leaves the parser with an undefined source. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 502 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 4 of 4, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 4 of 4, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 4 of 4, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 4 of 4).

## GRAPHQL-024

`valueFromAST()` is deprecated in graphql 17 in favour of `coerceInputLiteral()` and is removed in v18. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L67-L76))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Findings:** 6 right.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-025

`astFromValue()` is deprecated in graphql 17 in favour of `valueToLiteral()` and is removed in v18. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L79-L89))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Findings:** 8 right.
- **Known mistakes:** 10 of 10 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 2 of 2, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 2 of 2, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 2 of 2, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 2 of 2).

## GRAPHQL-026

`findBreakingChanges()` and `findDangerousChanges()` are deprecated in graphql 17 and removed in v18; both are thin filters over `findSchemaChanges()`. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/findSchemaChanges.ts#L157-L159))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Findings:** 2 right.
- **Known mistakes:** 20 of 20 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 4 of 4, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 4 of 4, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 4 of 4, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 4 of 4).

## GRAPHQL-027

The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332))

- **Verdict:** Confirmed in real code.
- **Real code:** 27 checks passed and 6 stayed open. The rule reached a decision in 11 repositories.
- **Findings:** 50 right.
- **Known mistakes:** 30 of 30 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 6 of 6, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 6 of 6, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 6 of 6, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 6 of 6, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 6 of 6).

## GRAPHQL-028

graphql() always returns a Promise (`new Promise((resolve) => resolve(graphqlImpl(args)))`), so a call statement that discards the result can never surface parse, validation or resolver errors. ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 495 checks passed and 0 stayed open. The rule reached a decision in 13 repositories.
- **Known mistakes:** 5 of 5 caught ([cerinoligutom/GraphQL-Starter](https://github.com/cerinoligutom/GraphQL-Starter/tree/ea30488c2c0d5eff57907facb52cccecde37fbb4) with release 17.1.0: 1 of 1, [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) with release 17.1.0: 1 of 1, [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) with release 17.0.2: 1 of 1, [graphql/graphql-http](https://github.com/graphql/graphql-http/tree/efbb3c51ef99a1b01fe43e4d0aecfb978971d625) with release 17.0.2: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 17.1.0: 1 of 1).

Every finding with its verdict is listed in [graphql.csv](graphql.csv).

[All rules](../rules.md)
