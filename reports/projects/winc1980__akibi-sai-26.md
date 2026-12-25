# winc1980/akibi-sai-26

The scan reported no problems. 33 of the 53 checks stayed open.

| | |
|---|---|
| Project | [winc1980/akibi-sai-26](https://github.com/winc1980/akibi-sai-26) |
| Commit | [`a24a82a`](https://github.com/winc1980/akibi-sai-26/tree/a24a82ac23c6a8acad398195776b378fc7137b91) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 53 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 20 | The code follows the rule |
| Open | 33 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **53** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [winc1980__akibi-sai-26.csv](winc1980__akibi-sai-26.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 33 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **33** | |

<details>
<summary>All 33 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [app/server-layout.tsx:14](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/app/server-layout.tsx#L14) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [lib/microcms.ts:28](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/microcms.ts#L28) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-007` | [app/server-layout.tsx:9](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/app/server-layout.tsx#L9) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [app/server-layout.tsx:10](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/app/server-layout.tsx#L10) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [lib/valibot.ts:3](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L3) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [lib/valibot.ts:14](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L14) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [lib/valibot.ts:15](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L15) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [lib/valibot.ts:16](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L16) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [lib/valibot.ts:49](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L49) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [lib/valibot.ts:53](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L53) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [lib/valibot.ts:54](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L54) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [lib/valibot.ts:74](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L74) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-008` | [app/server-layout.tsx:9](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/app/server-layout.tsx#L9) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [app/server-layout.tsx:10](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/app/server-layout.tsx#L10) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [lib/valibot.ts:3](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L3) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [lib/valibot.ts:14](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L14) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [lib/valibot.ts:15](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L15) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-008` | [lib/valibot.ts:16](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L16) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [lib/valibot.ts:49](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L49) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-008` | [lib/valibot.ts:53](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L53) | Unresolved argument of valibot#pipe |
| 21 | `VALIBOT-008` | [lib/valibot.ts:54](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L54) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-008` | [lib/valibot.ts:74](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L74) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-015` | [app/server-layout.tsx:7](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/app/server-layout.tsx#L7) | Cannot verify valibot#array ~run |
| 24 | `VALIBOT-015` | [lib/valibot.ts:50](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L50) | Cannot verify valibot#array ~run |
| 25 | `VALIBOT-015` | [lib/valibot.ts:67](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L67) | Cannot verify valibot#array ~run |
| 26 | `VALIBOT-015` | [lib/valibot.ts:68](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L68) | Cannot verify valibot#array ~run |
| 27 | `VALIBOT-015` | [lib/valibot.ts:69](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L69) | Cannot verify valibot#array ~run |
| 28 | `VALIBOT-015` | [lib/valibot.ts:75](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L75) | Cannot verify valibot#array ~run |
| 29 | `VALIBOT-015` | [lib/valibot.ts:81](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L81) | Cannot verify valibot#optional ~run |
| 30 | `VALIBOT-015` | [lib/valibot.ts:83](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L83) | Cannot verify valibot#optional ~run |
| 31 | `VALIBOT-015` | [lib/valibot.ts:87](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L87) | Cannot verify valibot#array ~run |
| 32 | `VALIBOT-015` | [lib/valibot.ts:88](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L88) | Cannot verify valibot#array ~run |
| 33 | `VALIBOT-015` | [lib/valibot.ts:89](https://github.com/winc1980/akibi-sai-26/blob/a24a82ac23c6a8acad398195776b378fc7137b91/lib/valibot.ts#L89) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 14 | 33 | 0 |
| `react` | 19.2.8 | 0 | 6 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **20** | **33** | **0** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 10 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 10 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 4 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 11 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `next`, so their rules did not run.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@next/third-parties`, `@tailwindcss/postcss`, `@types/bun`, `@types/heic-convert`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cn`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `heic-convert`, `lucide-react`, `microcms-js-sdk`, `motion`, `prettier`, `prettier-plugin-tailwindcss`, `shadcn`, `sharp`, `tw-animate-css`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/winc1980/akibi-sai-26.git
cd akibi-sai-26
git checkout a24a82ac23c6a8acad398195776b378fc7137b91
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
