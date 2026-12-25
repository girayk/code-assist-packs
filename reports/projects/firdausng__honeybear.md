# firdausng/honeybear

The scan reported no problems. 37 of the 107 checks stayed open.

| | |
|---|---|
| Project | [firdausng/honeybear](https://github.com/firdausng/honeybear) |
| Commit | [`eb487b6`](https://github.com/firdausng/honeybear/tree/eb487b6a194d80f43e19a5633bef00902f951aa2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 46 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 107 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 40 | The rule does not concern this place or the installed version |
| **Total** | **107** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [firdausng__honeybear.csv](firdausng__honeybear.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 37 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-009` | [src/lib/auth-data.svelte.ts:44](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/auth-data.svelte.ts#L44) | Unresolved argument of jose#createRemoteJWKSet |
| 2 | `VALIBOT-007` | [src/lib/schema.ts:4](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L4) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/lib/schema.ts:5](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/lib/schema.ts:6](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L6) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/lib/schema.ts:7](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L7) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/lib/schema.ts:8](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L8) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/lib/schema.ts:9](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L9) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/lib/schema.ts:10](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L10) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/lib/schema.ts:11](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L11) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/lib/schema.ts:12](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L12) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/lib/schema.ts:17](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L17) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/lib/schema.ts:18](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L18) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/lib/schema.ts:19](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L19) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/lib/schema.ts:20](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L20) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/lib/server/products/schema.ts:4](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L4) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/lib/server/products/schema.ts:5](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/lib/server/products/schema.ts:6](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L6) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/lib/server/products/schema.ts:7](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L7) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/lib/server/products/schema.ts:8](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L8) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/lib/server/products/schema.ts:9](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L9) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/lib/server/products/schema.ts:10](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L10) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/lib/server/products/schema.ts:11](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L11) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/lib/server/products/schema.ts:12](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L12) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-008` | [src/lib/schema.ts:4](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L4) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [src/lib/schema.ts:5](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L5) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [src/lib/schema.ts:6](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L6) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [src/lib/schema.ts:7](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L7) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [src/lib/schema.ts:8](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L8) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [src/lib/schema.ts:9](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L9) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [src/lib/schema.ts:11](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L11) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [src/lib/schema.ts:17](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L17) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [src/lib/schema.ts:18](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L18) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [src/lib/schema.ts:19](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L19) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [src/lib/schema.ts:20](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/schema.ts#L20) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [src/lib/server/products/schema.ts:7](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L7) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-015` | [src/lib/server/products/schema.ts:30](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/products/schema.ts#L30) | Cannot verify valibot#array ~run |
| 37 | `VALIBOT-017` | [src/lib/server/users/schema.ts:12](https://github.com/firdausng/honeybear/blob/eb487b6a194d80f43e19a5633bef00902f951aa2/src/lib/server/users/schema.ts#L12) | Cannot verify valibot#pick ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.1.0 | 0 | 26 | 36 | 0 |
| `drizzle-orm` | 0.40.1 | 0 | 0 | 0 | 25 |
| `@sveltejs/kit` | 2.39.1 | 0 | 0 | 0 | 12 |
| `jose` | 6.1.0 | 0 | 4 | 1 | 2 |
| `hono` | 4.9.7 | 0 | 0 | 0 | 1 |
| `svelte` | 5.38.10 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.13 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.5 | 0 | 0 | 0 | 0 |
| `zod` | 4.1.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **30** | **37** | **40** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 15 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 3 |
| [`HONO-018`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwk/jwk.ts#L70-L72) | 0 | 0 | 0 | 1 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 2 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 10 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 2 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 22 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 10 | 12 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 9 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 1 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 7 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.39.1 (rules cover 3.x), `drizzle-orm` 0.40.1 (rules cover 0.x), `hono` 4.9.7 (rules cover 5.x), `vite` 7.1.5 (rules cover 8.x).
- **No matching code.** The rules for `svelte`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/standard-validator`, `@hono/valibot-validator`, `@hono/zod-validator`, `@scalar/hono-api-reference`, `@sveltejs/adapter-cloudflare`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tsndr/cloudflare-worker-jwt`, `@types/node`, `@valibot/to-json-schema`, `@workos-inc/node`, `bits-ui`, `clsx`, `drizzle-kit`, `hono-openapi`, `phosphor-svelte`, `runed`, `svelte-check`, `sveltekit-superforms`, `tailwindcss-animate`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/firdausng/honeybear.git
cd honeybear
git checkout eb487b6a194d80f43e19a5633bef00902f951aa2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
