# AnnenkovLabs/flecten

The scan reported no problems. 46 of the 6,687 checks stayed open.

| | |
|---|---|
| Project | [AnnenkovLabs/flecten](https://github.com/AnnenkovLabs/flecten), "Desktop workspace for coding agents: context, verification, and evidence." |
| Commit | [`525f146`](https://github.com/AnnenkovLabs/flecten/tree/525f146fabe8b8454e87b6ec99c66c276effb18b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 2,782 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,687 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6,640 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **6,687** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AnnenkovLabs__flecten.csv.gz](AnnenkovLabs__flecten.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 46 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **46** | |

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [ui/src/lib/modules/portals.ts:104](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/ui/src/lib/modules/portals.ts#L104) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [ui/src/main.ts:54](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/ui/src/main.ts#L54) | Cannot verify svelte#mount target, anchor, renderer |
| 3 | `SVELTE-006` | [ui/src/main.ts:55](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/ui/src/main.ts#L55) | Cannot verify svelte#mount target, anchor, renderer |
| 4 | `ZOD-027` | [scripts/release-notes.mjs:29](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/scripts/release-notes.mjs#L29) | Unresolved argument of zod#z.object |
| 5 | `ZOD-027` | [shared/hooks.ts:144](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/shared/hooks.ts#L144) | Unresolved argument of zod#z.object |
| 6 | `ZOD-027` | [src/config/schema.ts:199](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/config/schema.ts#L199) | Unresolved argument of zod#z.object |
| 7 | `ZOD-027` | [src/lines/github/api.ts:96](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/api.ts#L96) | Unresolved argument of zod#z.object |
| 8 | `ZOD-027` | [src/lines/github/reports.ts:47](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/reports.ts#L47) | Unresolved argument of zod#z.object |
| 9 | `ZOD-027` | [src/lines/github/reports.ts:49](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/reports.ts#L49) | Unresolved argument of zod#z.object |
| 10 | `ZOD-027` | [src/lines/github/reports.ts:49](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/reports.ts#L49) | Unresolved argument of zod#z.object |
| 11 | `ZOD-027` | [src/twin/memory-sources.ts:37](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L37) | Unresolved argument of zod#z.object |
| 12 | `ZOD-027` | [src/twin/memory-sources.ts:61](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L61) | Unresolved argument of zod#z.object |
| 13 | `ZOD-027` | [src/twin/memory-sources.ts:89](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L89) | Unresolved argument of zod#z.object |
| 14 | `ZOD-027` | [src/twin/memory-sources.ts:113](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L113) | Unresolved argument of zod#z.object |
| 15 | `ZOD-027` | [src/twin/memory-sources.ts:188](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L188) | Unresolved argument of zod#z.object |
| 16 | `ZOD-027` | [ui/src/lib/atlas/api.ts:96](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/ui/src/lib/atlas/api.ts#L96) | Unresolved argument of zod#z.object |
| 17 | `ZOD-031` | [src/core/loop/page-compact.ts:173](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/core/loop/page-compact.ts#L173) | Unresolved argument of zod#z.array |
| 18 | `ZOD-031` | [src/core/pages/writer.ts:272](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/core/pages/writer.ts#L272) | Unresolved argument of zod#z.array |
| 19 | `ZOD-031` | [src/lines/github/reports.ts:49](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/reports.ts#L49) | Unresolved argument of zod#z.array |
| 20 | `ZOD-031` | [src/twin/memory-sources.ts:35](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L35) | Unresolved argument of zod#z.array |
| 21 | `ZOD-031` | [src/twin/memory-sources.ts:59](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L59) | Unresolved argument of zod#z.array |
| 22 | `ZOD-031` | [src/twin/memory-sources.ts:87](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L87) | Unresolved argument of zod#z.array |
| 23 | `ZOD-031` | [src/twin/memory-sources.ts:111](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L111) | Unresolved argument of zod#z.array |
| 24 | `ZOD-031` | [src/twin/memory-sources.ts:186](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L186) | Unresolved argument of zod#z.array |
| 25 | `ZOD-056` | [scripts/release-notes.mjs:30](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/scripts/release-notes.mjs#L30) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 26 | `ZOD-056` | [src/app/extension-handlers.ts:70](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/app/extension-handlers.ts#L70) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 27 | `ZOD-056` | [src/lines/github/api.ts:97](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/api.ts#L97) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 28 | `ZOD-056` | [src/lines/github/reports.ts:48](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/reports.ts#L48) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 29 | `ZOD-056` | [src/lines/github/reports.ts:49](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/reports.ts#L49) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 30 | `ZOD-056` | [src/lines/github/reports.ts:49](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/lines/github/reports.ts#L49) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 31 | `ZOD-056` | [src/twin/memory-sources.ts:38](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L38) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 32 | `ZOD-056` | [src/twin/memory-sources.ts:39](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L39) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 33 | `ZOD-056` | [src/twin/memory-sources.ts:40](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L40) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 34 | `ZOD-056` | [src/twin/memory-sources.ts:62](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L62) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 35 | `ZOD-056` | [src/twin/memory-sources.ts:63](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L63) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 36 | `ZOD-056` | [src/twin/memory-sources.ts:64](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L64) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 37 | `ZOD-056` | [src/twin/memory-sources.ts:90](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L90) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 38 | `ZOD-056` | [src/twin/memory-sources.ts:91](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L91) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 39 | `ZOD-056` | [src/twin/memory-sources.ts:92](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L92) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 40 | `ZOD-056` | [src/twin/memory-sources.ts:93](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L93) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 41 | `ZOD-056` | [src/twin/memory-sources.ts:114](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L114) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 42 | `ZOD-056` | [src/twin/memory-sources.ts:115](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L115) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 43 | `ZOD-056` | [src/twin/memory-sources.ts:116](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L116) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 44 | `ZOD-056` | [src/twin/memory-sources.ts:189](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L189) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 45 | `ZOD-056` | [src/twin/memory-sources.ts:190](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L190) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 46 | `ZOD-056` | [src/twin/memory-sources.ts:191](https://github.com/AnnenkovLabs/flecten/blob/525f146fabe8b8454e87b6ec99c66c276effb18b/src/twin/memory-sources.ts#L191) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 6,552 | 43 | 0 |
| `react` | 19.3.1 | 0 | 78 | 0 | 0 |
| `@vitejs/plugin-react` | 6.4.0 | 0 | 6 | 0 | 1 |
| `svelte` | 5.63.0 | 0 | 2 | 3 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **6,640** | **46** | **1** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 36 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 37 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 3 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 104 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 54 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 4 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 61 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 61 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 5 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1,469 | 13 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 418 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 607 | 8 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3,764 | 22 | 0 |

</details>

## Not covered

- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/state`, `@codemirror/view`, `@hugeicons/core-free-icons`, `@hugeicons/svelte`, `@lezer/javascript`, `@lezer/markdown`, `@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@playwright/test`, `@sveltejs/ts-content-mapper`, `@sveltejs/vite-plugin-svelte`, `@tiptap/core`, `@tiptap/pm`, `@types/bun`, `@types/jpeg-js`, `@types/react`, `@types/react-dom`, `@typescript/native`, `@xterm/addon-fit`, `@xterm/xterm`, `distortion-waves`, `dompurify`, `electron`, `electron-builder`, `electron-updater`, `jpeg-js`, `liquid-gooey`, `marked`, `mdast-util-from-markdown`, `mdast-util-gfm`, `mermaid`, `metal-fx`, `micromark-extension-gfm`, `monaco-editor`, `morphicons`, `parse5`, `svelte-check`, `typescript`, `uqr`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AnnenkovLabs/flecten.git
cd flecten
git checkout 525f146fabe8b8454e87b6ec99c66c276effb18b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
