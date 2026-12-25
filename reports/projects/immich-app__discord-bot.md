# immich-app/discord-bot

The scan reported no problems. 9 of the 707 checks stayed open.

| | |
|---|---|
| Project | [immich-app/discord-bot](https://github.com/immich-app/discord-bot) |
| Commit | [`d0ff204`](https://github.com/immich-app/discord-bot/tree/d0ff204f4d7f8727b843021f8bee3b9ed302ea58) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 169 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 707 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 411 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 287 | The rule does not concern this place or the installed version |
| **Total** | **707** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [immich-app__discord-bot.csv](immich-app__discord-bot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `KYSELY-006` | [src/repositories/database.repository.ts:630](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/repositories/database.repository.ts#L630) | Unresolved argument of kysely#Kysely.transaction |
| 2 | `NEST-DI-006` | [src/repositories/rss.repository.ts:123](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/repositories/rss.repository.ts#L123) | Unsupported or implicit key |
| 3 | `NEST-DI-009` | [src/repositories/rss.repository.ts:123](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/repositories/rss.repository.ts#L123) | Unsupported or implicit key |
| 4 | `NEST-MOD-001` | [src/app.module.ts:33](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/app.module.ts#L33) | Unresolved import marker |
| 5 | `NEST-MOD-002` | [src/app.module.ts:33](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/app.module.ts#L33) | Unresolved import marker |
| 6 | `NEST-MOD-003` | [src/app.module.ts:33](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/app.module.ts#L33) | Unresolved import marker |
| 7 | `NEST-MOD-004` | [src/app.module.ts:33](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/app.module.ts#L33) | Unresolved collection entry |
| 8 | `NEST-MOD-005` | [src/app.module.ts:33](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/app.module.ts#L33) | Unresolved collection entry |
| 9 | `OPENAPI-FETCH-005` | [src/repositories/zulip.client.ts:262](https://github.com/immich-app/discord-bot/blob/d0ff204f4d7f8727b843021f8bee3b9ed302ea58/src/repositories/zulip.client.ts#L262) | Cannot verify openapi-fetch#default fetch |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `kysely` | 0.29.9 | 0 | 2 | 1 | 287 |
| `@nestjs/core` | 12.6.3 | 0 | 215 | 7 | 0 |
| `vitest` | 5.1.2 | 0 | 157 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 30 | 1 | 0 |
| `express` | 5.3.0 | 0 | 4 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **411** | **9** | **287** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 0 | 0 | 287 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 83 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 83 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 32 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 12 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 26 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 156 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cli`, `@nestjs/schedule`, `@nestjs/testing` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@discordx/importer`, `@eslint/js`, `@immich/sql-tools`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@octokit/graphql`, `@octokit/webhooks`, `@polar-sh/sdk`, `@swc/core`, `@types/cors`, `@types/express`, `@types/lodash`, `@types/luxon`, `@types/node`, `@types/pg`, `@types/pg-cursor`, `@types/semver`, `@typescript-eslint/parser`, `@typescript/native`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `cron`, `discord.js`, `discordx`, `dotenv`, `eslint`, `lodash`, `luxon`, `octokit`, `openapi-typescript`, `pg-cursor`, `prettier`, `prettier-plugin-organize-imports`, `rss-parser`, `semver`, `sharp`, `typescript`, `typescript-eslint`, `undici`, `unplugin-swc`, `vite-tsconfig-paths`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/immich-app/discord-bot.git
cd discord-bot
git checkout d0ff204f4d7f8727b843021f8bee3b9ed302ea58
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
