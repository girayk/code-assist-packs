# SocketSomeone/nestjs-cqrs-extra

The scan reported no problems.

| | |
|---|---|
| Project | [SocketSomeone/nestjs-cqrs-extra](https://github.com/SocketSomeone/nestjs-cqrs-extra), "Library that provides additional features for the NestJS CQRS module." |
| Commit | [`eaab836`](https://github.com/SocketSomeone/nestjs-cqrs-extra/tree/eaab836e2188e853fb848205e158e9b756db0235) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 27 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SocketSomeone__nestjs-cqrs-extra.csv](SocketSomeone__nestjs-cqrs-extra.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.7.0 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **0** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/testing`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-angular`, `@nats-io/transport-node`, `@nestjs/common`, `@release-it/conventional-changelog`, `@types/node`, `@vitest/coverage-v8`, `eslint`, `eslint-plugin-perfectionist`, `eslint-plugin-prettier`, `husky`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `release-it`, `rimraf`, `ts-node`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SocketSomeone/nestjs-cqrs-extra.git
cd nestjs-cqrs-extra
git checkout eaab836e2188e853fb848205e158e9b756db0235
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
