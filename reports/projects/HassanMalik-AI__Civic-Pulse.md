# HassanMalik-AI/Civic-Pulse

The scan reported no problems. 12 of the 104 checks stayed open.

| | |
|---|---|
| Project | [HassanMalik-AI/Civic-Pulse](https://github.com/HassanMalik-AI/Civic-Pulse) |
| Commit | [`7f743d7`](https://github.com/HassanMalik-AI/Civic-Pulse/tree/7f743d72fab75830326788d6c5e90c9d3cd5f74b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 104 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 33 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 59 | The rule does not concern this place or the installed version |
| **Total** | **104** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HassanMalik-AI__Civic-Pulse.csv](HassanMalik-AI__Civic-Pulse.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RESEND-004` | [server.ts:13](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/server.ts#L13) | Unresolved argument of resend#Resend |
| 2 | `RESEND-005` | [server.ts:82](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/server.ts#L82) | A condition decides whether resend#Resend runs |
| 3 | `RESEND-005` | [server.ts:117](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/server.ts#L117) | A condition decides whether resend#Resend runs |
| 4 | `RESEND-005` | [server.ts:150](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/server.ts#L150) | A condition decides whether resend#Resend runs |
| 5 | `SUPABASE-002` | [server.ts:21](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/server.ts#L21) | Unresolved argument of @supabase/supabase-js#createClient |
| 6 | `SUPABASE-002` | [src/lib/supabase.ts:12](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/src/lib/supabase.ts#L12) | A condition decides whether @supabase/supabase-js#createClient runs |
| 7 | `SUPABASE-002` | [src/lib/supabase.ts:13](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/src/lib/supabase.ts#L13) | A condition decides whether @supabase/supabase-js#createClient runs |
| 8 | `SUPABASE-003` | [server.ts:21](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/server.ts#L21) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `SUPABASE-003` | [src/lib/supabase.ts:12](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/src/lib/supabase.ts#L12) | A condition decides whether @supabase/supabase-js#createClient runs |
| 10 | `SUPABASE-003` | [src/lib/supabase.ts:13](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/src/lib/supabase.ts#L13) | A condition decides whether @supabase/supabase-js#createClient runs |
| 11 | `SUPABASE-006` | [src/lib/supabase.ts:12](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/src/lib/supabase.ts#L12) | A condition decides whether @supabase/supabase-js#createClient runs |
| 12 | `SUPABASE-006` | [src/lib/supabase.ts:13](https://github.com/HassanMalik-AI/Civic-Pulse/blob/7f743d72fab75830326788d6c5e90c9d3cd5f74b/src/lib/supabase.ts#L13) | A condition decides whether @supabase/supabase-js#createClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.22.1 | 0 | 0 | 0 | 49 |
| `react` | 19.2.5 | 0 | 28 | 0 | 0 |
| `@supabase/supabase-js` | 2.105.1 | 0 | 1 | 8 | 0 |
| `resend` | 6.12.2 | 0 | 3 | 4 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `vite` | 6.4.2 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.5 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **33** | **12** | **59** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 4 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 22 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 18 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 3 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 3 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 2 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `express` 4.22.1 (rules cover 5.x), `vite` 6.4.2 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@google/generative-ai`, `@tailwindcss/vite`, `@types/cors`, `@types/express`, `@types/node`, `autoprefixer`, `dotenv`, `jspdf`, `lucide-react`, `motion`, `react-router-dom`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HassanMalik-AI/Civic-Pulse.git
cd Civic-Pulse
git checkout 7f743d72fab75830326788d6c5e90c9d3cd5f74b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
