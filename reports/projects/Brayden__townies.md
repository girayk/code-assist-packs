# Brayden/townies

The scan reported no problems. 9 of the 216 checks stayed open.

| | |
|---|---|
| Project | [Brayden/townies](https://github.com/Brayden/townies) |
| Commit | [`6338e1d`](https://github.com/Brayden/townies/tree/6338e1d0b9daa665319bf63954389d4625c20ec8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 254 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 216 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 200 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **216** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Brayden__townies.csv](Brayden__townies.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [db/auth.ts:14](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/db/auth.ts#L14) | Cannot verify better-auth/minimal#betterAuth secret |
| 2 | `PLAYWRIGHT-007` | [tests/activity-panels-browser.mjs:33](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/activity-panels-browser.mjs#L33) | Cannot verify playwright#chromium.launch devtools |
| 3 | `PLAYWRIGHT-007` | [tests/camera-browser.mjs:61](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/camera-browser.mjs#L61) | Cannot verify playwright#chromium.launch devtools |
| 4 | `PLAYWRIGHT-007` | [tests/chat-read-sync.mjs:108](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/chat-read-sync.mjs#L108) | Cannot verify playwright#chromium.launch devtools |
| 5 | `PLAYWRIGHT-007` | [tests/graphics-browser.mjs:47](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/graphics-browser.mjs#L47) | Cannot verify playwright#chromium.launch devtools |
| 6 | `PLAYWRIGHT-007` | [tests/hud-layout-browser.mjs:27](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/hud-layout-browser.mjs#L27) | Cannot verify playwright#chromium.launch devtools |
| 7 | `PLAYWRIGHT-007` | [tests/move-town-browser.mjs:31](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/move-town-browser.mjs#L31) | Cannot verify playwright#chromium.launch devtools |
| 8 | `PLAYWRIGHT-007` | [tests/passkeys-browser.mjs:23](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/passkeys-browser.mjs#L23) | Cannot verify playwright#chromium.launch devtools |
| 9 | `PLAYWRIGHT-007` | [tests/settings-menu-browser.mjs:50](https://github.com/Brayden/townies/blob/6338e1d0b9daa665319bf63954389d4625c20ec8/tests/settings-menu-browser.mjs#L50) | Cannot verify playwright#chromium.launch devtools |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 141 | 0 | 0 |
| `playwright` | 1.63.0 | 0 | 26 | 8 | 6 |
| `drizzle-orm` | 0.45.2 | 0 | 31 | 0 | 0 |
| `better-auth` | 1.7.4 | 0 | 1 | 1 | 1 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **200** | **9** | **7** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 31 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 6 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 0 | 8 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 8 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 17 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 43 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 78 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@better-auth/drizzle-adapter`, `@better-auth/passkey`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@shadcn/react`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitejs/plugin-rsc`, `class-variance-authority`, `clsx`, `cmdk`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `input-otp`, `lucide-react`, `obscenity`, `react-day-picker`, `react-resizable-panels`, `react-server-dom-webpack`, `recharts`, `shadcn`, `tailwind-merge`, `three`, `tw-animate-css`, `typescript`, `vinext`, `vite-plus`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Brayden/townies.git
cd townies
git checkout 6338e1d0b9daa665319bf63954389d4625c20ec8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
