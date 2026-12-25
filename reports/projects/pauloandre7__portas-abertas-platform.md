# pauloandre7/portas-abertas-platform

The scan reported no problems. 12 of the 36 checks stayed open.

| | |
|---|---|
| Project | [pauloandre7/portas-abertas-platform](https://github.com/pauloandre7/portas-abertas-platform), "Este projeto está sendo desenvolvido para a disciplina "ES46F/ES61 - Oficina de Integração 1" da UTFPR. O objetivo é criar uma solução digital que centralize, organize e facilite o acesso a informaçõe" |
| Commit | [`daa7431`](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 36 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **36** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pauloandre7__portas-abertas-platform.csv](pauloandre7__portas-abertas-platform.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/index.ts:50](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/index.ts#L50) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [src/index.ts:52](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/index.ts#L52) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [src/index.ts:54](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/index.ts#L54) | Unresolved condition argument of express#default |
| 4 | `JWT-002` | [src/utils/jwt-token-provider.ts:14](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/utils/jwt-token-provider.ts#L14) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-003` | [src/middleware/auth-middleware.ts:39](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/middleware/auth-middleware.ts#L39) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-003` | [src/utils/jwt-token-provider.ts:25](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/utils/jwt-token-provider.ts#L25) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-004` | [src/middleware/auth-middleware.ts:39](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/middleware/auth-middleware.ts#L39) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-004` | [src/utils/jwt-token-provider.ts:25](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/utils/jwt-token-provider.ts#L25) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `TYPEORM-009` | [src/repositories/admin.repositories.ts:35](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/repositories/admin.repositories.ts#L35) | Unresolved argument of typeorm#Repository |
| 10 | `TYPEORM-009` | [src/repositories/admin.repositories.ts:45](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/repositories/admin.repositories.ts#L45) | Unresolved argument of typeorm#Repository |
| 11 | `TYPEORM-009` | [src/repositories/instituicao.repositories.ts:17](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/repositories/instituicao.repositories.ts#L17) | Unresolved argument of typeorm#Repository |
| 12 | `TYPEORM-009` | [src/repositories/instituicao.repositories.ts:37](https://github.com/pauloandre7/portas-abertas-platform/blob/daa743127364f6d7c355aded51ba04f6d2e82447/src/repositories/instituicao.repositories.ts#L37) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.3 | 0 | 9 | 5 | 10 |
| `express` | 5.2.1 | 0 | 3 | 3 | 1 |
| `typeorm` | 1.0.0 | 0 | 1 | 4 | 0 |
| `pg` | 8.21.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **12** | **11** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 4 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `bcrypt`, `cpf-cnpj-validator`, `dotenv`, `pg-query-stream`, `reflect-metadata`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pauloandre7/portas-abertas-platform.git
cd portas-abertas-platform
git checkout daa743127364f6d7c355aded51ba04f6d2e82447
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
