# MikePresman/supabase-rr-middleware

The scan reported no problems.

| | |
|---|---|
| Project | [MikePresman/supabase-rr-middleware](https://github.com/MikePresman/supabase-rr-middleware), "React Router middleware for Supabase authentication and session management" |
| Commit | [`7a7433c`](https://github.com/MikePresman/supabase-rr-middleware/tree/7a7433c79fed9f70c74fab69fbb7e8eaaf5693eb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MikePresman__supabase-rr-middleware.csv](MikePresman__supabase-rr-middleware.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react-router` | 7.5.1 | 0 | 0 | 0 | 3 |
| `vitest` | 3.1.1 | 0 | 0 | 0 | 3 |
| `@supabase/supabase-js` | 2.49.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **6** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 0 | 2 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react-router` 7.5.1 (rules cover 8.x), `vitest` 3.1.1 (rules cover 5.x).
- **No matching code.** The rules for `@supabase/supabase-js` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@supabase/ssr`, `eslint`, `globals`, `ts-node`, `typescript-eslint`, `uvu`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MikePresman/supabase-rr-middleware.git
cd supabase-rr-middleware
git checkout 7a7433c79fed9f70c74fab69fbb7e8eaaf5693eb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
