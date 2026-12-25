# ReBoticsAI/GodMode

The scan reported no problems. 5 of the 2,334 checks stayed open.

| | |
|---|---|
| Project | [ReBoticsAI/GodMode](https://github.com/ReBoticsAI/GodMode) |
| Commit | [`bb4d811`](https://github.com/ReBoticsAI/GodMode/tree/bb4d811d5ef27c746ae7a1eb2468dc023d7bba88) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,253 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,334 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,371 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 958 | The rule does not concern this place or the installed version |
| **Total** | **2,334** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ReBoticsAI__GodMode.csv](ReBoticsAI__GodMode.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MULTER-004` | [apps/bridge/src/routes/dm.ts:73](https://github.com/ReBoticsAI/GodMode/blob/bb4d811d5ef27c746ae7a1eb2468dc023d7bba88/apps/bridge/src/routes/dm.ts#L73) | Cannot verify multer#default limits.fileSize |
| 2 | `REACT-001` | [apps/web/src/App.tsx:343](https://github.com/ReBoticsAI/GodMode/blob/bb4d811d5ef27c746ae7a1eb2468dc023d7bba88/apps/web/src/App.tsx#L343) | A condition decides whether react#createElement runs |
| 3 | `REACT-001` | [apps/web/src/components/chat-shell/ChatShellDrawer.tsx:317](https://github.com/ReBoticsAI/GodMode/blob/bb4d811d5ef27c746ae7a1eb2468dc023d7bba88/apps/web/src/components/chat-shell/ChatShellDrawer.tsx#L317) | A condition decides whether react#createElement runs |
| 4 | `REACT-DOM-003` | [apps/web/src/components/intelligence/AgentSearch.tsx:255](https://github.com/ReBoticsAI/GodMode/blob/bb4d811d5ef27c746ae7a1eb2468dc023d7bba88/apps/web/src/components/intelligence/AgentSearch.tsx#L255) | A condition decides whether react-dom#createPortal runs |
| 5 | `REACT-DOM-003` | [apps/web/src/components/intelligence/ChatTargetSearch.tsx:401](https://github.com/ReBoticsAI/GodMode/blob/bb4d811d5ef27c746ae7a1eb2468dc023d7bba88/apps/web/src/components/intelligence/ChatTargetSearch.tsx#L401) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.6 | 0 | 1,359 | 2 | 0 |
| `express` | 4.22.2 | 0 | 0 | 0 | 951 |
| `multer` | 2.1.1 | 0 | 7 | 1 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.6 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 1 | 2 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 1 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `nodemailer` | 9.0.3 | 0 | 0 | 0 | 0 |
| `playwright` | 1.55.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,371** | **5** | **958** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 2 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 58 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 431 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 8 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 4 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 7 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 4 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 438 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 21 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 10 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 353 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 171 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 798 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `express` 4.22.2 (rules cover 5.x), `nodemailer` 9.0.3 (rules cover 10.x), `vite` 6.4.2 (rules cover 8.x), `vitest` 4.1.10 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `@testing-library/react`, `playwright`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 73 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@cursor/sdk`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@fontsource-variable/geist`, `@fontsource-variable/oswald`, `@modelcontextprotocol/sdk`, `@react-three/drei`, `@react-three/fiber`, `@shadcn/react`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/better-sqlite3`, `@types/cors`, `@types/dagre`, `@types/express`, `@types/multer`, `@types/node`, `@types/node-cron`, `@types/nodemailer`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/three`, `@types/uuid`, `@types/ws`, `@vitest/coverage-v8`, `@xterm/addon-fit`, `@xterm/xterm`, `@xyflow/react`, `ajv`, `better-sqlite3`, `class-variance-authority`, `clsx`, `cn`, `concurrently`, `cross-env`, `dagre`, `dotenv`, `duckdb`, `electron`, `electron-builder`, `es-module-shims`, `esbuild`, `gifenc`, `html-to-image`, `jsdom`, `lucide-react`, `next-themes`, `node-cron`, `node-pty`, `qrcode`, `react-markdown`, `react-router-dom`, `react-syntax-highlighter`, `recharts`, `remark-gfm`, `shadcn`, `shiki`, `sigstore`, `sonner`, `streamdown`, `tailwind-merge`, `three`, `tree-sitter-typescript`, `tsx`, `tw-animate-css`, `typescript`, `uuid`, `web-tree-sitter`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ReBoticsAI/GodMode.git
cd GodMode
git checkout bb4d811d5ef27c746ae7a1eb2468dc023d7bba88
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
