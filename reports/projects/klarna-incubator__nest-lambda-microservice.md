# klarna-incubator/nest-lambda-microservice

The scan reported no problems.

| | |
|---|---|
| Project | [klarna-incubator/nest-lambda-microservice](https://github.com/klarna-incubator/nest-lambda-microservice), "NestJS based microservice for writing applications that run on AWS Lambda" |
| Commit | [`aa03ac8`](https://github.com/klarna-incubator/nest-lambda-microservice/tree/aa03ac82851e23ff36fa3bee92a935ac9b421311) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 161 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [klarna-incubator__nest-lambda-microservice.csv](klarna-incubator__nest-lambda-microservice.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 7 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 6 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **0** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 7 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/testing` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@jest/globals`, `@nestjs/common`, `@tsconfig/node20`, `@types/aws-lambda`, `@types/node`, `@types/uuid`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jest`, `eslint-plugin-n`, `eslint-plugin-prettier`, `eslint-plugin-simple-import-sort`, `jest`, `prettier`, `reflect-metadata`, `ts-jest`, `typescript`, `typescript-eslint`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/klarna-incubator/nest-lambda-microservice.git
cd nest-lambda-microservice
git checkout aa03ac82851e23ff36fa3bee92a935ac9b421311
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
