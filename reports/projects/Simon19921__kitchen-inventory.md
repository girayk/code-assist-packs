# Simon19921/kitchen-inventory

The scan reported no problems. 26 of the 3,170 checks stayed open.

| | |
|---|---|
| Project | [Simon19921/kitchen-inventory](https://github.com/Simon19921/kitchen-inventory) |
| Commit | [`fe7867a`](https://github.com/Simon19921/kitchen-inventory/tree/fe7867af70184b17fd43a21950fadee2f720d62b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 416 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,170 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,128 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **3,170** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Simon19921__kitchen-inventory.csv](Simon19921__kitchen-inventory.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [apps/web/src/services/supabase.ts:282](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/apps/web/src/services/supabase.ts#L282) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-002` | [supabase/functions/\_shared/runtime.ts:42](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L42) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-002` | [supabase/functions/\_shared/runtime.ts:57](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L57) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-002` | [supabase/functions/\_shared/runtime.ts:103](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L103) | Unresolved argument of @supabase/supabase-js#createClient |
| 5 | `SUPABASE-002` | [supabase/functions/\_shared/runtime.ts:110](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L110) | Unresolved argument of @supabase/supabase-js#createClient |
| 6 | `SUPABASE-002` | [supabase/functions/send-expiry-push/runtime.ts:22](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/send-expiry-push/runtime.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 7 | `SUPABASE-002` | [supabase/functions/send-expiry-push/runtime.ts:26](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/send-expiry-push/runtime.ts#L26) | Unresolved argument of @supabase/supabase-js#createClient |
| 8 | `SUPABASE-002` | [supabase/tests/helpers.ts:24](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/helpers.ts#L24) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `SUPABASE-002` | [supabase/tests/helpers.ts:29](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/helpers.ts#L29) | Unresolved argument of @supabase/supabase-js#createClient |
| 10 | `SUPABASE-002` | [supabase/tests/seed.ts:7](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/seed.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 11 | `SUPABASE-003` | [apps/web/src/services/supabase.ts:282](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/apps/web/src/services/supabase.ts#L282) | Unresolved argument of @supabase/supabase-js#createClient |
| 12 | `SUPABASE-003` | [supabase/functions/\_shared/runtime.ts:42](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L42) | Unresolved argument of @supabase/supabase-js#createClient |
| 13 | `SUPABASE-003` | [supabase/functions/\_shared/runtime.ts:57](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L57) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-003` | [supabase/functions/\_shared/runtime.ts:103](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L103) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-003` | [supabase/functions/\_shared/runtime.ts:110](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/_shared/runtime.ts#L110) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-003` | [supabase/functions/send-expiry-push/runtime.ts:22](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/send-expiry-push/runtime.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-003` | [supabase/functions/send-expiry-push/runtime.ts:26](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/send-expiry-push/runtime.ts#L26) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-003` | [supabase/tests/helpers.ts:24](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/helpers.ts#L24) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-003` | [supabase/tests/helpers.ts:29](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/helpers.ts#L29) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-003` | [supabase/tests/seed.ts:7](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/seed.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-006` | [supabase/functions/send-expiry-push/runtime.ts:22](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/send-expiry-push/runtime.ts#L22) | Cannot verify @supabase/supabase-js#createClient schema |
| 22 | `SUPABASE-006` | [supabase/functions/send-expiry-push/runtime.ts:26](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/functions/send-expiry-push/runtime.ts#L26) | Cannot verify @supabase/supabase-js#createClient schema |
| 23 | `SUPABASE-006` | [supabase/tests/helpers.ts:24](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/helpers.ts#L24) | Cannot verify @supabase/supabase-js#createClient schema |
| 24 | `SUPABASE-006` | [supabase/tests/helpers.ts:29](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/supabase/tests/helpers.ts#L29) | Cannot verify @supabase/supabase-js#createClient schema |
| 25 | `VITE-004` | [apps/web/vite.config.ts:126](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/apps/web/vite.config.ts#L126) | Unresolved argument of vite#loadEnv |
| 26 | `VITE-007` | [apps/web/vite.config.ts:126](https://github.com/Simon19921/kitchen-inventory/blob/fe7867af70184b17fd43a21950fadee2f720d62b/apps/web/vite.config.ts#L126) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,910 | 0 | 15 |
| `react` | 19.3.1 | 0 | 440 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 293 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 174 | 0 | 0 |
| `i18next` | 27.2.16 | 0 | 152 | 0 | 0 |
| `react-i18next` | 18.0.4 | 0 | 141 | 0 | 0 |
| `@supabase/supabase-js` | 2.121.0 | 0 | 10 | 24 | 0 |
| `@vitejs/plugin-react` | 6.4.0 | 0 | 5 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 2 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,128** | **26** | **16** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 147 | 0 | 0 |
| [`I18NEXT-010`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L689-L722) | 0 | 2 | 0 | 0 |
| [`I18NEXT-011`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L338-L367) | 0 | 1 | 0 | 0 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 6 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 124 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 53 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 241 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 141 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 1 | 10 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 1 | 10 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 7 | 4 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 15 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 15 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 15 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 428 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,334 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 101 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 15 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 1 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 62 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 177 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 20 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 32 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 30 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 37 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 31 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 75 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vite-pwa/assets-generator`, `@vitest/coverage-v8`, `axe-core`, `eslint`, `eslint-plugin-react-hooks`, `globals`, `i18next-browser-languagedetector`, `jsdom`, `react-router-dom`, `supabase`, `typescript`, `typescript-eslint`, `vite-plugin-pwa`, `web-push`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Simon19921/kitchen-inventory.git
cd kitchen-inventory
git checkout fe7867af70184b17fd43a21950fadee2f720d62b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
