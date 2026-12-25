# MuhammadZaeem500/pulmo-ai

The scan reported no problems. 20 of the 1,292 checks stayed open.

| | |
|---|---|
| Project | [MuhammadZaeem500/pulmo-ai](https://github.com/MuhammadZaeem500/pulmo-ai) |
| Commit | [`c3da3d1`](https://github.com/MuhammadZaeem500/pulmo-ai/tree/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 175 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,292 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 650 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 622 | The rule does not concern this place or the installed version |
| **Total** | **1,292** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MuhammadZaeem500__pulmo-ai.csv](MuhammadZaeem500__pulmo-ai.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/auth/verify/page.tsx:1](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/app/auth/verify/page.tsx#L1) | Unsupported view flow |
| 2 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-LINK-001` | [src/components/admin/AdminSidebar.tsx:112](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/admin/AdminSidebar.tsx#L112) | Cannot verify next/link#default href, as |
| 4 | `NEXT-LINK-001` | [src/components/common/DashboardCard.tsx:48](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/DashboardCard.tsx#L48) | Cannot verify next/link#default href, as |
| 5 | `NEXT-LINK-001` | [src/components/common/NotificationCenter.tsx:303](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/NotificationCenter.tsx#L303) | Cannot verify next/link#default href, as |
| 6 | `NEXT-LINK-001` | [src/components/common/PortalNotificationBell.tsx:248](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/PortalNotificationBell.tsx#L248) | Cannot verify next/link#default href, as |
| 7 | `NEXT-LINK-001` | [src/components/doctor/DoctorSidebar.tsx:148](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/doctor/DoctorSidebar.tsx#L148) | Cannot verify next/link#default href, as |
| 8 | `NEXT-LINK-001` | [src/components/doctor/DoctorSidebar.tsx:172](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/doctor/DoctorSidebar.tsx#L172) | Cannot verify next/link#default href, as |
| 9 | `NEXT-LINK-001` | [src/components/landing/Footer.tsx:107](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/landing/Footer.tsx#L107) | Cannot verify next/link#default href, as |
| 10 | `NEXT-RSC-001` | [src/app/auth/verify/page.tsx:1](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/app/auth/verify/page.tsx#L1) | Unsupported view flow |
| 11 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-SCRIPT-001` | [src/app/auth/verify/page.tsx:1](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/app/auth/verify/page.tsx#L1) | Unsupported view flow |
| 13 | `NEXT-SCRIPT-001` | [src/app/patient/chatbot/page.tsx:1](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/app/patient/chatbot/page.tsx#L1) | Unsupported view flow |
| 14 | `REACT-001` | [src/components/common/DashboardCard.tsx:29](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/DashboardCard.tsx#L29) | A condition decides whether react#default.createElement runs |
| 15 | `REACT-001` | [src/components/common/DashboardCard.tsx:42](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/DashboardCard.tsx#L42) | A condition decides whether react#default.createElement runs |
| 16 | `REACT-001` | [src/components/common/DoctorClinicCard.tsx:22](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/DoctorClinicCard.tsx#L22) | A condition decides whether react#default.createElement runs |
| 17 | `REACT-001` | [src/components/common/FeatureCard.tsx:39](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/FeatureCard.tsx#L39) | A condition decides whether react#createElement runs |
| 18 | `REACT-001` | [src/components/common/MetricCard.tsx:27](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/components/common/MetricCard.tsx#L27) | A condition decides whether react#default.createElement runs |
| 19 | `REACT-001` | [src/lib/markdown.ts:157](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/lib/markdown.ts#L157) | A condition decides whether react#default.createElement runs |
| 20 | `REACT-001` | [src/lib/markdown.ts:160](https://github.com/MuhammadZaeem500/pulmo-ai/blob/c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091/src/lib/markdown.ts#L160) | A condition decides whether react#default.createElement runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.12 | 0 | 286 | 13 | 621 |
| `react` | 19.2.4 | 0 | 255 | 7 | 0 |
| `axios` | 1.21.1 | 0 | 109 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `playwright` | 1.66.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **650** | **20** | **622** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 107 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 206 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 47 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 206 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 92 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 2 | 46 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 47 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 35 | 7 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 51 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 4 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 5 | 2 | 46 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 51 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 48 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 5 | 7 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 78 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 159 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns`, `playwright`, `react-dom`, `react-i18next`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material`, `@playwright/test`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `botid`, `date-fns-tz`, `eslint`, `eslint-config-next`, `firebase`, `lucide-react`, `next-i18next`, `next-themes`, `react-router-dom`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MuhammadZaeem500/pulmo-ai.git
cd pulmo-ai
git checkout c3da3d16fb81b63c8c2ad2d76e0b42257ccdc091
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
