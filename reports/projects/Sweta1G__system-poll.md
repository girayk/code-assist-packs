# Sweta1G/system-poll

The scan reported no problems. 8 of the 75 checks stayed open.

| | |
|---|---|
| Project | [Sweta1G/system-poll](https://github.com/Sweta1G/system-poll) |
| Commit | [`45e64b0`](https://github.com/Sweta1G/system-poll/tree/45e64b075159ca1e143ea7702d2c6ac75265fd87) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 75 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 25 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 42 | The rule does not concern this place or the installed version |
| **Total** | **75** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sweta1G__system-poll.csv](Sweta1G__system-poll.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-014` | [server/node-build.ts:24](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/node-build.ts#L24) | Unresolved argument of express#default |
| 2 | `EXPRESS-014` | [server/routes/node-build.ts:23](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/routes/node-build.ts#L23) | Unresolved argument of express#default |
| 3 | `EXPRESS-021` | [server/node-build.ts:24](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/node-build.ts#L24) | Unresolved argument of express#default |
| 4 | `EXPRESS-021` | [server/routes/node-build.ts:23](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/routes/node-build.ts#L23) | Unresolved argument of express#default |
| 5 | `SOCKETIO-001` | [server/poll.ts:159](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/poll.ts#L159) | Unresolved argument of socket.io#Server |
| 6 | `SOCKETIO-001` | [server/poll.ts:265](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/poll.ts#L265) | Unresolved argument of socket.io#Server |
| 7 | `SOCKETIO-001` | [server/routes/poll.ts:151](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/routes/poll.ts#L151) | Unresolved argument of socket.io#Server |
| 8 | `SOCKETIO-001` | [server/routes/poll.ts:253](https://github.com/Sweta1G/system-poll/blob/45e64b075159ca1e143ea7702d2c6ac75265fd87/server/routes/poll.ts#L253) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 32 |
| `express` | 5.1.0 | 0 | 22 | 4 | 4 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 4 |
| `socket.io` | 4.8.1 | 0 | 0 | 4 | 0 |
| `@tanstack/react-query` | 5.90.2 | 0 | 3 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-hook-form` | 7.63.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.7 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **25** | **8** | **42** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 2 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 9 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 2 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 2 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 8 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 10 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 2 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 12 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 7.1.7 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `date-fns`, `react-hook-form` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@react-three/drei`, `@react-three/fiber`, `@swc/core`, `@tailwindcss/typography`, `@types/cors`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitejs/plugin-react-swc`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `embla-carousel-react`, `framer-motion`, `globals`, `input-otp`, `lucide-react`, `next-themes`, `postcss`, `prettier`, `react-day-picker`, `react-resizable-panels`, `react-router-dom`, `recharts`, `serverless-http`, `socket.io-client`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `three`, `tsx`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sweta1G/system-poll.git
cd system-poll
git checkout 45e64b075159ca1e143ea7702d2c6ac75265fd87
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
