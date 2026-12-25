# blck-snwmn/playground-ts

The scan reported no problems. 15 of the 45 checks stayed open.

| | |
|---|---|
| Project | [blck-snwmn/playground-ts](https://github.com/blck-snwmn/playground-ts) |
| Commit | [`0ed4aec`](https://github.com/blck-snwmn/playground-ts/tree/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 45 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **45** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [blck-snwmn__playground-ts.csv](blck-snwmn__playground-ts.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [sample-valibot/index.ts:82](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L82) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [sample-valibot/index.ts:86](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L86) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-007` | [sample-valibot/index.ts:58](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L58) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [sample-valibot/index.ts:64](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L64) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [sample-valibot/index.ts:65](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L65) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [sample-valibot/index.ts:70](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L70) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [sample-valibot/index.ts:74](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L74) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-008` | [sample-valibot/index.ts:58](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L58) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-008` | [sample-valibot/index.ts:64](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L64) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-008` | [sample-valibot/index.ts:65](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L65) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-008` | [sample-valibot/index.ts:70](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L70) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [sample-valibot/index.ts:74](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L74) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-009` | [sample-valibot/index.ts:74](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L74) | Unresolved argument of valibot#regex |
| 14 | `VALIBOT-013` | [sample-valibot/index.ts:60](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L60) | Unresolved argument of valibot#transform |
| 15 | `VALIBOT-015` | [sample-valibot/index.ts:66](https://github.com/blck-snwmn/playground-ts/blob/0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b/sample-valibot/index.ts#L66) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.2 | 0 | 6 | 15 | 0 |
| `react` | 19.2.7 | 0 | 12 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 10 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 1 | 0 | 0 |
| `vite` | 8.0.16 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `hono` | 4.12.25 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **30** | **15** | **0** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 5 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 5 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 2 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 0 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 1 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.12.25 (rules cover 5.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vitest` 4.1.8 (rules cover 5.x).
- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@date-fns/tz`, `@hono/node-server`, `@inkjs/ui`, `@playwright/experimental-ct-react`, `@playwright/test`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@remix-run/dev`, `@remix-run/node`, `@remix-run/react`, `@textlint/kernel`, `@textlint/module-interop`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `budoux`, `chalk`, `class-variance-authority`, `clsx`, `ink`, `ink-spinner`, `lucide-react`, `neverthrow`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `postcss`, `satori`, `tailwind-merge`, `tailwindcss-animate`, `textlint`, `textlint-rule-no-todo`, `tsx`, `typescript`, `vite-tsconfig-paths`, `xstate`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/blck-snwmn/playground-ts.git
cd playground-ts
git checkout 0ed4aecc7e477eaf73d3c3a4f75a59cd0cbf484b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
