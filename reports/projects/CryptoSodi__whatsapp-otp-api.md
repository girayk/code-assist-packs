# CryptoSodi/whatsapp-otp-api

The scan reported no problems. 19 of the 80 checks stayed open.

| | |
|---|---|
| Project | [CryptoSodi/whatsapp-otp-api](https://github.com/CryptoSodi/whatsapp-otp-api), "Self-hosted WhatsApp delivery API for caller-supplied OTPs and custom text" |
| Commit | [`cef2dd8`](https://github.com/CryptoSodi/whatsapp-otp-api/tree/cef2dd800d631e66ff6da3e1aa0507591efa3dff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 80 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 55 | The rule does not concern this place or the installed version |
| **Total** | **80** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CryptoSodi__whatsapp-otp-api.csv](CryptoSodi__whatsapp-otp-api.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-013` | [src/app.ts:189](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L189) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-013` | [src/app.ts:211](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L211) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-014` | [src/app.ts:146](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L146) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/app.ts:147](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L147) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [src/app.ts:158](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L158) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [src/app.ts:189](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L189) | A condition decides whether fastify#default runs |
| 7 | `FASTIFY-014` | [src/app.ts:211](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L211) | A condition decides whether fastify#default runs |
| 8 | `FASTIFY-015` | [src/app.ts:189](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L189) | A condition decides whether fastify#default runs |
| 9 | `FASTIFY-015` | [src/app.ts:211](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L211) | A condition decides whether fastify#default runs |
| 10 | `FASTIFY-016` | [src/app.ts:146](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L146) | Cannot verify fastify#default bodyLimit |
| 11 | `FASTIFY-016` | [src/app.ts:147](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L147) | Cannot verify fastify#default bodyLimit |
| 12 | `FASTIFY-016` | [src/app.ts:158](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L158) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-016` | [src/app.ts:189](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L189) | A condition decides whether fastify#default runs |
| 14 | `FASTIFY-016` | [src/app.ts:211](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L211) | A condition decides whether fastify#default runs |
| 15 | `FASTIFY-021` | [src/app.ts:146](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L146) | Cannot verify fastify#default schema.body |
| 16 | `FASTIFY-021` | [src/app.ts:147](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L147) | Cannot verify fastify#default schema.body |
| 17 | `FASTIFY-021` | [src/app.ts:158](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L158) | Cannot verify fastify#default schema.body |
| 18 | `FASTIFY-021` | [src/app.ts:189](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L189) | A condition decides whether fastify#default runs |
| 19 | `FASTIFY-021` | [src/app.ts:211](https://github.com/CryptoSodi/whatsapp-otp-api/blob/cef2dd800d631e66ff6da3e1aa0507591efa3dff/src/app.ts#L211) | A condition decides whether fastify#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pino` | 9.14.0 | 0 | 0 | 0 | 49 |
| `fastify` | 5.12.5 | 0 | 6 | 19 | 6 |
| **Total** | | **0** | **6** | **19** | **55** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 3 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 5 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 3 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 5 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 5 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 7 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 7 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 7 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 7 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 7 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 7 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `pino` 9.14.0 (rules cover 10.x).
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/rate-limit`, `@types/node`, `@types/proper-lockfile`, `@types/qrcode`, `@whiskeysockets/baileys`, `prettier`, `proper-lockfile`, `qrcode`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CryptoSodi/whatsapp-otp-api.git
cd whatsapp-otp-api
git checkout cef2dd800d631e66ff6da3e1aa0507591efa3dff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
