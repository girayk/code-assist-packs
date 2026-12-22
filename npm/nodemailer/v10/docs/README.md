# nodemailer

The [pack](../pack.json) pins [the npm release](https://registry.npmjs.org/nodemailer/10.6.6) at [the upstream commit](https://github.com/nodemailer/nodemailer/commit/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179). The rules added since are read from the next published commit, [e79e2b98](https://github.com/nodemailer/nodemailer/commit/e79e2b9801bc99cd5e875f4703b4381d920559b1), and keep the `NODEMAILER-001`/`NODEMAILER-002` permalinks they were published with.

It blocks `createTransport()` without an argument (NODEMAILER-002), an `otp` option without a code and origin (NODEMAILER-011), and the two construction-time `ECONFIG` throws of `createTransport()` — the removed `SES: { ses, aws }` shape (NODEMAILER-003) and `SES` without `sesClient` (NODEMAILER-004) — each of the latter paired with the upstream test that asserts the same error for the same argument condition. Seven advisory rules cover the declared Node.js `>=20.0.0` range (NODEMAILER-001), the promises returned by `sendMail()` and `verify()` (both callback forms still exist in 10.6.6, so `requireAwaitUnlessCallback` is set), the `pool`, `secure` and `tls` option shapes, and `pool` overriding the other transport flags.

The pack carries 19 `bestPractices` across four topics: core, transports and pooling, auth/TLS/DKIM, and messages, attachments and errors.

The [evidence](evidence.md) records the pinned upstream lines, the paired tests, the synthetic examples and every deliberate omission. The [SDK contracts](sdk-contracts.md) inventory 47 runtime contracts of the 10.6.x API.
