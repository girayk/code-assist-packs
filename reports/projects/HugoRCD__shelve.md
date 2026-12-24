# HugoRCD/shelve

The scan reported 6 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [HugoRCD/shelve](https://github.com/HugoRCD/shelve) |
| Commit | [`022369b`](https://github.com/HugoRCD/shelve/tree/022369b54eaa8cbf178b62e47ac5f6a6ce42d767) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 304 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 195 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 95 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 88 | The rule does not concern this place or the installed version |
| **Total** | **195** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HugoRCD__shelve.csv](HugoRCD__shelve.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-019`, 6 places

| | |
|---|---|
| Rule | `DRIZZLE-019` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** update() and delete() without a .where() clause mutate every row in the table.

**Fix.** Chain .where(...) to scope the mutation, for example db.delete(users).where(eq(users.id, id)).

<details>
<summary>All 6 places</summary>

- [apps/shelve/test/unit/audit-retention.test.ts:47](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/unit/audit-retention.test.ts#L47)
- [apps/shelve/test/unit/members.test.ts:41](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/unit/members.test.ts#L41)
- [apps/shelve/test/unit/members.test.ts:42](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/unit/members.test.ts#L42)
- [apps/shelve/test/unit/otp-rate-limit.test.ts:27](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/unit/otp-rate-limit.test.ts#L27)
- [apps/shelve/test/unit/rate-limit.test.ts:29](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/unit/rate-limit.test.ts#L29)
- [apps/shelve/test/unit/user.test.ts:27](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/unit/user.test.ts#L27)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [apps/shelve/server/utils/better-auth.ts:75](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/server/utils/better-auth.ts#L75) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-008` | [apps/shelve/test/e2e/server/test-migrations.ts:29](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/e2e/server/test-migrations.ts#L29) | Unresolved argument of drizzle-orm#sql.raw |
| 3 | `DRIZZLE-018` | [apps/shelve/test/unit/members.test.ts:49](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/test/unit/members.test.ts#L49) | Unresolved argument of drizzle-orm/pglite#drizzle |
| 4 | `JWT-002` | [apps/shelve/server/services/github.ts:123](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/server/services/github.ts#L123) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `RESEND-004` | [apps/shelve/server/services/resend.ts:15](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/server/services/resend.ts#L15) | Unresolved argument of resend#Resend |
| 6 | `RESEND-006` | [apps/shelve/server/utils/resend-webhook.ts:17](https://github.com/HugoRCD/shelve/blob/022369b54eaa8cbf178b62e47ac5f6a6ce42d767/apps/shelve/server/utils/resend-webhook.ts#L17) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 6 | 86 | 2 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 87 |
| `jsonwebtoken` | 9.0.3 | 0 | 7 | 1 | 0 |
| `better-auth` | 1.7.29 | 0 | 1 | 1 | 1 |
| `resend` | 6.42.0 | 0 | 1 | 2 | 0 |
| `nuxt` | 4.7.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.47 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **95** | **6** | **88** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 19 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 36 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 16 | 1 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 6 | 1 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 1 | 1 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 22 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 54 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 6 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `nuxt`, `tailwindcss`, `vue`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 71 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/ni`, `@better-auth/api-key`, `@changesets/changelog-github`, `@changesets/cli`, `@clack/prompts`, `@electric-sql/pglite`, `@hrcd/eslint-config`, `@iconify-json/heroicons`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@napi-rs/keyring`, `@number-flow/vue`, `@nuxt/content`, `@nuxt/devtools`, `@nuxt/image`, `@nuxt/scripts`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxthub/core`, `@nuxtjs/mdc`, `@nuxtjs/seo`, `@resvg/resvg-js`, `@types/jsonwebtoken`, `@types/libsodium-wrappers`, `@types/node`, `@types/npm-registry-fetch`, `@types/semver`, `@upstash/redis`, `@vercel/analytics`, `@vercel/speed-insights`, `@vue-email/components`, `@vue-email/render`, `@vueuse/core`, `@vueuse/nuxt`, `automd`, `better-sqlite3`, `blakejs`, `botid`, `c12`, `citty`, `consola`, `defu`, `docus`, `dotenv`, `drizzle-kit`, `eslint`, `iron-webcrypto`, `libsodium-wrappers`, `motion-plus-vue`, `motion-v`, `npm-registry-fetch`, `nuxt-build-cache`, `nuxt-llms`, `nypm`, `ofetch`, `pkg-types`, `postgres`, `rc9`, `satori`, `semver`, `shaders`, `std-env`, `tinyexec`, `tinyglobby`, `tree-kill`, `turbo`, `tweetnacl`, `typescript`, `unbuild`, `vue-router`, `vue-sonner`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HugoRCD/shelve.git
cd shelve
git checkout 022369b54eaa8cbf178b62e47ac5f6a6ce42d767
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
