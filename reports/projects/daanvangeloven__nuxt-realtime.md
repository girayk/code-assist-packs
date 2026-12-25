# daanvangeloven/nuxt-realtime

The scan reported no problems. 39 of the 218 checks stayed open.

| | |
|---|---|
| Project | [daanvangeloven/nuxt-realtime](https://github.com/daanvangeloven/nuxt-realtime), "WebSockets for Nuxt: realtime shared state, events, presence and locks over Socket.IO" |
| Commit | [`43c69cd`](https://github.com/daanvangeloven/nuxt-realtime/tree/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 73 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 218 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 176 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **218** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [daanvangeloven__nuxt-realtime.csv](daanvangeloven__nuxt-realtime.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/drivers/redis.ts:68](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/drivers/redis.ts#L68) | A condition decides whether ioredis#Redis runs |
| 2 | `IOREDIS-010` | [src/drivers/redis.ts:68](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/drivers/redis.ts#L68) | A condition decides whether ioredis#Redis runs |
| 3 | `IOREDIS-011` | [src/drivers/redis.ts:68](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/drivers/redis.ts#L68) | A condition decides whether ioredis#Redis runs |
| 4 | `IOREDIS-016` | [src/drivers/redis.ts:68](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/drivers/redis.ts#L68) | A condition decides whether ioredis#Redis runs |
| 5 | `IOREDIS-017` | [src/drivers/redis.ts:68](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/drivers/redis.ts#L68) | A condition decides whether ioredis#Redis runs |
| 6 | `IOREDIS-019` | [src/drivers/redis.ts:68](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/drivers/redis.ts#L68) | A condition decides whether ioredis#Redis runs |
| 7 | `SOCKETIO-001` | [src/runtime/composables/useRealtimeEvents.test.ts:56](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeEvents.test.ts#L56) | Unresolved argument of socket.io#Server |
| 8 | `SOCKETIO-001` | [src/runtime/composables/useRealtimeLockRoom.test.ts:68](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeLockRoom.test.ts#L68) | Unresolved argument of socket.io#Server |
| 9 | `SOCKETIO-001` | [src/runtime/composables/useRealtimeLockRoom.test.ts:81](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeLockRoom.test.ts#L81) | Unresolved argument of socket.io#Server |
| 10 | `SOCKETIO-001` | [src/runtime/composables/useRealtimeLockRoom.test.ts:91](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeLockRoom.test.ts#L91) | Unresolved argument of socket.io#Server |
| 11 | `SOCKETIO-001` | [src/runtime/server/plugins/cross-server-event-sync.test.ts:58](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/cross-server-event-sync.test.ts#L58) | A condition decides whether socket.io#Server runs |
| 12 | `SOCKETIO-001` | [src/runtime/server/plugins/cross-server-event-sync.test.ts:81](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/cross-server-event-sync.test.ts#L81) | A condition decides whether socket.io#Server runs |
| 13 | `SOCKETIO-001` | [src/runtime/server/plugins/cross-server-sync.test.ts:84](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/cross-server-sync.test.ts#L84) | A condition decides whether socket.io#Server runs |
| 14 | `SOCKETIO-001` | [src/runtime/server/plugins/socketio.ts:148](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.ts#L148) | Unresolved argument of socket.io#Server |
| 15 | `SOCKETIO-001` | [src/runtime/server/plugins/socketio.ts:182](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.ts#L182) | Unresolved argument of socket.io#Server |
| 16 | `SOCKETIO-001` | [src/runtime/server/plugins/socketio.ts:920](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.ts#L920) | Unresolved argument of socket.io#Server |
| 17 | `SOCKETIO-002` | [src/runtime/composables/useRealtimeLock.test.ts:60](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeLock.test.ts#L60) | A condition decides whether socket.io#Server runs |
| 18 | `SOCKETIO-002` | [src/runtime/composables/useRealtimeLock.test.ts:73](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeLock.test.ts#L73) | A condition decides whether socket.io#Server runs |
| 19 | `SOCKETIO-002` | [src/runtime/composables/useRealtimePresence.test.ts:37](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimePresence.test.ts#L37) | A condition decides whether socket.io#Server runs |
| 20 | `SOCKETIO-002` | [src/runtime/server/plugins/cross-server-event-sync.test.ts:84](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/cross-server-event-sync.test.ts#L84) | A condition decides whether socket.io#Server runs |
| 21 | `SOCKETIO-002` | [src/runtime/server/plugins/socketio.test.ts:474](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.test.ts#L474) | A condition decides whether socket.io#Server runs |
| 22 | `SOCKETIO-002` | [src/runtime/server/plugins/socketio.test.ts:490](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.test.ts#L490) | A condition decides whether socket.io#Server runs |
| 23 | `SOCKETIO-002` | [src/runtime/server/plugins/socketio.ts:312](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.ts#L312) | A condition decides whether socket.io#Server runs |
| 24 | `SOCKETIO-004` | [src/runtime/composables/useRealtimeEvents.test.ts:33](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeEvents.test.ts#L33) | Unresolved argument of socket.io#Server |
| 25 | `SOCKETIO-004` | [src/runtime/composables/useRealtimeLock.test.ts:46](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeLock.test.ts#L46) | Unresolved argument of socket.io#Server |
| 26 | `SOCKETIO-004` | [src/runtime/composables/useRealtimeLockRoom.test.ts:19](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeLockRoom.test.ts#L19) | Unresolved argument of socket.io#Server |
| 27 | `SOCKETIO-004` | [src/runtime/composables/useRealtimePresence.test.ts:20](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimePresence.test.ts#L20) | Unresolved argument of socket.io#Server |
| 28 | `SOCKETIO-004` | [src/runtime/composables/useRealtimeRoom.test.ts:28](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeRoom.test.ts#L28) | Unresolved argument of socket.io#Server |
| 29 | `SOCKETIO-004` | [src/runtime/composables/useRealtimeState.test.ts:36](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeState.test.ts#L36) | Unresolved argument of socket.io#Server |
| 30 | `SOCKETIO-004` | [src/runtime/composables/useRealtimeState.test.ts:203](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeState.test.ts#L203) | Unresolved argument of socket.io#Server |
| 31 | `SOCKETIO-004` | [src/runtime/composables/useRealtimeState.test.ts:307](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/composables/useRealtimeState.test.ts#L307) | Unresolved argument of socket.io#Server |
| 32 | `SOCKETIO-004` | [src/runtime/plugin.client.test.ts:48](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/plugin.client.test.ts#L48) | Unresolved argument of socket.io#Server |
| 33 | `SOCKETIO-004` | [src/runtime/server/plugins/cross-instance-broadcast.test.ts:57](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/cross-instance-broadcast.test.ts#L57) | Unresolved argument of socket.io#Server |
| 34 | `SOCKETIO-004` | [src/runtime/server/plugins/cross-server-event-sync.test.ts:48](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/cross-server-event-sync.test.ts#L48) | Unresolved argument of socket.io#Server |
| 35 | `SOCKETIO-004` | [src/runtime/server/plugins/cross-server-sync.test.ts:74](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/cross-server-sync.test.ts#L74) | Unresolved argument of socket.io#Server |
| 36 | `SOCKETIO-004` | [src/runtime/server/plugins/socketio.test.ts:387](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.test.ts#L387) | Unresolved argument of socket.io#Server |
| 37 | `SOCKETIO-004` | [src/runtime/server/plugins/socketio.test.ts:427](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.test.ts#L427) | Unresolved argument of socket.io#Server |
| 38 | `SOCKETIO-009` | [src/runtime/plugin.client.test.ts:49](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/plugin.client.test.ts#L49) | Unresolved argument of socket.io#Server |
| 39 | `SOCKETIO-009` | [src/runtime/server/plugins/socketio.ts:216](https://github.com/daanvangeloven/nuxt-realtime/blob/43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53/src/runtime/server/plugins/socketio.ts#L216) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 160 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 11 | 33 | 0 |
| `ioredis` | 6.1.1 | 0 | 4 | 6 | 3 |
| `nuxt` | 4.7.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **176** | **39** | **3** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 1 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 1 | 10 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 5 | 7 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 2 | 14 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 2 | 2 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 69 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 87 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@barzhsieh/nuxt-content-mermaid`, `@commitlint/cli`, `@commitlint/config-conventional`, `@iconify-json/carbon`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@iconify-json/vscode-icons`, `@nuxt/content`, `@nuxt/devtools`, `@nuxt/devtools-kit`, `@nuxt/devtools-ui-kit`, `@nuxt/eslint`, `@nuxt/eslint-config`, `@nuxt/fonts`, `@nuxt/image`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxtjs/mdc`, `@nuxtjs/sitemap`, `@takumi-rs/core`, `@types/node`, `@vueuse/core`, `better-sqlite3`, `changelogen`, `eslint`, `husky`, `lint-staged`, `nuxt-llms`, `nuxt-og-image`, `ofetch`, `playwright-core`, `satori`, `sirv`, `socket.io-client`, `typescript`, `unstorage`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/daanvangeloven/nuxt-realtime.git
cd nuxt-realtime
git checkout 43c69cd58fd4fcb3fc5bff8fc60851f4eb7dcf53
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
