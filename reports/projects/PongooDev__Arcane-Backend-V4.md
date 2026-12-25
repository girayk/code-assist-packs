# PongooDev/Arcane-Backend-V4

The scan reported no problems. 20 of the 88 checks stayed open.

| | |
|---|---|
| Project | [PongooDev/Arcane-Backend-V4](https://github.com/PongooDev/Arcane-Backend-V4) |
| Commit | [`f7df4a0`](https://github.com/PongooDev/Arcane-Backend-V4/tree/f7df4a0df6c2fffb0678e1f47163f190ce91068b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 94 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 88 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 63 | The rule does not concern this place or the installed version |
| **Total** | **88** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PongooDev__Arcane-Backend-V4.csv](PongooDev__Arcane-Backend-V4.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 2 | `JWT-001` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |
| 3 | `JWT-002` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 4 | `JWT-002` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |
| 5 | `JWT-003` | [src/routes/auth.ts:142](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L142) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-003` | [src/xmpp/main.ts:120](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/xmpp/main.ts#L120) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-004` | [src/routes/auth.ts:142](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L142) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-004` | [src/xmpp/main.ts:120](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/xmpp/main.ts#L120) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-006` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 10 | `JWT-006` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |
| 11 | `JWT-007` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 12 | `JWT-007` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |
| 13 | `JWT-008` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 14 | `JWT-008` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |
| 15 | `JWT-011` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 16 | `JWT-011` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |
| 17 | `JWT-012` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 18 | `JWT-012` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |
| 19 | `JWT-015` | [src/routes/auth.ts:60](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L60) | A condition decides whether jsonwebtoken#default.sign runs |
| 20 | `JWT-015` | [src/routes/auth.ts:64](https://github.com/PongooDev/Arcane-Backend-V4/blob/f7df4a0df6c2fffb0678e1f47163f190ce91068b/src/routes/auth.ts#L64) | A condition decides whether jsonwebtoken#default.sign runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mongoose` | 8.7.1 | 0 | 0 | 0 | 50 |
| `jsonwebtoken` | 9.0.2 | 0 | 2 | 20 | 10 |
| `express` | 4.21.1 | 0 | 0 | 0 | 3 |
| `fastify` | 5.0.0 | 0 | 3 | 0 | 0 |
| **Total** | | **0** | **5** | **20** | **63** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 2 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 2 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 2 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 2 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 2 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 2 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 0 | 0 | 24 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 0 | 0 | 24 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.1 (rules cover 5.x), `mongoose` 8.7.1 (rules cover 9.x).
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@discordjs/builders`, `@discordjs/rest`, `@fastify/formbody`, `@types/bcrypt`, `@types/dotenv`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/uuid`, `@types/ws`, `bcrypt`, `crypto`, `discord.js`, `dotenv`, `fast-xml-parser`, `install`, `nodemon`, `npm`, `ts-node`, `typescript`, `uuid`, `ws`, `xml-parser`, `xmlbuilder`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PongooDev/Arcane-Backend-V4.git
cd Arcane-Backend-V4
git checkout f7df4a0df6c2fffb0678e1f47163f190ce91068b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
