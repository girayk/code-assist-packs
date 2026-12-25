# git-bug/git-bug

The scan reported no problems. 43 of the 549 checks stayed open.

| | |
|---|---|
| Project | [git-bug/git-bug](https://github.com/git-bug/git-bug) |
| Commit | [`8901056`](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 159 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 549 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 440 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 66 | The rule does not concern this place or the installed version |
| **Total** | **549** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [git-bug__git-bug.csv](git-bug__git-bug.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [webui/src/routes/$repo/commit/$hash.tsx:85](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/commit/%24hash.tsx#L85) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-015` | [webui/src/components/bugs/timeline.tsx:397](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/bugs/timeline.tsx#L397) | Unresolved argument of date-fns#formatDistanceToNow |
| 3 | `DATEFNS-015` | [webui/src/components/bugs/timeline.tsx:498](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/bugs/timeline.tsx#L498) | Unresolved argument of date-fns#formatDistanceToNow |
| 4 | `DATEFNS-015` | [webui/src/components/bugs/timeline.tsx:544](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/bugs/timeline.tsx#L544) | Unresolved argument of date-fns#formatDistanceToNow |
| 5 | `DATEFNS-015` | [webui/src/components/bugs/timeline.tsx:565](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/bugs/timeline.tsx#L565) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `DATEFNS-015` | [webui/src/components/code/commit-list.tsx:156](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/code/commit-list.tsx#L156) | Unresolved argument of date-fns#formatDistanceToNow |
| 7 | `DATEFNS-015` | [webui/src/components/code/file-tree.tsx:116](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/code/file-tree.tsx#L116) | A condition decides whether date-fns#formatDistanceToNow runs |
| 8 | `DATEFNS-015` | [webui/src/routes/$repo/\_issues/issues/$id.tsx:117](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/%24id.tsx#L117) | Unresolved argument of date-fns#formatDistanceToNow |
| 9 | `DATEFNS-015` | [webui/src/routes/$repo/\_issues/issues/index.tsx:346](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L346) | Unresolved argument of date-fns#formatDistanceToNow |
| 10 | `DATEFNS-015` | [webui/src/routes/$repo/\_issues/user/$id.tsx:232](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L232) | Unresolved argument of date-fns#formatDistanceToNow |
| 11 | `TQ-ROUTER-004` | [webui/.storybook/decorators.tsx:25](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/.storybook/decorators.tsx#L25) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 12 | `TQ-ROUTER-004` | [webui/.storybook/decorators.tsx:36](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/.storybook/decorators.tsx#L36) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 13 | `TQ-ROUTER-004` | [webui/src/App.tsx:7](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/App.tsx#L7) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 14 | `TQ-ROUTER-005` | [webui/.storybook/decorators.tsx:43](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/.storybook/decorators.tsx#L43) | Cannot verify @tanstack/react-router#RouterProvider router |
| 15 | `TQ-ROUTER-005` | [webui/.storybook/decorators.tsx:48](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/.storybook/decorators.tsx#L48) | Cannot verify @tanstack/react-router#RouterProvider router |
| 16 | `TQ-ROUTER-005` | [webui/src/App.tsx:24](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/App.tsx#L24) | Cannot verify @tanstack/react-router#RouterProvider router |
| 17 | `TQ-ROUTER-007` | [webui/src/components/shared/label-badge.tsx:52](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/shared/label-badge.tsx#L52) | Unresolved argument of @tanstack/react-router#createLink |
| 18 | `TQ-ROUTER-007` | [webui/src/components/shared/pagination.tsx:61](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/shared/pagination.tsx#L61) | Unresolved argument of @tanstack/react-router#createLink |
| 19 | `TQ-ROUTER-007` | [webui/src/components/shared/pagination.tsx:92](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/shared/pagination.tsx#L92) | Unresolved argument of @tanstack/react-router#createLink |
| 20 | `TQ-ROUTER-007` | [webui/src/components/shared/status-tabs.tsx:36](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/shared/status-tabs.tsx#L36) | Unresolved argument of @tanstack/react-router#createLink |
| 21 | `TQ-ROUTER-007` | [webui/src/components/ui/button-link.tsx:29](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/ui/button-link.tsx#L29) | Unresolved argument of @tanstack/react-router#createLink |
| 22 | `TQ-ROUTER-017` | [webui/src/components/content/markdown.tsx:155](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/content/markdown.tsx#L155) | Cannot verify @tanstack/react-router#Link preload |
| 23 | `TQ-ROUTER-017` | [webui/src/components/content/markdown.tsx:170](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/content/markdown.tsx#L170) | Cannot verify @tanstack/react-router#Link preload |
| 24 | `TQ-ROUTER-017` | [webui/src/components/ui/back-link.tsx:29](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/components/ui/back-link.tsx#L29) | Cannot verify @tanstack/react-router#Link preload |
| 25 | `VALIBOT-006` | [webui/src/routes/$repo/\_code/commits/$ref.tsx:13](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_code/commits/%24ref.tsx#L13) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [webui/src/routes/$repo/\_issues/issues/index.tsx:83](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L83) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [webui/src/routes/$repo/\_issues/user/$id.tsx:94](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L94) | Cannot verify valibot#parse ~run |
| 28 | `VALIBOT-007` | [webui/src/routes/$repo/\_issues/issues/index.tsx:76](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L76) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [webui/src/routes/$repo/\_issues/user/$id.tsx:85](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L85) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-008` | [webui/src/routes/$repo/\_issues/issues/index.tsx:76](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L76) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [webui/src/routes/$repo/\_issues/user/$id.tsx:85](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L85) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-015` | [webui/src/routes/$repo/\_code/commits/$ref.tsx:9](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_code/commits/%24ref.tsx#L9) | Cannot verify valibot#optional ~run |
| 33 | `VALIBOT-015` | [webui/src/routes/$repo/\_issues/issues/index.tsx:76](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L76) | Cannot verify valibot#optional ~run |
| 34 | `VALIBOT-015` | [webui/src/routes/$repo/\_issues/issues/index.tsx:77](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L77) | Cannot verify valibot#optional ~run |
| 35 | `VALIBOT-015` | [webui/src/routes/$repo/\_issues/user/$id.tsx:85](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L85) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [webui/src/routes/$repo/\_issues/user/$id.tsx:86](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L86) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-017` | [webui/src/routes/$repo/\_code/commits/$ref.tsx:9](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_code/commits/%24ref.tsx#L9) | Cannot verify valibot#fallback ~run |
| 38 | `VALIBOT-017` | [webui/src/routes/$repo/\_issues/issues/index.tsx:74](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L74) | Cannot verify valibot#fallback ~run |
| 39 | `VALIBOT-017` | [webui/src/routes/$repo/\_issues/issues/index.tsx:75](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/issues/index.tsx#L75) | Cannot verify valibot#fallback ~run |
| 40 | `VALIBOT-017` | [webui/src/routes/$repo/\_issues/user/$id.tsx:83](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L83) | Cannot verify valibot#fallback ~run |
| 41 | `VALIBOT-017` | [webui/src/routes/$repo/\_issues/user/$id.tsx:84](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/src/routes/%24repo/_issues/user/%24id.tsx#L84) | Cannot verify valibot#fallback ~run |
| 42 | `VITEST-002` | [webui/.storybook/vitest.setup.ts:11](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/.storybook/vitest.setup.ts#L11) | Unresolved argument of vitest#afterEach |
| 43 | `VITEST-002` | [webui/.storybook/vitest.setup.ts:20](https://github.com/git-bug/git-bug/blob/890105628b776b45c226852c292981493d37c1d4/webui/.storybook/vitest.setup.ts#L20) | Unresolved argument of vitest#beforeAll |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 289 | 0 | 63 |
| `react` | 19.3.1 | 0 | 67 | 0 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 47 | 14 | 0 |
| `vitest` | 5.0.5 | 0 | 22 | 2 | 0 |
| `valibot` | 1.5.0 | 0 | 4 | 17 | 0 |
| `date-fns` | 4.4.0 | 0 | 1 | 10 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `graphql` | 17.0.2 | 0 | 4 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **440** | **43** | **66** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 9 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 56 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 8 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 56 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 8 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 56 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 7 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 92 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 56 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-007`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/link.tsx#L810-L827) | 0 | 0 | 5 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 23 | 3 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 3 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 5 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 3 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 5 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 10 | 2 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `rxjs`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@base-ui/react`, `@floating-ui/react`, `@fontsource-variable/inter`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-codegen/fragment-matcher`, `@graphql-typed-document-node/core`, `@shikijs/langs`, `@shikijs/rehype`, `@shikijs/themes`, `@storybook/addon-a11y`, `@storybook/addon-vitest`, `@storybook/react`, `@storybook/react-vite`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/eslint-plugin-router`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@tsconfig/strictest`, `@tsconfig/vite-react`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `@vitest/ui`, `class-variance-authority`, `clsx`, `eslint-plugin-storybook`, `graphql-ws`, `happy-dom`, `hast-util-to-jsx-runtime`, `lucide-react`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-markdown`, `rehype-autolink-headings`, `rehype-external-links`, `rehype-raw`, `rehype-sanitize`, `rehype-slug`, `remark-emoji`, `remark-gfm`, `shadcn`, `shiki`, `storybook`, `tailwind-merge`, `tw-animate-css`, `typescript`, `unified`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/git-bug/git-bug.git
cd git-bug
git checkout 890105628b776b45c226852c292981493d37c1d4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
