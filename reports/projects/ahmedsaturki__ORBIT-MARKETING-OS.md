# ahmedsaturki/ORBIT-MARKETING-OS

The scan reported no problems. 25 of the 296 checks stayed open.

| | |
|---|---|
| Project | [ahmedsaturki/ORBIT-MARKETING-OS](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS) |
| Commit | [`298c762`](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/tree/298c7627b7a7e29422dc02d6b5db2fae886f23d4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 255 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 296 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 123 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 148 | The rule does not concern this place or the installed version |
| **Total** | **296** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ahmedsaturki__ORBIT-MARKETING-OS.csv](ahmedsaturki__ORBIT-MARKETING-OS.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server.ts:558](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L558) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [server.ts:558](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L558) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [server.ts:298](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L298) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [server.ts:315](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L315) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [server.ts:325](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L325) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [server.ts:430](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L430) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [server.ts:562](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L562) | A condition decides whether express#default runs |
| 8 | `EXPRESS-014` | [server.ts:560](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L560) | A condition decides whether express#default runs |
| 9 | `EXPRESS-019` | [server.ts:558](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L558) | A condition decides whether express#default.static runs |
| 10 | `EXPRESS-021` | [server.ts:560](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L560) | A condition decides whether express#default runs |
| 11 | `EXPRESS-022` | [server.ts:559](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L559) | A condition decides whether express#default runs |
| 12 | `EXPRESS-022` | [server.ts:570](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/server.ts#L570) | A condition decides whether express#default runs |
| 13 | `NEXT-FETCH-001` | [packages/web/src/app/page.tsx:1](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [packages/web/src/app/pricing/page.tsx:1](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/pricing/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-HANDLER-001` | [packages/web/src/app/api/health.json/route.ts:9](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/health.json/route.ts#L9) | Unresolved result for GET |
| 16 | `NEXT-HANDLER-001` | [packages/web/src/app/api/health/route.ts:9](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/health/route.ts#L9) | Unresolved result for GET |
| 17 | `NEXT-HANDLER-001` | [packages/web/src/app/api/release.json/route.ts:9](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/release.json/route.ts#L9) | Unresolved result for GET |
| 18 | `NEXT-HANDLER-001` | [packages/web/src/app/api/release/route.ts:9](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/release/route.ts#L9) | Unresolved result for GET |
| 19 | `NEXT-ISR-001` | [packages/web/src/app/api/health.json/route.ts:8](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/health.json/route.ts#L8) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [packages/web/src/app/api/health/route.ts:8](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/health/route.ts#L8) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [packages/web/src/app/api/release.json/route.ts:8](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/release.json/route.ts#L8) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [packages/web/src/app/api/release/route.ts:8](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/api/release/route.ts#L8) | Unresolved invocation target |
| 23 | `NEXT-LINK-001` | [packages/web/src/components/site-chrome.tsx:29](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/components/site-chrome.tsx#L29) | Cannot verify next/link#default href, as |
| 24 | `NEXT-RSC-001` | [packages/web/src/app/page.tsx:1](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [packages/web/src/app/pricing/page.tsx:1](https://github.com/ahmedsaturki/ORBIT-MARKETING-OS/blob/298c7627b7a7e29422dc02d6b5db2fae886f23d4/packages/web/src/app/pricing/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.6 | 0 | 51 | 13 | 145 |
| `react` | 19.2.8 | 0 | 40 | 0 | 0 |
| `express` | 5.2.1 | 0 | 21 | 12 | 1 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `vitest` | 5.0.1 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **123** | **25** | **148** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 1 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 11 | 5 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 4 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 52 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 52 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 11 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 11 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 21 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@playwright/test`, `@react-native-async-storage/async-storage`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `dotenv`, `eslint`, `eslint-config-next`, `expo`, `expo-router`, `expo-secure-store`, `lucide-react`, `prettier`, `react-native`, `react-native-safe-area-context`, `react-native-web`, `rimraf`, `tsx`, `turbo`, `typescript`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ahmedsaturki/ORBIT-MARKETING-OS.git
cd ORBIT-MARKETING-OS
git checkout 298c7627b7a7e29422dc02d6b5db2fae886f23d4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
