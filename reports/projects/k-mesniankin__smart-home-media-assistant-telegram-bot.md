# k-mesniankin/smart-home-media-assistant-telegram-bot

The scan reported 38 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [k-mesniankin/smart-home-media-assistant-telegram-bot](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot) |
| Commit | [`56339e2`](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/tree/56339e200394a61e271a1ccfaf4e01cc43770c4f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 134 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 38 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 95 | The rule does not concern this place or the installed version |
| **Total** | **134** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [k-mesniankin__smart-home-media-assistant-telegram-bot.csv](k-mesniankin__smart-home-media-assistant-telegram-bot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `MIKRO-016`, 38 places

| | |
|---|---|
| Rule | `MIKRO-016` ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L65)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@mikro-orm/core` 7.0.11 |
| Review | Confirmed by a script: 26, Confirmed by reading the code: 12 |

**Problem.** MikroORM 7 has no decorators in @mikro-orm/core and the driver packages. The import fails, or the decorator is not a function.

**Fix.** Install @mikro-orm/decorators in the version of @mikro-orm/core and import the decorator from @mikro-orm/decorators/legacy, or from @mikro-orm/decorators/es for ES decorators.

<details>
<summary>All 38 places</summary>

- [src/domain/entities/ChatMessageState.ts:23](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L23)
- [src/domain/entities/ChatMessageState.ts:25](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L25)
- [src/domain/entities/ChatMessageState.ts:28](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L28)
- [src/domain/entities/ChatMessageState.ts:29](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L29)
- [src/domain/entities/ChatMessageState.ts:32](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L32)
- [src/domain/entities/ChatMessageState.ts:33](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L33)
- [src/domain/entities/ChatMessageState.ts:36](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L36)
- [src/domain/entities/ChatMessageState.ts:37](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L37)
- [src/domain/entities/ChatMessageState.ts:44](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L44)
- [src/domain/entities/ChatMessageState.ts:51](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L51)
- [src/domain/entities/ChatMessageState.ts:52](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L52)
- [src/domain/entities/ChatMessageState.ts:55](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L55)
- [src/domain/entities/ChatMessageState.ts:58](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatMessageState.ts#L58)
- [src/domain/entities/ChatSession.ts:3](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSession.ts#L3)
- [src/domain/entities/ChatSession.ts:5](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSession.ts#L5)
- [src/domain/entities/ChatSession.ts:8](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSession.ts#L8)
- [src/domain/entities/ChatSession.ts:11](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSession.ts#L11)
- [src/domain/entities/ChatSession.ts:14](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSession.ts#L14)
- [src/domain/entities/ChatSession.ts:17](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSession.ts#L17)
- [src/domain/entities/ChatSettings.ts:3](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSettings.ts#L3)
- [src/domain/entities/ChatSettings.ts:5](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSettings.ts#L5)
- [src/domain/entities/ChatSettings.ts:8](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSettings.ts#L8)
- [src/domain/entities/ChatSettings.ts:11](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSettings.ts#L11)
- [src/domain/entities/ChatSettings.ts:14](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/ChatSettings.ts#L14)
- [src/domain/entities/TorrentMeta.ts:3](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L3)
- [src/domain/entities/TorrentMeta.ts:5](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L5)
- [src/domain/entities/TorrentMeta.ts:8](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L8)
- [src/domain/entities/TorrentMeta.ts:11](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L11)
- [src/domain/entities/TorrentMeta.ts:14](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L14)
- [src/domain/entities/TorrentMeta.ts:15](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L15)
- [src/domain/entities/TorrentMeta.ts:18](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L18)
- [src/domain/entities/TorrentMeta.ts:21](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L21)
- [src/domain/entities/TorrentMeta.ts:24](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L24)
- [src/domain/entities/TorrentMeta.ts:27](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/TorrentMeta.ts#L27)
- [src/domain/entities/User.ts:3](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/User.ts#L3)
- [src/domain/entities/User.ts:5](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/User.ts#L5)
- [src/domain/entities/User.ts:8](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/User.ts#L8)
- [src/domain/entities/User.ts:11](https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot/blob/56339e200394a61e271a1ccfaf4e01cc43770c4f/src/domain/entities/User.ts#L11)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 1.6.1 | 0 | 0 | 0 | 44 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 44 |
| `@mikro-orm/core` | 7.0.11 | 38 | 1 | 0 | 0 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 7 |
| **Total** | | **38** | **1** | **0** | **95** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-016`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L65) | 38 | 0 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 10 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 24 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 5 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 2 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 2 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 3 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 4 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 29 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `pino` 9.14.0 (rules cover 10.x), `vitest` 1.6.1 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@grammyjs/fluent`, `@mikro-orm/better-sqlite`, `@mikro-orm/cli`, `@mikro-orm/migrations`, `@mikro-orm/reflection`, `@moebius/fluent`, `@semantic-release/git`, `@types/fluent-ffmpeg`, `@types/node`, `@types/parse-torrent`, `@types/tmp`, `@types/uuid`, `@vitest/coverage-v8`, `cheerio`, `dayjs`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-simple-import-sort`, `eslint-plugin-unicorn`, `file-type`, `fluent-ffmpeg`, `grammy`, `husky`, `lint-staged`, `parse-torrent`, `pino-pretty`, `prettier`, `reflect-metadata`, `semantic-release`, `tmp`, `tough-cookie`, `ts-node`, `typescript`, `typescript-eslint`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/k-mesniankin/smart-home-media-assistant-telegram-bot.git
cd smart-home-media-assistant-telegram-bot
git checkout 56339e200394a61e271a1ccfaf4e01cc43770c4f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
