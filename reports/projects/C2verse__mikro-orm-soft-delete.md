# C2verse/mikro-orm-soft-delete

The scan reported no problems. 9 of the 10 checks stayed open.

| | |
|---|---|
| Project | [C2verse/mikro-orm-soft-delete](https://github.com/C2verse/mikro-orm-soft-delete) |
| Commit | [`376313d`](https://github.com/C2verse/mikro-orm-soft-delete/tree/376313d4f5abddfd488014b2c711f112bfd7ee9a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 11 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [C2verse__mikro-orm-soft-delete.csv](C2verse__mikro-orm-soft-delete.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:46](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L46) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 2 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:59](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L59) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 3 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:63](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L63) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 4 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:78](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L78) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 5 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:83](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L83) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 6 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:85](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L85) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 7 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:99](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L99) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 8 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:104](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L104) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 9 | `MIKRO-012` | [\_\_tests\_\_/suite.ts:107](https://github.com/C2verse/mikro-orm-soft-delete/blob/376313d4f5abddfd488014b2c711f112bfd7ee9a/__tests__/suite.ts#L107) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.1.4 | 0 | 1 | 9 | 0 |
| **Total** | | **0** | **1** | **9** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 9 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@mikro-orm/decorators`, `@mikro-orm/sqlite`, `@types/jest`, `eslint`, `eslint-config-prettier`, `eslint-plugin-simple-import-sort`, `jest`, `prettier`, `reflect-metadata`, `rimraf`, `ts-jest`, `ts-node`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/C2verse/mikro-orm-soft-delete.git
cd mikro-orm-soft-delete
git checkout 376313d4f5abddfd488014b2c711f112bfd7ee9a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
