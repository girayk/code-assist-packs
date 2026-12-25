# arpi09/grocery-manager

The scan reported no problems. 9 of the 1,284 checks stayed open.

| | |
|---|---|
| Project | [arpi09/grocery-manager](https://github.com/arpi09/grocery-manager) |
| Commit | [`94ff4bd`](https://github.com/arpi09/grocery-manager/tree/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,213 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,284 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 257 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,018 | The rule does not concern this place or the installed version |
| **Total** | **1,284** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [arpi09__grocery-manager.csv](arpi09__grocery-manager.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [src/lib/infrastructure/repositories/expiring-share.repository.ts:423](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/infrastructure/repositories/expiring-share.repository.ts#L423) | A condition decides whether drizzle-orm#sql.join runs |
| 2 | `DRIZZLE-005` | [src/lib/infrastructure/repositories/expiring-share.repository.ts:430](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/infrastructure/repositories/expiring-share.repository.ts#L430) | A condition decides whether drizzle-orm#sql.join runs |
| 3 | `DRIZZLE-018` | [src/lib/test/integration-db.ts:180](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/test/integration-db.ts#L180) | A condition decides whether drizzle-orm/pglite#drizzle runs |
| 4 | `RESEND-004` | [src/lib/server/email.ts:155](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/server/email.ts#L155) | Unresolved argument of resend#Resend |
| 5 | `RESEND-004` | [src/lib/server/email.ts:630](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/server/email.ts#L630) | Unresolved argument of resend#Resend |
| 6 | `RESEND-004` | [src/lib/server/email.ts:677](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/server/email.ts#L677) | Unresolved argument of resend#Resend |
| 7 | `RESEND-004` | [src/lib/server/resend-inbound.ts:42](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/server/resend-inbound.ts#L42) | Unresolved argument of resend#Resend |
| 8 | `RESEND-004` | [src/lib/server/resend-inbound.ts:67](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/server/resend-inbound.ts#L67) | Unresolved argument of resend#Resend |
| 9 | `RESEND-006` | [src/lib/server/resend-inbound.ts:44](https://github.com/arpi09/grocery-manager/blob/94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4/src/lib/server/resend-inbound.ts#L44) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 2.70.3 | 0 | 0 | 0 | 563 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 448 |
| `zod` | 4.6.7 | 0 | 191 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 55 | 3 | 0 |
| `resend` | 6.38.0 | 0 | 7 | 6 | 0 |
| `stripe` | 22.6.2 | 0 | 0 | 0 | 6 |
| `jose` | 6.2.17 | 0 | 2 | 0 | 1 |
| `svelte` | 5.57.3 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **257** | **9** | **1,018** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 50 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 1 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 3 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 5 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 3 | 0 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 0 | 52 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 97 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 8 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 31 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 369 |
| [`SVELTEKIT-012`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2717-L2722) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 0 | 0 | 2 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 0 | 0 | 2 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 303 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 32 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 105 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 65 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 32 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 92 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.3 (rules cover 3.x), `stripe` 22.6.2 (rules cover 23.x), `vitest` 4.1.11 (rules cover 5.x).
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@capacitor/android`, `@capacitor/app`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/ios`, `@capacitor/push-notifications`, `@capacitor/status-bar`, `@electric-sql/pglite`, `@eslint/js`, `@fontsource/dm-sans`, `@google-cloud/cloud-sql-connector`, `@lucia-auth/adapter-drizzle`, `@lucide/svelte`, `@node-rs/argon2`, `@playwright/test`, `@resvg/resvg-js`, `@smui/card`, `@smui/common`, `@smui/data-table`, `@smui/list`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `@types/pdf-parse`, `@types/web-push`, `@vite-pwa/sveltekit`, `@vitejs/plugin-basic-ssl`, `@zxing/browser`, `arctic`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `happy-dom`, `husky`, `lint-staged`, `lucia`, `maplibre-gl`, `marked`, `nodemon`, `pdf-parse`, `postgres`, `prettier`, `prettier-plugin-svelte`, `sass`, `sharp`, `smui-theme`, `svelte-check`, `tsx`, `typescript`, `typescript-eslint`, `web-push`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/arpi09/grocery-manager.git
cd grocery-manager
git checkout 94ff4bd0b9fed100d8ca35e39e0f13327a44c6c4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
