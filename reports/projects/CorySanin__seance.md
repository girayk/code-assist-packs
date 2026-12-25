# CorySanin/seance

The scan reported no problems. 15 of the 32 checks stayed open.

| | |
|---|---|
| Project | [CorySanin/seance](https://github.com/CorySanin/seance) |
| Commit | [`9f29793`](https://github.com/CorySanin/seance/tree/9f29793d23cb5f4fbef9eb22bfb64668206f3924) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 32 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **32** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CorySanin__seance.csv](CorySanin__seance.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/web.ts:344](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L344) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-007` | [src/web.ts:214](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L214) | A condition decides whether express#default.Router runs |
| 3 | `EXPRESS-007` | [src/web.ts:219](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L219) | A condition decides whether express#default.Router runs |
| 4 | `EXPRESS-022` | [src/web.ts:166](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L166) | Unresolved argument of express#default.Router |
| 5 | `EXPRESS-022` | [src/web.ts:306](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L306) | Unresolved argument of express#default.Router |
| 6 | `EXPRESS-022` | [src/web.ts:308](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L308) | A condition decides whether express#default.Router runs |
| 7 | `EXPRESS-022` | [src/web.ts:318](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L318) | A condition decides whether express#default.Router runs |
| 8 | `EXPRESS-022` | [src/web.ts:329](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L329) | A condition decides whether express#default.Router runs |
| 9 | `NODEMAILER-003` | [src/web.ts:115](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L115) | Cannot verify nodemailer#createTransport SES.ses |
| 10 | `NODEMAILER-004` | [src/web.ts:115](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L115) | Cannot verify nodemailer#createTransport SES.sesClient |
| 11 | `NODEMAILER-007` | [src/web.ts:115](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L115) | Cannot verify nodemailer#createTransport pool |
| 12 | `NODEMAILER-008` | [src/web.ts:115](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L115) | Cannot verify nodemailer#createTransport sendmail, streamTransport, jsonTransport, SES |
| 13 | `NODEMAILER-009` | [src/web.ts:115](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L115) | Cannot verify nodemailer#createTransport secure |
| 14 | `NODEMAILER-010` | [src/web.ts:115](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L115) | Cannot verify nodemailer#createTransport tls |
| 15 | `NODEMAILER-011` | [src/web.ts:271](https://github.com/CorySanin/seance/blob/9f29793d23cb5f4fbef9eb22bfb64668206f3924/src/web.ts#L271) | A condition decides whether nodemailer#createTransport runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 7 | 8 | 6 |
| `nodemailer` | 10.6.7 | 0 | 3 | 7 | 0 |
| `i18next` | 26.5.11 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **10** | **15** | **7** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 2 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 5 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.5.11 (rules cover 27.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cap.js/wasm`, `@types/express`, `@types/node`, `cap-client`, `cap-widget`, `ejs`, `express-rate-limit`, `express-recaptcha`, `express-useragent`, `forking-build-shit`, `hcaptcha`, `i18next-fs-backend`, `i18next-http-middleware`, `json5`, `pako`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CorySanin/seance.git
cd seance
git checkout 9f29793d23cb5f4fbef9eb22bfb64668206f3924
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
