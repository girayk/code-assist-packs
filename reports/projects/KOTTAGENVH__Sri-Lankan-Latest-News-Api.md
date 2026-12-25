# KOTTAGENVH/Sri-Lankan-Latest-News-Api

The scan reported no problems. 13 of the 36 checks stayed open.

| | |
|---|---|
| Project | [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api) |
| Commit | [`ac10526`](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 36 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 23 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **36** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KOTTAGENVH__Sri-Lankan-Latest-News-Api.csv](KOTTAGENVH__Sri-Lankan-Latest-News-Api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-GQL-005` | [server/src/app.module.ts:24](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/app.module.ts#L24) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 2 | `NEST-MONGOOSE-002` | [server/src/cron\_job/cron\_job.service.ts:27](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/cron_job/cron_job.service.ts#L27) | Unresolved token in InjectModel |
| 3 | `NEST-MONGOOSE-002` | [server/src/history/history.service.ts:44](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/history/history.service.ts#L44) | Unresolved token in InjectModel |
| 4 | `NEST-MONGOOSE-005` | [server/src/cron\_job/cron\_job.service.ts:27](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/cron_job/cron_job.service.ts#L27) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 5 | `NEST-MONGOOSE-005` | [server/src/history/history.service.ts:44](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/history/history.service.ts#L44) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 6 | `NEST-REFLECTOR-001` | [server/src/rate\_limit/rate.limit.guard.ts:104](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/rate_limit/rate.limit.guard.ts#L104) | Unresolved argument of @nestjs/core#Reflector |
| 7 | `NEST-REFLECTOR-001` | [server/src/rate\_limit/rate.limit.guard.ts:108](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/rate_limit/rate.limit.guard.ts#L108) | Unresolved argument of @nestjs/core#Reflector |
| 8 | `NEST-TEST-001` | [server/src/app.controller.spec.ts:14](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 9 | `NEST-TEST-001` | [server/src/app.controller.spec.ts:14](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 10 | `NEST-TEST-001` | [server/src/cron\_job/cron\_job.controller.spec.ts:14](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/cron_job/cron_job.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 11 | `NEST-TEST-001` | [server/src/cron\_job/cron\_job.controller.spec.ts:14](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/cron_job/cron_job.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 12 | `NEST-TEST-001` | [server/src/history/history.resolver.spec.ts:13](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/history/history.resolver.spec.ts#L13) | Unresolved lookup lifetime |
| 13 | `NEST-TEST-001` | [server/src/history/history.resolver.spec.ts:13](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/blob/ac105267496e5aa5fc68d198da4f21fc387168e4/server/src/history/history.resolver.spec.ts#L13) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/testing` | 12.7.3 | 0 | 12 | 6 | 0 |
| `@nestjs/mongoose` | 12.0.2 | 0 | 4 | 4 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 3 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 0 | 1 | 0 |
| `@apollo/server` | 6.0.1 | 0 | 0 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 0 | 0 | 0 |
| `mongoose` | 9.13.6 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **23** | **13** | **0** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 6 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@apollo/server`, `graphql`, `mongoose`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/sdk`, `cheerio`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `jest`, `prettier`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api.git
cd Sri-Lankan-Latest-News-Api
git checkout ac105267496e5aa5fc68d198da4f21fc387168e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
