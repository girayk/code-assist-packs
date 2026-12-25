# SoraLabsOSS/email

The scan reported no problems. 2 of the 5 checks stayed open.

| | |
|---|---|
| Project | [SoraLabsOSS/email](https://github.com/SoraLabsOSS/email), "Cloudflare Worker email service with Queues, Resend, and Upstash rate limiting" |
| Commit | [`7c3f59a`](https://github.com/SoraLabsOSS/email/tree/7c3f59a5eb1d75d0087d89ed9ca8e5d67925f80e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **5** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SoraLabsOSS__email.csv](SoraLabsOSS__email.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RESEND-004` | [src/lib/resend.ts:23](https://github.com/SoraLabsOSS/email/blob/7c3f59a5eb1d75d0087d89ed9ca8e5d67925f80e/src/lib/resend.ts#L23) | Unresolved argument of resend#Resend |
| 2 | `RESEND-007` | [src/lib/resend.ts:139](https://github.com/SoraLabsOSS/email/blob/7c3f59a5eb1d75d0087d89ed9ca8e5d67925f80e/src/lib/resend.ts#L139) | Cannot verify resend#Resend id, email |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `resend` | 6.19.0 | 0 | 2 | 2 | 1 |
| **Total** | | **0** | **2** | **2** | **1** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RESEND-007`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L133-L167) | 0 | 0 | 1 | 0 |
| [`RESEND-010`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@upstash/ratelimit`, `@upstash/redis`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SoraLabsOSS/email.git
cd email
git checkout 7c3f59a5eb1d75d0087d89ed9ca8e5d67925f80e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
