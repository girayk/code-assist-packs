# EERamos/spendguard

The scan reported no problems. 57 of the 230 checks stayed open.

| | |
|---|---|
| Project | [EERamos/spendguard](https://github.com/EERamos/spendguard), "Capa de políticas de gasto para agentes de IA sobre el Agentic module de Reap" |
| Commit | [`e9b17ee`](https://github.com/EERamos/spendguard/tree/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 230 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 138 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 35 | The rule does not concern this place or the installed version |
| **Total** | **230** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EERamos__spendguard.csv](EERamos__spendguard.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 48 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-013` | [src/app.ts:382](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L382) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-013` | [src/app.ts:394](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L394) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-013` | [src/app.ts:426](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L426) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/app.ts:234](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L234) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [src/app.ts:242](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L242) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [src/app.ts:244](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L244) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [src/app.ts:253](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L253) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [src/app.ts:258](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L258) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [src/app.ts:268](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L268) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [src/app.ts:273](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L273) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [src/app.ts:278](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L278) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [src/app.ts:297](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L297) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [src/app.ts:303](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L303) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [src/app.ts:309](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L309) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [src/app.ts:315](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L315) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [src/app.ts:320](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L320) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-014` | [src/app.ts:341](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L341) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [src/app.ts:351](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L351) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-014` | [src/app.ts:360](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L360) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-014` | [src/app.ts:366](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L366) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-014` | [src/app.ts:382](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L382) | A condition decides whether fastify#default runs |
| 22 | `FASTIFY-014` | [src/app.ts:394](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L394) | A condition decides whether fastify#default runs |
| 23 | `FASTIFY-014` | [src/app.ts:426](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L426) | Cannot verify fastify#default handlerTimeout |
| 24 | `FASTIFY-015` | [src/app.ts:382](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L382) | A condition decides whether fastify#default runs |
| 25 | `FASTIFY-015` | [src/app.ts:394](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L394) | A condition decides whether fastify#default runs |
| 26 | `FASTIFY-015` | [src/app.ts:426](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L426) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [src/app.ts:234](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L234) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [src/app.ts:242](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L242) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-016` | [src/app.ts:244](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L244) | Cannot verify fastify#default bodyLimit |
| 30 | `FASTIFY-016` | [src/app.ts:253](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L253) | Cannot verify fastify#default bodyLimit |
| 31 | `FASTIFY-016` | [src/app.ts:258](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L258) | Cannot verify fastify#default bodyLimit |
| 32 | `FASTIFY-016` | [src/app.ts:268](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L268) | Cannot verify fastify#default bodyLimit |
| 33 | `FASTIFY-016` | [src/app.ts:273](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L273) | Cannot verify fastify#default bodyLimit |
| 34 | `FASTIFY-016` | [src/app.ts:278](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L278) | Cannot verify fastify#default bodyLimit |
| 35 | `FASTIFY-016` | [src/app.ts:297](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L297) | Cannot verify fastify#default bodyLimit |
| 36 | `FASTIFY-016` | [src/app.ts:303](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L303) | Cannot verify fastify#default bodyLimit |
| 37 | `FASTIFY-016` | [src/app.ts:309](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L309) | Cannot verify fastify#default bodyLimit |
| 38 | `FASTIFY-016` | [src/app.ts:315](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L315) | Cannot verify fastify#default bodyLimit |
| 39 | `FASTIFY-016` | [src/app.ts:320](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L320) | Cannot verify fastify#default bodyLimit |
| 40 | `FASTIFY-016` | [src/app.ts:341](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L341) | Cannot verify fastify#default bodyLimit |
| 41 | `FASTIFY-016` | [src/app.ts:351](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L351) | Cannot verify fastify#default bodyLimit |
| 42 | `FASTIFY-016` | [src/app.ts:360](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L360) | Cannot verify fastify#default bodyLimit |
| 43 | `FASTIFY-016` | [src/app.ts:366](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L366) | Cannot verify fastify#default bodyLimit |
| 44 | `FASTIFY-016` | [src/app.ts:382](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L382) | A condition decides whether fastify#default runs |
| 45 | `FASTIFY-016` | [src/app.ts:394](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L394) | A condition decides whether fastify#default runs |
| 46 | `FASTIFY-016` | [src/app.ts:426](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L426) | Cannot verify fastify#default bodyLimit |
| 47 | `FASTIFY-021` | [src/app.ts:234](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L234) | Cannot verify fastify#default schema.body |
| 48 | `FASTIFY-021` | [src/app.ts:242](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L242) | Cannot verify fastify#default schema.body |
| 49 | `FASTIFY-021` | [src/app.ts:253](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L253) | Cannot verify fastify#default schema.body |
| 50 | `FASTIFY-021` | [src/app.ts:258](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L258) | Cannot verify fastify#default schema.body |
| 51 | `FASTIFY-021` | [src/app.ts:268](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L268) | Cannot verify fastify#default schema.body |
| 52 | `FASTIFY-021` | [src/app.ts:273](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L273) | Cannot verify fastify#default schema.body |
| 53 | `FASTIFY-021` | [src/app.ts:351](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L351) | Cannot verify fastify#default schema.body |
| 54 | `FASTIFY-021` | [src/app.ts:360](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L360) | Cannot verify fastify#default schema.body |
| 55 | `FASTIFY-021` | [src/app.ts:366](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L366) | Cannot verify fastify#default schema.body |
| 56 | `FASTIFY-021` | [src/app.ts:382](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L382) | A condition decides whether fastify#default runs |
| 57 | `FASTIFY-021` | [src/app.ts:426](https://github.com/EERamos/spendguard/blob/e9b17eea1facaec98fc06fb2d6ba3dc5c921498c/src/app.ts#L426) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 129 | 0 | 0 |
| `fastify` | 5.12.5 | 0 | 7 | 57 | 35 |
| `vitest` | 5.0.3 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **138** | **57** | **35** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 3 | 17 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 20 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 3 | 17 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 20 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 11 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 22 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 89 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@types/node`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EERamos/spendguard.git
cd spendguard
git checkout e9b17eea1facaec98fc06fb2d6ba3dc5c921498c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
