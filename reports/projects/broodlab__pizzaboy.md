# broodlab/pizzaboy

The scan reported no problems. 26 of the 107 checks stayed open.

| | |
|---|---|
| Project | [broodlab/pizzaboy](https://github.com/broodlab/pizzaboy), "An order processing tool for pizza parties." |
| Commit | [`10735ad`](https://github.com/broodlab/pizzaboy/tree/10735ad503220731ddc95588866e13fa3bd16f5d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 236 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 107 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 81 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **107** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [broodlab__pizzaboy.csv](broodlab__pizzaboy.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-ROUTER-008` | [application/features/dough-recipes/create/index.tsx:50](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/create/index.tsx#L50) | A condition decides whether react-router#redirect runs |
| 2 | `REACT-ROUTER-008` | [application/features/dough-recipes/delete/index.tsx:22](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/delete/index.tsx#L22) | A condition decides whether react-router#redirect runs |
| 3 | `REACT-ROUTER-008` | [application/features/dough-recipes/edit/index.tsx:24](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/edit/index.tsx#L24) | A condition decides whether react-router#redirect runs |
| 4 | `REACT-ROUTER-008` | [application/features/dough-recipes/edit/index.tsx:64](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/edit/index.tsx#L64) | A condition decides whether react-router#redirect runs |
| 5 | `REACT-ROUTER-008` | [application/features/dough-recipes/view-all/filter/index.tsx:40](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/view-all/filter/index.tsx#L40) | Unresolved argument of react-router#redirect |
| 6 | `REACT-ROUTER-008` | [application/features/dough-recipes/view-all/index.tsx:65](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/view-all/index.tsx#L65) | A condition decides whether react-router#redirect runs |
| 7 | `REACT-ROUTER-008` | [application/features/ingredients/create/index.tsx:55](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/create/index.tsx#L55) | A condition decides whether react-router#redirect runs |
| 8 | `REACT-ROUTER-008` | [application/features/ingredients/delete/index.tsx:22](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/delete/index.tsx#L22) | A condition decides whether react-router#redirect runs |
| 9 | `REACT-ROUTER-008` | [application/features/ingredients/edit/index.tsx:27](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/edit/index.tsx#L27) | A condition decides whether react-router#redirect runs |
| 10 | `REACT-ROUTER-008` | [application/features/ingredients/edit/index.tsx:77](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/edit/index.tsx#L77) | A condition decides whether react-router#redirect runs |
| 11 | `REACT-ROUTER-008` | [application/features/ingredients/view-all/filter/index.tsx:51](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/view-all/filter/index.tsx#L51) | Unresolved argument of react-router#redirect |
| 12 | `REACT-ROUTER-008` | [application/features/ingredients/view-all/index.tsx:67](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/view-all/index.tsx#L67) | A condition decides whether react-router#redirect runs |
| 13 | `REACT-ROUTER-008` | [application/features/pizza-recipes/create/index.tsx:50](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/create/index.tsx#L50) | A condition decides whether react-router#redirect runs |
| 14 | `REACT-ROUTER-008` | [application/features/pizza-recipes/delete/index.tsx:22](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/delete/index.tsx#L22) | A condition decides whether react-router#redirect runs |
| 15 | `REACT-ROUTER-008` | [application/features/pizza-recipes/edit/index.tsx:24](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/edit/index.tsx#L24) | A condition decides whether react-router#redirect runs |
| 16 | `REACT-ROUTER-008` | [application/features/pizza-recipes/edit/index.tsx:64](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/edit/index.tsx#L64) | A condition decides whether react-router#redirect runs |
| 17 | `REACT-ROUTER-008` | [application/features/pizza-recipes/view-all/filter/index.tsx:40](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/view-all/filter/index.tsx#L40) | Unresolved argument of react-router#redirect |
| 18 | `REACT-ROUTER-008` | [application/features/pizza-recipes/view-all/index.tsx:65](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/view-all/index.tsx#L65) | A condition decides whether react-router#redirect runs |
| 19 | `REACT-ROUTER-008` | [application/features/sizes/view-all/index.tsx:35](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/sizes/view-all/index.tsx#L35) | A condition decides whether react-router#redirect runs |
| 20 | `REACT-ROUTER-009` | [application/features/dough-recipes/delete/index.tsx:48](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/delete/index.tsx#L48) | A condition decides whether react-router#data runs |
| 21 | `REACT-ROUTER-009` | [application/features/dough-recipes/edit/index.tsx:97](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/dough-recipes/edit/index.tsx#L97) | A condition decides whether react-router#data runs |
| 22 | `REACT-ROUTER-009` | [application/features/ingredients/delete/index.tsx:48](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/delete/index.tsx#L48) | A condition decides whether react-router#data runs |
| 23 | `REACT-ROUTER-009` | [application/features/ingredients/edit/index.tsx:90](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/edit/index.tsx#L90) | A condition decides whether react-router#data runs |
| 24 | `REACT-ROUTER-009` | [application/features/ingredients/view-all/index.tsx:97](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/ingredients/view-all/index.tsx#L97) | A condition decides whether react-router#data runs |
| 25 | `REACT-ROUTER-009` | [application/features/pizza-recipes/delete/index.tsx:48](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/delete/index.tsx#L48) | A condition decides whether react-router#data runs |
| 26 | `REACT-ROUTER-009` | [application/features/pizza-recipes/edit/index.tsx:97](https://github.com/broodlab/pizzaboy/blob/10735ad503220731ddc95588866e13fa3bd16f5d/application/features/pizza-recipes/edit/index.tsx#L97) | A condition decides whether react-router#data runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react-router` | 8.5.5 | 0 | 10 | 26 | 0 |
| `zod` | 4.6.7 | 0 | 36 | 0 | 0 |
| `react` | 19.3.1 | 0 | 21 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 14 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **81** | **26** | **0** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 6 | 19 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 4 | 7 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-010`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595) | 0 | 1 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 20 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@conform-to/react`, `@conform-to/zod`, `@faker-js/faker`, `@prisma/adapter-better-sqlite3`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`, `@tailwindcss/vite`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dotenv`, `enforce-unique`, `isbot`, `lucide-react`, `next-themes`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `shadcn`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/broodlab/pizzaboy.git
cd pizzaboy
git checkout 10735ad503220731ddc95588866e13fa3bd16f5d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
