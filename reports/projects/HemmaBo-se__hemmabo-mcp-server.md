# HemmaBo-se/hemmabo-mcp-server

The scan reported no problems. 22 of the 38 checks stayed open.

| | |
|---|---|
| Project | [HemmaBo-se/hemmabo-mcp-server](https://github.com/HemmaBo-se/hemmabo-mcp-server), "Vacation rental software. A signed stay offer on the host's own domain. Use this when a vacation rental host wants booking software on the host's own domain, or when a stay offer must be verified agai" |
| Commit | [`896c499`](https://github.com/HemmaBo-se/hemmabo-mcp-server/tree/896c4991945c6075c3b2c0f0955f6384348ab45b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 215 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 38 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **38** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HemmaBo-se__hemmabo-mcp-server.csv](HemmaBo-se__hemmabo-mcp-server.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [api/acp.ts:54](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/acp.ts#L54) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-002` | [api/acp.ts:62](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/acp.ts#L62) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-002` | [api/mcp.ts:300](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/mcp.ts#L300) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-002` | [api/mcp.ts:313](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/mcp.ts#L313) | Unresolved argument of @supabase/supabase-js#createClient |
| 5 | `SUPABASE-002` | [api/mcp.ts:373](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/mcp.ts#L373) | Unresolved argument of @supabase/supabase-js#createClient |
| 6 | `SUPABASE-002` | [api/oauth-authorize.ts:45](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/oauth-authorize.ts#L45) | Unresolved argument of @supabase/supabase-js#createClient |
| 7 | `SUPABASE-002` | [api/oauth-register.ts:51](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/oauth-register.ts#L51) | Unresolved argument of @supabase/supabase-js#createClient |
| 8 | `SUPABASE-002` | [api/oauth.ts:46](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/oauth.ts#L46) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `SUPABASE-002` | [api/stripe-webhook.ts:46](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/stripe-webhook.ts#L46) | Unresolved argument of @supabase/supabase-js#createClient |
| 10 | `SUPABASE-002` | [src/auth.ts:37](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/src/auth.ts#L37) | Unresolved argument of @supabase/supabase-js#createClient |
| 11 | `SUPABASE-003` | [api/acp.ts:54](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/acp.ts#L54) | Unresolved argument of @supabase/supabase-js#createClient |
| 12 | `SUPABASE-003` | [api/acp.ts:62](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/acp.ts#L62) | Unresolved argument of @supabase/supabase-js#createClient |
| 13 | `SUPABASE-003` | [api/mcp.ts:300](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/mcp.ts#L300) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-003` | [api/mcp.ts:313](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/mcp.ts#L313) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-003` | [api/mcp.ts:373](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/mcp.ts#L373) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-003` | [api/oauth-authorize.ts:45](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/oauth-authorize.ts#L45) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-003` | [api/oauth-register.ts:51](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/oauth-register.ts#L51) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-003` | [api/oauth.ts:46](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/oauth.ts#L46) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-003` | [api/stripe-webhook.ts:46](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/api/stripe-webhook.ts#L46) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-003` | [src/auth.ts:37](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/src/auth.ts#L37) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `ZOD-029` | [lib/tool-definitions-base.ts:97](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/lib/tool-definitions-base.ts#L97) | A condition decides whether zod#z.enum runs |
| 22 | `ZOD-031` | [lib/tool-definitions-base.ts:120](https://github.com/HemmaBo-se/hemmabo-mcp-server/blob/896c4991945c6075c3b2c0f0955f6384348ab45b/lib/tool-definitions-base.ts#L120) | A condition decides whether zod#z.array runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@supabase/supabase-js` | 2.105.1 | 0 | 11 | 20 | 0 |
| `zod` | 4.6.7 | 0 | 5 | 2 | 0 |
| **Total** | | **0** | **16** | **22** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 10 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 10 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 10 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@types/node`, `@vacationrentalprotocol/vrp-verify`, `acorn`, `ajv`, `ajv-formats`, `parse5`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HemmaBo-se/hemmabo-mcp-server.git
cd hemmabo-mcp-server
git checkout 896c4991945c6075c3b2c0f0955f6384348ab45b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
