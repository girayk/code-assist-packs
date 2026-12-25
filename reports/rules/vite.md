# Rules for vite

This page shows the evidence for each of the 7 rules for `vite`. The rules were reviewed for release 8.4.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 6 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`VITE-001`](#vite-001) | Error | Catches known mistakes, decides in real code | 4 | 95 | 0 | 0 | 0 | 6 of 6 |
| [`VITE-002`](#vite-002) | Error | Catches known mistakes, decides in real code | 21 | 78 | 0 | 0 | 0 | 6 of 6 |
| [`VITE-003`](#vite-003) | Error | Catches known mistakes, decides in real code | 32 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`VITE-004`](#vite-004) | Error | Catches known mistakes, decides in real code | 81 | 8 | 0 | 0 | 0 | 6 of 6 |
| [`VITE-005`](#vite-005) | Warning | Catches known mistakes, decides in real code | 468 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`VITE-006`](#vite-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`VITE-007`](#vite-007) | Error | Catches known mistakes, decides in real code | 12 | 77 | 0 | 0 | 0 | 3 of 3 |

## VITE-001

Vite mergeConfig() rejects a callback as its base argument. ([source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 95 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 6 of 6 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 8.2.2: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 8.2.1: 2 of 2, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.4.5: 2 of 2).

## VITE-002

Vite mergeConfig() rejects a callback as its overrides argument. ([source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 78 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 8.2.2: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 8.2.1: 2 of 2, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.4.5: 2 of 2).

## VITE-003

resolveConfig() and resolveEnvPrefix() read their first argument and fail with a TypeError without it. ([source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 32 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 9 of 9 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 8.2.2: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 8.2.1: 3 of 3, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.4.5: 3 of 3).

## VITE-004

loadEnv() joins its second argument with the file names and throws a TypeError when it is missing. Pass a directory, or false to skip the files. ([source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 81 checks passed and 8 stayed open. The rule reached a decision in 61 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 8.2.2: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 8.2.1: 2 of 2, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.4.5: 2 of 2).

## VITE-005

The consumer Node.js engine declaration must overlap the range supported by Vite. ([source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 468 checks passed and 0 stayed open. The rule reached a decision in 253 repositories.
- **New projects:** 20 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 8.2.2: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 8.2.1: 1 of 1, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.4.5: 1 of 1).

## VITE-006

resolveEnvPrefix() throws when the resolved envPrefix list contains the empty string: 'envPrefix option contains value \'\', which could lead unexpected exposure of sensitive information.' ([source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L109-L127))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 8.2.2: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 8.2.1: 3 of 3, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.4.5: 3 of 3).

## VITE-007

loadEnv() throws when the mode is 'local', because it conflicts with the .local postfix used for environment files. ([source](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 12 checks passed and 77 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 3 of 3 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 8.2.2: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 8.2.1: 1 of 1, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.4.5: 1 of 1).

[All rules](../rules.md)
