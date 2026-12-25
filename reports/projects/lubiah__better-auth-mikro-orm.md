# lubiah/better-auth-mikro-orm

The scan reported no problems.

| | |
|---|---|
| Project | [lubiah/better-auth-mikro-orm](https://github.com/lubiah/better-auth-mikro-orm), "A Mikro-ORM adapter for Better Auth, a flexible authentication library for Node.js." |
| Commit | [`e2489d5`](https://github.com/lubiah/better-auth-mikro-orm/tree/e2489d5e84dd5355bc1de6055a921f7f579312a5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 23 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 23 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **23** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lubiah__better-auth-mikro-orm.csv](lubiah__better-auth-mikro-orm.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.2.1 | 0 | 12 | 0 | 0 |
| `vitest` | 5.0.2 | 0 | 11 | 0 | 0 |
| `better-auth` | 1.7.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **23** | **0** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 4 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 8 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `better-auth` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/test-utils`, `@faker-js/faker`, `@mikro-orm/sqlite`, `@types/node`, `@typescript/native-preview`, `@vitest/ui`, `bumpp`, `oxfmt`, `oxlint`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lubiah/better-auth-mikro-orm.git
cd better-auth-mikro-orm
git checkout e2489d5e84dd5355bc1de6055a921f7f579312a5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
