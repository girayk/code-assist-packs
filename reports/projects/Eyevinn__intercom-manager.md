# Eyevinn/intercom-manager

The scan reported no problems. 23 of the 88 checks stayed open.

| | |
|---|---|
| Project | [Eyevinn/intercom-manager](https://github.com/Eyevinn/intercom-manager), "Intercom manager" |
| Commit | [`8877c44`](https://github.com/Eyevinn/intercom-manager/tree/8877c44e3a16baa94bb3b9e368e666cec0dd7a27) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 71 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 88 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 35 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **88** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Eyevinn__intercom-manager.csv](Eyevinn__intercom-manager.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-006` | [src/api.ts:136](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/api.ts#L136) | Unresolved argument of fastify#default |
| 2 | `FASTIFY-006` | [src/csrf.test.ts:20](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L20) | Unresolved argument of fastify#default |
| 3 | `FASTIFY-014` | [src/api.ts:214](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/api.ts#L214) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/api.ts:223](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/api.ts#L223) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [src/csrf.test.ts:21](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L21) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [src/csrf.test.ts:22](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L22) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [src/csrf.test.ts:23](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L23) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [src/csrf.test.ts:24](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L24) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [src/roles.test.ts:106](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L106) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [src/roles.test.ts:107](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L107) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [src/roles.test.ts:110](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L110) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-016` | [src/api.ts:214](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/api.ts#L214) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-016` | [src/api.ts:223](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/api.ts#L223) | Cannot verify fastify#default bodyLimit |
| 14 | `FASTIFY-016` | [src/csrf.test.ts:21](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L21) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [src/csrf.test.ts:22](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L22) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [src/csrf.test.ts:23](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L23) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [src/csrf.test.ts:24](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L24) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [src/roles.test.ts:106](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L106) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [src/roles.test.ts:107](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L107) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [src/roles.test.ts:110](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L110) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-021` | [src/csrf.test.ts:23](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/csrf.test.ts#L23) | Cannot verify fastify#default schema.body |
| 22 | `FASTIFY-021` | [src/roles.test.ts:106](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L106) | Cannot verify fastify#default schema.body |
| 23 | `FASTIFY-021` | [src/roles.test.ts:107](https://github.com/Eyevinn/intercom-manager/blob/8877c44e3a16baa94bb3b9e368e666cec0dd7a27/src/roles.test.ts#L107) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.8 | 0 | 35 | 23 | 24 |
| `@anthropic-ai/sdk` | 0.39.0 | 0 | 0 | 0 | 6 |
| **Total** | | **0** | **35** | **23** | **30** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 1 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 4 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 2 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 2 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 18 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 11 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 9 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 11 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 9 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 2 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 2 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 2 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.39.0 (rules cover 1.x).
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@fastify/cookie`, `@fastify/cors`, `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-typebox`, `@sinclair/typebox`, `@types/jest`, `@types/node`, `@types/sdp-transform`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `husky`, `jest`, `mongodb`, `nano`, `nodemon`, `prettier`, `sdp-transform`, `ts-jest`, `ts-node`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Eyevinn/intercom-manager.git
cd intercom-manager
git checkout 8877c44e3a16baa94bb3b9e368e666cec0dd7a27
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
