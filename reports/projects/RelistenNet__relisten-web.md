# RelistenNet/relisten-web

The scan reported no problems. 20 of the 182 checks stayed open.

| | |
|---|---|
| Project | [RelistenNet/relisten-web](https://github.com/RelistenNet/relisten-web) |
| Commit | [`f75b61a`](https://github.com/RelistenNet/relisten-web/tree/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 224 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 182 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 162 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **182** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RelistenNet__relisten-web.csv](RelistenNet__relisten-web.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/(content)/blog/\[slug\]/opengraph-image.tsx:27](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/%5Bslug%5D/opengraph-image.tsx#L27) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/app/(content)/blog/\[slug\]/page.tsx:71](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/%5Bslug%5D/page.tsx#L71) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/app/(content)/blog/\[slug\]/page.tsx:72](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/%5Bslug%5D/page.tsx#L72) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/app/(content)/blog/page.tsx:51](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/page.tsx#L51) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [src/app/(content)/blog/page.tsx:52](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/page.tsx#L52) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/components/TodayDateNav.tsx:38](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/components/TodayDateNav.tsx#L38) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/components/TodayInHistoryRow.tsx:20](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/components/TodayInHistoryRow.tsx#L20) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-009` | [src/app/(content)/blog/\[slug\]/opengraph-image.tsx:27](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/%5Bslug%5D/opengraph-image.tsx#L27) | A condition decides whether date-fns#parseISO runs |
| 9 | `DATEFNS-009` | [src/app/(content)/blog/\[slug\]/page.tsx:71](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/%5Bslug%5D/page.tsx#L71) | Unresolved argument of date-fns#parseISO |
| 10 | `DATEFNS-009` | [src/app/(content)/blog/\[slug\]/page.tsx:72](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/%5Bslug%5D/page.tsx#L72) | Unresolved argument of date-fns#parseISO |
| 11 | `DATEFNS-009` | [src/app/(content)/blog/\[slug\]/page.tsx:133](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/%5Bslug%5D/page.tsx#L133) | Unresolved argument of date-fns#parseISO |
| 12 | `DATEFNS-009` | [src/app/(content)/blog/page.tsx:51](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/page.tsx#L51) | Unresolved argument of date-fns#parseISO |
| 13 | `DATEFNS-009` | [src/app/(content)/blog/page.tsx:52](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/app/%28content%29/blog/page.tsx#L52) | Unresolved argument of date-fns#parseISO |
| 14 | `DATEFNS-009` | [src/components/blog/BlogNavLink.tsx:15](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/components/blog/BlogNavLink.tsx#L15) | A condition decides whether date-fns#parseISO runs |
| 15 | `REACT-006` | [src/components/ArtistsColumnWithControls.tsx:160](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/components/ArtistsColumnWithControls.tsx#L160) | Unresolved argument of react#use |
| 16 | `REACT-006` | [src/components/ArtistsSelectionTab.tsx:151](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/components/ArtistsSelectionTab.tsx#L151) | Unresolved argument of react#use |
| 17 | `REACT-013` | [src/components/TimeAgo.tsx:21](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/components/TimeAgo.tsx#L21) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-014` | [src/components/TimeAgo.tsx:21](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/components/TimeAgo.tsx#L21) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-022` | [src/lib/usePolling.ts:30](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/lib/usePolling.ts#L30) | Unresolved argument of react#useEffectEvent |
| 20 | `RTK-001` | [src/redux/index.ts:11](https://github.com/RelistenNet/relisten-web/blob/f75b61ab321b8c7df06fbca1f0f2c2d586550d1e/src/redux/index.ts#L11) | Cannot verify @reduxjs/toolkit#configureStore reducer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 112 | 5 | 0 |
| `zod` | 4.6.7 | 0 | 32 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 5 | 14 | 0 |
| `vitest` | 5.1.0 | 0 | 7 | 0 | 0 |
| `@reduxjs/toolkit` | 2.14.0 | 0 | 4 | 1 | 0 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.6 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **162** | **20** | **0** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 3 | 7 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 7 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 0 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 2 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 21 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 18 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 42 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 1 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@content-collections/core`, `@content-collections/vite`, `@date-fns/tz`, `@fontsource-variable/geist`, `@mediabunny/mp3-encoder`, `@nozbe/microfuzz`, `@opentelemetry/api`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@radix-ui/react-popover`, `@rolldown/plugin-babel`, `@switz/lint-config`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@timber-js/app`, `@types/mdx`, `@types/node`, `@types/react`, `@types/ua-parser-js`, `@vitejs/plugin-rsc`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `css-anchor-kit`, `gapless`, `isomorphic-fetch`, `ky`, `lint-staged`, `lucide-react`, `mediabunny`, `node-device-detector`, `nuqs`, `oxfmt`, `oxlint`, `oxlint-tailwindcss`, `postcss`, `react-redux`, `redux`, `remark-gfm`, `satteri`, `server-only`, `shadcn`, `slugify`, `sonner`, `tailwind-merge`, `takumi-js`, `tw-animate-css`, `typescript`, `ua-parser-js`, `vite-plugin-satteri`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RelistenNet/relisten-web.git
cd relisten-web
git checkout f75b61ab321b8c7df06fbca1f0f2c2d586550d1e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
