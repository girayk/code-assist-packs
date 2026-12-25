# Flux159/spanner-orm

The scan reported no problems.

| | |
|---|---|
| Project | [Flux159/spanner-orm](https://github.com/Flux159/spanner-orm), "A simple ORM for Google Cloud Spanner and Postgres" |
| Commit | [`20a1389`](https://github.com/Flux159/spanner-orm/tree/20a13898eb123cefe3e0b94cc17686f8bd72dbb9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 37 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 37 | The rule does not concern this place or the installed version |
| **Total** | **37** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Flux159__spanner-orm.csv](Flux159__spanner-orm.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 3.1.3 | 0 | 0 | 0 | 37 |
| `pg` | 8.16.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.0.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **37** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 14 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 21 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.1.3 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@google-cloud/spanner`, `@tailwindcss/postcss`, `@types/node`, `@types/pg`, `commander`, `eslint`, `execa`, `hugo-bin`, `postcss-cli`, `prettier`, `prettier-plugin-go-template`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Flux159/spanner-orm.git
cd spanner-orm
git checkout 20a13898eb123cefe3e0b94cc17686f8bd72dbb9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
