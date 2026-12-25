# VictorMinemu/mailmcp

The scan reported no problems. 8 of the 275 checks stayed open.

| | |
|---|---|
| Project | [VictorMinemu/mailmcp](https://github.com/VictorMinemu/mailmcp), "Self-hosted MCP mail server with encrypted accounts and a token-authenticated web client" |
| Commit | [`68c5c48`](https://github.com/VictorMinemu/mailmcp/tree/68c5c48e41c69897a5bc55eacc9f7e9361335b84) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 53 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 275 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 253 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **275** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [VictorMinemu__mailmcp.csv](VictorMinemu__mailmcp.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NODEMAILER-009` | [src/smtp.ts:16](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/src/smtp.ts#L16) | Cannot verify nodemailer#default.createTransport secure |
| 2 | `NODEMAILER-011` | [src/smtp.ts:34](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/src/smtp.ts#L34) | Cannot verify nodemailer#default.createTransport otp.code, otp.origin |
| 3 | `NODEMAILER-011` | [tests/outgoing-attachments.test.ts:130](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/tests/outgoing-attachments.test.ts#L130) | Cannot verify nodemailer#default.createTransport otp.code, otp.origin |
| 4 | `NODEMAILER-011` | [tests/reply.test.ts:85](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/tests/reply.test.ts#L85) | Cannot verify nodemailer#default.createTransport otp.code, otp.origin |
| 5 | `ZOD-027` | [src/outputs.ts:13](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/src/outputs.ts#L13) | Unresolved argument of zod#z.object |
| 6 | `ZOD-027` | [src/web.ts:196](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/src/web.ts#L196) | A condition decides whether zod#z.object runs |
| 7 | `ZOD-027` | [src/web.ts:224](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/src/web.ts#L224) | A condition decides whether zod#z.object runs |
| 8 | `ZOD-056` | [src/web.ts:197](https://github.com/VictorMinemu/mailmcp/blob/68c5c48e41c69897a5bc55eacc9f7e9361335b84/src/web.ts#L197) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 209 | 4 | 0 |
| `nodemailer` | 10.0.10 | 0 | 20 | 4 | 12 |
| `jose` | 6.2.12 | 0 | 24 | 0 | 2 |
| **Total** | | **0** | **253** | **8** | **14** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 3 | 0 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 1 | 0 | 2 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 3 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 11 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 4 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 4 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 3 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 4 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 3 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 45 | 3 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 21 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 131 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@types/html-to-text`, `@types/mailparser`, `@types/node`, `@types/nodemailer`, `@types/smtp-server`, `html-to-text`, `imapflow`, `ipaddr.js`, `mailparser`, `prettier`, `smtp-server`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/VictorMinemu/mailmcp.git
cd mailmcp
git checkout 68c5c48e41c69897a5bc55eacc9f7e9361335b84
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
