# batuyilmazer/biramail

The scan reported no problems. 17 of the 1,185 checks stayed open.

| | |
|---|---|
| Project | [batuyilmazer/biramail](https://github.com/batuyilmazer/biramail), "biramail: self-hosted multi-tenant mail server with a Resend-compatible API" |
| Commit | [`e84faba`](https://github.com/batuyilmazer/biramail/tree/e84faba981897cc1951769aeab1acf38aba84375) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 276 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,185 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,113 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 55 | The rule does not concern this place or the installed version |
| **Total** | **1,185** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [batuyilmazer__biramail.csv](batuyilmazer__biramail.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [src/imap/store.ts:455](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/imap/store.ts#L455) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-005` | [src/jmap/methods/email.ts:323](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/email.ts#L323) | A condition decides whether drizzle-orm#sql.join runs |
| 3 | `DRIZZLE-005` | [src/jmap/methods/email.ts:324](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/email.ts#L324) | A condition decides whether drizzle-orm#sql.join runs |
| 4 | `DRIZZLE-005` | [src/jmap/methods/email.ts:325](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/email.ts#L325) | A condition decides whether drizzle-orm#sql.join runs |
| 5 | `DRIZZLE-005` | [src/jmap/methods/email.ts:349](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/email.ts#L349) | A condition decides whether drizzle-orm#sql.join runs |
| 6 | `DRIZZLE-005` | [src/jmap/methods/email.ts:411](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/email.ts#L411) | A condition decides whether drizzle-orm#sql.join runs |
| 7 | `DRIZZLE-005` | [src/jmap/methods/submission.ts:240](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/submission.ts#L240) | A condition decides whether drizzle-orm#sql.join runs |
| 8 | `DRIZZLE-005` | [src/jmap/methods/submission.ts:241](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/submission.ts#L241) | A condition decides whether drizzle-orm#sql.join runs |
| 9 | `DRIZZLE-005` | [src/jmap/methods/submission.ts:242](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/submission.ts#L242) | A condition decides whether drizzle-orm#sql.join runs |
| 10 | `DRIZZLE-005` | [src/jmap/methods/submission.ts:276](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/jmap/methods/submission.ts#L276) | A condition decides whether drizzle-orm#sql.join runs |
| 11 | `DRIZZLE-008` | [test/mcp-mailbox-grant.test.ts:244](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/test/mcp-mailbox-grant.test.ts#L244) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `HONO-016` | [src/routes/console.ts:151](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/routes/console.ts#L151) | Cannot verify hono/cookie#setCookie partitioned |
| 13 | `HONO-016` | [src/routes/console.ts:204](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/routes/console.ts#L204) | Cannot verify hono/cookie#setCookie partitioned |
| 14 | `ZOD-027` | [src/services/broadcasts.ts:59](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/services/broadcasts.ts#L59) | Unresolved argument of zod#z.object |
| 15 | `ZOD-027` | [src/services/subscriptions.ts:52](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/services/subscriptions.ts#L52) | Unresolved argument of zod#z.object |
| 16 | `ZOD-029` | [src/mcp/tools.ts:591](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/mcp/tools.ts#L591) | A condition decides whether zod#z.enum runs |
| 17 | `ZOD-029` | [src/mcp/tools.ts:595](https://github.com/batuyilmazer/biramail/blob/e84faba981897cc1951769aeab1acf38aba84375/src/mcp/tools.ts#L595) | A condition decides whether zod#z.enum runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 771 | 4 | 0 |
| `vitest` | 5.1.2 | 0 | 209 | 0 | 0 |
| `nodemailer` | 10.6.8 | 0 | 69 | 0 | 55 |
| `drizzle-orm` | 0.45.4 | 0 | 50 | 11 | 0 |
| `react` | 19.3.1 | 0 | 13 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,113** | **17** | **55** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 50 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 10 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 12 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 12 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 12 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 19 | 0 | 0 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 12 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 12 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 12 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 12 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 19 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 13 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 205 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 10 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 15 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 15 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 15 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 221 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 65 | 2 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 55 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 372 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@hono/node-server`, `@js-temporal/polyfill`, `@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@types/mailparser`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/smtp-server`, `@xmldom/xmldom`, `drizzle-kit`, `fast-xml-parser`, `ical.js`, `imapflow`, `libmime`, `mailauth`, `mailparser`, `marked`, `postgres`, `smtp-server`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/batuyilmazer/biramail.git
cd biramail
git checkout e84faba981897cc1951769aeab1acf38aba84375
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
