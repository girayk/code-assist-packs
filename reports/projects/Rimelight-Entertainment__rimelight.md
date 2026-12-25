# Rimelight-Entertainment/rimelight

The scan reported no problems. 5 of the 124 checks stayed open.

| | |
|---|---|
| Project | [Rimelight-Entertainment/rimelight](https://github.com/Rimelight-Entertainment/rimelight), "Rimelight Entertainment Monorepository" |
| Commit | [`f5480fc`](https://github.com/Rimelight-Entertainment/rimelight/tree/f5480fc805e2cf785f6ce119526ad048c061d8a0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,060 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 124 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 109 | The rule does not concern this place or the installed version |
| **Total** | **124** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Rimelight-Entertainment__rimelight.csv](Rimelight-Entertainment__rimelight.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `HONO-016` | [apps/rimelight.com/src/api/routes/auth.ts:255](https://github.com/Rimelight-Entertainment/rimelight/blob/f5480fc805e2cf785f6ce119526ad048c061d8a0/apps/rimelight.com/src/api/routes/auth.ts#L255) | Cannot verify hono/cookie#setCookie partitioned |
| 2 | `HONO-016` | [packages/security/src/middleware.ts:322](https://github.com/Rimelight-Entertainment/rimelight/blob/f5480fc805e2cf785f6ce119526ad048c061d8a0/packages/security/src/middleware.ts#L322) | A condition decides whether hono/cookie#setCookie runs |
| 3 | `HONO-016` | [packages/security/src/middleware.ts:342](https://github.com/Rimelight-Entertainment/rimelight/blob/f5480fc805e2cf785f6ce119526ad048c061d8a0/packages/security/src/middleware.ts#L342) | A condition decides whether hono/cookie#setCookie runs |
| 4 | `HONO-019` | [apps/rimelight.com/src/auth/jwt.ts:82](https://github.com/Rimelight-Entertainment/rimelight/blob/f5480fc805e2cf785f6ce119526ad048c061d8a0/apps/rimelight.com/src/auth/jwt.ts#L82) | Cannot verify hono/jwt#verifyWithJwks keys, jwks_uri |
| 5 | `HONO-019` | [apps/rimelight.com/src/auth/jwt.ts:94](https://github.com/Rimelight-Entertainment/rimelight/blob/f5480fc805e2cf785f6ce119526ad048c061d8a0/apps/rimelight.com/src/auth/jwt.ts#L94) | Cannot verify hono/jwt#verifyWithJwks keys, jwks_uri |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 109 |
| `hono` | 5.0.0-rc.1 | 0 | 10 | 5 | 0 |
| **Total** | | **0** | **10** | **5** | **109** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 42 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 18 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 30 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 0 | 0 | 11 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 0 | 1 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 4 | 0 | 0 |
| [`HONO-002`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L114-L116) | 0 | 1 | 0 | 0 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 4 | 0 | 0 |
| [`HONO-014`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L128-L130) | 0 | 1 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 3 | 0 |
| [`HONO-019`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L263-L265) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ark/aot`, `@cloudflare/vite-plugin`, `@iconify-json/logos`, `@iconify-json/lucide`, `@neondatabase/serverless`, `@rimelight/audit`, `@rimelight/drive`, `@rimelight/mail`, `@solidjs/router`, `@solidjs/vite-plugin`, `@solidjs/web`, `@unocss/vite`, `arktype`, `cf`, `drizzle-kit`, `filesystem-routing`, `happy-dom`, `loro-crdt`, `pkg-pr-new`, `postgres`, `solid-js`, `typescript`, `unocss`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Rimelight-Entertainment/rimelight.git
cd rimelight
git checkout f5480fc805e2cf785f6ce119526ad048c061d8a0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
