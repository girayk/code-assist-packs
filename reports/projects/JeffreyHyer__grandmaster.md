# JeffreyHyer/grandmaster

The scan reported no problems. 5 of the 27 checks stayed open.

| | |
|---|---|
| Project | [JeffreyHyer/grandmaster](https://github.com/JeffreyHyer/grandmaster) |
| Commit | [`a7bcf3e`](https://github.com/JeffreyHyer/grandmaster/tree/a7bcf3e2acd650e779705c876cefdbe9a93ee730) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 27 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 27 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **27** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JeffreyHyer__grandmaster.csv](JeffreyHyer__grandmaster.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [stream\_bars\_polygon.ts:218](https://github.com/JeffreyHyer/grandmaster/blob/a7bcf3e2acd650e779705c876cefdbe9a93ee730/stream_bars_polygon.ts#L218) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [stream\_bars\_polygon.ts:219](https://github.com/JeffreyHyer/grandmaster/blob/a7bcf3e2acd650e779705c876cefdbe9a93ee730/stream_bars_polygon.ts#L219) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [stream\_bars\_polygon.ts:220](https://github.com/JeffreyHyer/grandmaster/blob/a7bcf3e2acd650e779705c876cefdbe9a93ee730/stream_bars_polygon.ts#L220) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [stream\_bars\_polygon.ts:221](https://github.com/JeffreyHyer/grandmaster/blob/a7bcf3e2acd650e779705c876cefdbe9a93ee730/stream_bars_polygon.ts#L221) | A condition decides whether date-fns#format runs |
| 5 | `NODEMAILER-009` | [signals.ts:40](https://github.com/JeffreyHyer/grandmaster/blob/a7bcf3e2acd650e779705c876cefdbe9a93ee730/signals.ts#L40) | Cannot verify nodemailer#default.createTransport secure |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `redis` | 6.3.1 | 0 | 6 | 0 | 8 |
| `nodemailer` | 10.5.0 | 0 | 4 | 1 | 4 |
| `date-fns` | 4.4.0 | 0 | 0 | 4 | 0 |
| **Total** | | **0** | **10** | **5** | **12** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 4 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 2 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@swc/core`, `@swc/jest`, `@types/command-line-args`, `@types/jest`, `@types/node`, `@types/regression`, `command-line-args`, `dotenv`, `eslint`, `jest-cli`, `nats`, `neostandard`, `regression`, `table`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JeffreyHyer/grandmaster.git
cd grandmaster
git checkout a7bcf3e2acd650e779705c876cefdbe9a93ee730
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
