# Xenossolitarius/mariner

The scan reported no problems. 46 of the 6,616 checks stayed open.

| | |
|---|---|
| Project | [Xenossolitarius/mariner](https://github.com/Xenossolitarius/mariner), "Mariner microfrontend framework monorepo" |
| Commit | [`e451e38`](https://github.com/Xenossolitarius/mariner/tree/e451e38a8fa07c8ba8ef254add60f10ad7a087e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 977 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,616 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,219 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5,351 | The rule does not concern this place or the installed version |
| **Total** | **6,616** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Xenossolitarius__mariner.csv.gz](Xenossolitarius__mariner.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| **Total** | **46** | |

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-004` | [packages/mariner/e2e/express-entry.ts:96](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/e2e/express-entry.ts#L96) | Unresolved argument of express#default |
| 2 | `EXPRESS-004` | [packages/mariner/src/express/index.test.ts:128](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/express/index.test.ts#L128) | Unresolved argument of express#default |
| 3 | `EXPRESS-004` | [packages/mariner/src/express/index.test.ts:500](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/express/index.test.ts#L500) | Unresolved argument of express#default |
| 4 | `EXPRESS-022` | [packages/mariner/e2e/express-entry.ts:143](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/e2e/express-entry.ts#L143) | Unresolved argument of express#default |
| 5 | `REACT-001` | [packages/mariner/src/helm/react-router.test.ts:147](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react-router.test.ts#L147) | A condition decides whether react#createElement runs |
| 6 | `REACT-001` | [packages/mariner/src/helm/react.test.ts:40](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react.test.ts#L40) | A condition decides whether react#createElement runs |
| 7 | `REACT-001` | [packages/mariner/src/helm/react.test.ts:104](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react.test.ts#L104) | A condition decides whether react#createElement runs |
| 8 | `REACT-001` | [packages/mariner/src/helm/tanstack-router.test.ts:107](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router.test.ts#L107) | A condition decides whether react#createElement runs |
| 9 | `REACT-001` | [packages/mariner/src/next/elements.ts:89](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/next/elements.ts#L89) | A condition decides whether react#createElement runs |
| 10 | `REACT-001` | [packages/mariner/src/next/elements.ts:116](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/next/elements.ts#L116) | A condition decides whether react#createElement runs |
| 11 | `REACT-001` | [packages/mariner/src/next/elements.ts:117](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/next/elements.ts#L117) | A condition decides whether react#createElement runs |
| 12 | `REACT-005` | [packages/mariner/src/navigator/react-server.test.ts:150](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/navigator/react-server.test.ts#L150) | Unresolved argument of react#useContext |
| 13 | `REACT-013` | [packages/mariner/src/helm/react.ts:170](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react.ts#L170) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-013` | [packages/mariner/src/lighthouse/react.ts:93](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/lighthouse/react.ts#L93) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-014` | [packages/mariner/src/helm/react.ts:170](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react.ts#L170) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-014` | [packages/mariner/src/lighthouse/react.ts:93](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/lighthouse/react.ts#L93) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-DOM-001` | [packages/mariner/src/helm/react-router.ts:76](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react-router.ts#L76) | Unresolved argument of react-dom/client#createRoot |
| 18 | `REACT-ROUTER-008` | [packages/mariner/src/helm/react-router-form.fixture.ts:26](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react-router-form.fixture.ts#L26) | A condition decides whether react-router#redirect runs |
| 19 | `REACT-ROUTER-009` | [packages/mariner/src/helm/react-router-form.fixture.ts:26](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/react-router-form.fixture.ts#L26) | A condition decides whether react-router#data runs |
| 20 | `REACT-ROUTER-010` | [playground/orders/src/App.tsx:9](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/playground/orders/src/App.tsx#L9) | Cannot verify react-router#RouterProvider router |
| 21 | `SVELTE-006` | [packages/mariner/src/lighthouse/svelte.test.ts:171](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/lighthouse/svelte.test.ts#L171) | Cannot verify svelte#mount target, anchor, renderer |
| 22 | `SVELTE-008` | [packages/mariner/src/navigator/svelte.ts:111](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/navigator/svelte.ts#L111) | A condition decides whether svelte#unmount runs |
| 23 | `SVELTE-008` | [packages/mariner/src/navigator/svelte.ts:160](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/navigator/svelte.ts#L160) | A condition decides whether svelte#unmount runs |
| 24 | `SVELTE-008` | [packages/mariner/src/navigator/svelte.ts:212](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/navigator/svelte.ts#L212) | A condition decides whether svelte#unmount runs |
| 25 | `TQ-ROUTER-001` | [packages/mariner/src/helm/tanstack-router.test.ts:75](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router.test.ts#L75) | Unresolved argument of @tanstack/react-router#createRoute |
| 26 | `TQ-ROUTER-001` | [packages/mariner/src/helm/tanstack-router.test.ts:76](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router.test.ts#L76) | Unresolved argument of @tanstack/react-router#createRoute |
| 27 | `TQ-ROUTER-004` | [packages/mariner/src/helm/tanstack-router-server.ts:161](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router-server.ts#L161) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 28 | `TQ-ROUTER-004` | [packages/mariner/src/helm/tanstack-router.ts:289](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router.ts#L289) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 29 | `TQ-ROUTER-016` | [packages/mariner/src/helm/tanstack-router-server.ts:161](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router-server.ts#L161) | Cannot verify @tanstack/react-router#createRouter defaultPreload |
| 30 | `TQ-ROUTER-016` | [packages/mariner/src/helm/tanstack-router.ts:289](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router.ts#L289) | Cannot verify @tanstack/react-router#createRouter defaultPreload |
| 31 | `TQ-ROUTER-018` | [packages/mariner/src/helm/tanstack-router-server.ts:161](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router-server.ts#L161) | Cannot verify @tanstack/react-router#createRouter parseSearch, stringifySearch |
| 32 | `TQ-ROUTER-018` | [packages/mariner/src/helm/tanstack-router.ts:289](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/helm/tanstack-router.ts#L289) | Cannot verify @tanstack/react-router#createRouter parseSearch, stringifySearch |
| 33 | `VITE-001` | [packages/mariner/src/setup/defaults.ts:24](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/setup/defaults.ts#L24) | Unresolved argument of vite#mergeConfig |
| 34 | `VITE-002` | [packages/mariner/src/setup/defaults.ts:24](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/setup/defaults.ts#L24) | Unresolved argument of vite#mergeConfig |
| 35 | `VITE-007` | [packages/mariner/src/setup/utils.ts:48](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/setup/utils.ts#L48) | Unresolved argument of vite#loadEnv |
| 36 | `VUE-005` | [packages/mariner/src/lighthouse/vue.test.ts:214](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/lighthouse/vue.test.ts#L214) | Unresolved argument of vue#createApp |
| 37 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:78](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L78) | Unresolved argument of vue#createSSRApp |
| 38 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:116](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L116) | Unresolved argument of vue#createSSRApp |
| 39 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:132](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L132) | Unresolved argument of vue#createSSRApp |
| 40 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:146](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L146) | Unresolved argument of vue#createSSRApp |
| 41 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:163](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L163) | Unresolved argument of vue#createSSRApp |
| 42 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:194](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L194) | Unresolved argument of vue#createSSRApp |
| 43 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:211](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L211) | Unresolved argument of vue#createSSRApp |
| 44 | `VUE-005` | [packages/mariner/src/nuxt/runtime/component.test.ts:216](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/packages/mariner/src/nuxt/runtime/component.test.ts#L216) | Unresolved argument of vue#createSSRApp |
| 45 | `VUE-005` | [playground/app1/src/main.ts:5](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/playground/app1/src/main.ts#L5) | Unresolved argument of vue#createApp |
| 46 | `VUE-005` | [playground/app2/src/main.ts:6](https://github.com/Xenossolitarius/mariner/blob/e451e38a8fa07c8ba8ef254add60f10ad7a087e4/playground/app2/src/main.ts#L6) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.1 | 0 | 0 | 0 | 5,320 |
| `vitest` | 5.1.2 | 0 | 862 | 0 | 0 |
| `react` | 19.3.1 | 0 | 205 | 12 | 0 |
| `express` | 5.3.0 | 0 | 37 | 4 | 12 |
| `@tanstack/react-router` | 1.171.0 | 0 | 39 | 8 | 0 |
| `vue` | 3.5.47 | 0 | 25 | 11 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 25 | 0 | 5 |
| `react-router` | 8.5.3 | 0 | 16 | 3 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 13 |
| `svelte` | 5.60.2 | 0 | 2 | 4 | 1 |
| `react-dom` | 19.3.1 | 0 | 5 | 1 | 0 |
| `vite` | 8.4.1 | 0 | 2 | 3 | 0 |
| `nuxt` | 4.7.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 3.4.19, 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,219** | **46** | **5,351** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-004`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L294-L297) | 0 | 0 | 3 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 6 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 6 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 4 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 3 | 0 | 0 |
| [`EXPRESS-020`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L753-L755) | 0 | 6 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 18 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 2,660 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 2,660 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 153 | 7 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 4 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-007`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 4 | 1 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 5 | 1 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 0 | 0 | 1 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 1 | 3 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 7 | 2 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 245 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 489 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 117 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 12 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 1 | 11 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 7 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 4 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@bomb.sh/tab`, `@clack/prompts`, `@golar/vue`, `@jridgewell/sourcemap-codec`, `@lit-labs/ssr`, `@lit-labs/ssr-client`, `@noble/hashes`, `@playwright/test`, `@preact/preset-vite`, `@solidjs/vite-plugin`, `@solidjs/web`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/ws`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vue/content-mapper`, `@vue/devtools-api`, `ajv`, `alien-signals`, `autoprefixer`, `bun`, `commander`, `cookie-es`, `defu`, `deno`, `ejs`, `es-module-shims`, `glob`, `golar`, `jsdom`, `lit`, `lru-cache`, `nitro`, `nodemon`, `obuild`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `pinia`, `postcss`, `preact`, `preact-render-to-string`, `rolldown`, `rolldown-plugin-dts`, `selfsigned`, `semver`, `sirv-cli`, `solid-js`, `tsx`, `typescript`, `typescript-7.1`, `undici`, `unstorage`, `vite-plugin-css-injected-by-js`, `vitepress`, `vue-router`, `workerd`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Xenossolitarius/mariner.git
cd mariner
git checkout e451e38a8fa07c8ba8ef254add60f10ad7a087e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
