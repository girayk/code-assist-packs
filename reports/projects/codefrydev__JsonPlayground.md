# codefrydev/JsonPlayground

The scan reported no problems. 4 of the 413 checks stayed open.

| | |
|---|---|
| Project | [codefrydev/JsonPlayground](https://github.com/codefrydev/JsonPlayground) |
| Commit | [`36658ef`](https://github.com/codefrydev/JsonPlayground/tree/36658efc1f4e9edfa00e7a3a8798c1643ae2bc01) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 155 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 413 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 404 | The rule does not concern this place or the installed version |
| **Total** | **413** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [codefrydev__JsonPlayground.csv](codefrydev__JsonPlayground.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-005` | [src/lib/jwt.ts:18](https://github.com/codefrydev/JsonPlayground/blob/36658efc1f4e9edfa00e7a3a8798c1643ae2bc01/src/lib/jwt.ts#L18) | Unresolved argument of jose#decodeJwt |
| 2 | `JOSE-011` | [src/lib/jwt.ts:60](https://github.com/codefrydev/JsonPlayground/blob/36658efc1f4e9edfa00e7a3a8798c1643ae2bc01/src/lib/jwt.ts#L60) | Unresolved argument of jose#SignJWT |
| 3 | `RHF-001` | [src/components/ui/form.tsx:28](https://github.com/codefrydev/JsonPlayground/blob/36658efc1f4e9edfa00e7a3a8798c1643ae2bc01/src/components/ui/form.tsx#L28) | Cannot verify react-hook-form#Controller render |
| 4 | `RHF-010` | [src/components/ui/form.tsx:28](https://github.com/codefrydev/JsonPlayground/blob/36658efc1f4e9edfa00e7a3a8798c1643ae2bc01/src/components/ui/form.tsx#L28) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 402 |
| `jose` | 6.1.3 | 0 | 2 | 2 | 0 |
| `@tanstack/react-query` | 5.83.0 | 0 | 3 | 0 | 0 |
| `react-hook-form` | 7.61.1 | 0 | 0 | 2 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 1 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.19 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5** | **4** | **404** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 1 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 7 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 163 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 42 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 29 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 161 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `date-fns` 3.6.0 (rules cover 4.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 5.4.19 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `@testing-library/react` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-xml`, `@codemirror/lang-yaml`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/js`, `@faker-js/faker`, `@hookform/resolvers`, `@iarna/toml`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/typography`, `@testing-library/jest-dom`, `@types/lz-string`, `@types/node`, `@types/react`, `@types/react-dom`, `@uiw/react-codemirror`, `@vitejs/plugin-react-swc`, `ajv`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `embla-carousel-react`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `highlight.js`, `input-otp`, `js-yaml`, `jsdom`, `json2toml`, `lucide-react`, `lz-string`, `next-themes`, `postcss`, `react-day-picker`, `react-resizable-panels`, `react-router-dom`, `recharts`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `typescript-eslint`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/codefrydev/JsonPlayground.git
cd JsonPlayground
git checkout 36658efc1f4e9edfa00e7a3a8798c1643ae2bc01
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
