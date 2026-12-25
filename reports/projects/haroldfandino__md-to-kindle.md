# haroldfandino/md-to-kindle

The scan reported no problems. 11 of the 14 checks stayed open.

| | |
|---|---|
| Project | [haroldfandino/md-to-kindle](https://github.com/haroldfandino/md-to-kindle), "Send Obsidian notes and supported documents to Kindle through your own email account." |
| Commit | [`5f767b1`](https://github.com/haroldfandino/md-to-kindle/tree/5f767b18e81e8e6f9a991ac22c0769019ae10fbe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 38 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 14 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **14** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [haroldfandino__md-to-kindle.csv](haroldfandino__md-to-kindle.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NODEMAILER-003` | [src/mail.ts:66](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/src/mail.ts#L66) | Cannot verify nodemailer#default.createTransport SES.ses |
| 2 | `NODEMAILER-003` | [tests/mail.test.ts:45](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/tests/mail.test.ts#L45) | Cannot verify nodemailer#default.createTransport SES.ses |
| 3 | `NODEMAILER-004` | [src/mail.ts:66](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/src/mail.ts#L66) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 4 | `NODEMAILER-004` | [tests/mail.test.ts:45](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/tests/mail.test.ts#L45) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 5 | `NODEMAILER-007` | [src/mail.ts:66](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/src/mail.ts#L66) | Cannot verify nodemailer#default.createTransport pool |
| 6 | `NODEMAILER-007` | [tests/mail.test.ts:45](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/tests/mail.test.ts#L45) | Cannot verify nodemailer#default.createTransport pool |
| 7 | `NODEMAILER-008` | [src/mail.ts:66](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/src/mail.ts#L66) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 8 | `NODEMAILER-008` | [tests/mail.test.ts:45](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/tests/mail.test.ts#L45) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 9 | `NODEMAILER-009` | [src/mail.ts:66](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/src/mail.ts#L66) | Cannot verify nodemailer#default.createTransport secure |
| 10 | `NODEMAILER-009` | [tests/mail.test.ts:45](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/tests/mail.test.ts#L45) | Cannot verify nodemailer#default.createTransport secure |
| 11 | `NODEMAILER-010` | [src/mail.ts:66](https://github.com/haroldfandino/md-to-kindle/blob/5f767b18e81e8e6f9a991ac22c0769019ae10fbe/src/mail.ts#L66) | Cannot verify nodemailer#default.createTransport tls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nodemailer` | 10.0.15 | 0 | 3 | 11 | 0 |
| **Total** | | **0** | **3** | **11** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/jsdom`, `@types/markdown-it`, `@types/node`, `@types/nodemailer`, `@types/sanitize-html`, `@types/smtp-server`, `electron`, `electron-builder`, `esbuild`, `jsdom`, `jszip`, `markdown-it`, `obsidian`, `parse5`, `sanitize-html`, `selfsigned`, `smtp-server`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/haroldfandino/md-to-kindle.git
cd md-to-kindle
git checkout 5f767b18e81e8e6f9a991ac22c0769019ae10fbe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
