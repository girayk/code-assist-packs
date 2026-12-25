# JetseVerschuren/Hermes

The scan reported no problems. 8 of the 13 checks stayed open.

| | |
|---|---|
| Project | [JetseVerschuren/Hermes](https://github.com/JetseVerschuren/Hermes) |
| Commit | [`4c0dc47`](https://github.com/JetseVerschuren/Hermes/tree/4c0dc470be8421d7e40cc422c896b4214735e9ef) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 21 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JetseVerschuren__Hermes.csv](JetseVerschuren__Hermes.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-003` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Unresolved argument of jsonwebtoken#default.verify |
| 2 | `JWT-004` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-009` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Cannot verify jsonwebtoken#default.verify algorithms |
| 4 | `JWT-010` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Cannot verify jsonwebtoken#default.verify nonce |
| 5 | `JWT-013` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 6 | `JWT-014` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 7 | `JWT-016` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Cannot verify jsonwebtoken#default.verify algorithms |
| 8 | `JWT-017` | [src/services/oidc.ts:56](https://github.com/JetseVerschuren/Hermes/blob/4c0dc470be8421d7e40cc422c896b4214735e9ef/src/services/oidc.ts#L56) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 1 | 8 | 0 |
| `typeorm` | 0.3.20 | 0 | 0 | 0 | 4 |
| **Total** | | **0** | **1** | **8** | **4** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 1 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 1 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `typeorm` 0.3.20 (rules cover 1.x).
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@discordx/importer`, `@discordx/koa`, `@koa/router`, `@types/jsonwebtoken`, `@types/koa`, `@types/koa-bodyparser`, `@types/koa__router`, `@types/node`, `@types/randomcolor`, `@types/sharp`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `discord.js`, `discordx`, `dotenv`, `eslint`, `jwks-rsa`, `koa`, `koa-bodyparser`, `mathjax-full`, `node-fetch`, `node-html-markdown`, `nodemon`, `npm-run-all`, `prettier`, `randomcolor`, `sharp`, `sqlite3`, `ts-node`, `typedi`, `typescript`, `yarn`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JetseVerschuren/Hermes.git
cd Hermes
git checkout 4c0dc470be8421d7e40cc422c896b4214735e9ef
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
