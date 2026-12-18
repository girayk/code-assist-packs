# Release evidence for 10.6.6

The [npm release metadata](https://registry.npmjs.org/nodemailer/10.6.6) reports `gitHead` `3b58ca545ef6fbeb01d049aaa6f6ccac52c56179`, and the upstream tag `v10.6.6` points to the same [commit](https://github.com/nodemailer/nodemailer/commit/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179). `package.json` at that commit declares version `10.6.6`.

| Rule | Status | Evidence |
| --- | --- | --- |
| NODEMAILER-001 | Manifest | The release manifest declares Node.js 20.0.0 or later. The check compares declared semver ranges. [Source](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178). |
| NODEMAILER-002 | Implementation | The overload marks the transport optional, but the implementation hands it to the mailer, which dereferences it ([constructor](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/mailer/index.ts#L293-L294)). [Source](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111). |

### Scope and examples

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Transport | `createTransport()` | `createTransport({ host: 'smtp.example.com' })` | `createTransport(input() ? options : undefined)` |
| Node range | `18.x` | `^20.0.0` | `team-runtime` |

## Deferred

| Candidate | Why it is not a rule |
| --- | --- |
| `sendMail()` options | `MailMessage` defaults missing data to an empty object, so a call without a message is accepted. |
| `createTestAccount()` | The API URL and the callback are both optional, and the function accepts a callback in either position. |
| `getTestMessageUrl()` | The info argument is optional and the function returns `false` instead of throwing. |
| Removed transport APIs | Nodemailer 7 removed the legacy SES SDK configuration, but that is an option shape inside a transport object, not a removed exported symbol a `prohibit` selector can match. |
