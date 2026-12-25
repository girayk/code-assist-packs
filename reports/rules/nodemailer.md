# Rules for nodemailer

This page shows the evidence for each of the 11 rules for `nodemailer`. The rules were reviewed for release 10.6.6. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 9 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NODEMAILER-001`](#nodemailer-001) | Warning | Catches known mistakes, decides in real code | 83 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NODEMAILER-002`](#nodemailer-002) | Error | Catches known mistakes, decides in real code | 193 | 34 | 0 | 0 | 0 | 12 of 12 |
| [`NODEMAILER-003`](#nodemailer-003) | Error | Catches known mistakes, no decision in real code | 0 | 74 | 0 | 0 | 0 | 9 of 9 |
| [`NODEMAILER-004`](#nodemailer-004) | Error | Catches known mistakes, decides in real code | 1 | 77 | 0 | 0 | 0 | 9 of 9 |
| [`NODEMAILER-005`](#nodemailer-005) | Warning | Catches known mistakes, decides in real code | 167 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NODEMAILER-006`](#nodemailer-006) | Warning | Catches known mistakes, decides in real code | 22 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NODEMAILER-007`](#nodemailer-007) | Warning | Catches known mistakes, decides in real code | 153 | 74 | 0 | 0 | 0 | 6 of 6 |
| [`NODEMAILER-008`](#nodemailer-008) | Warning | Catches known mistakes, decides in real code | 8 | 76 | 0 | 0 | 0 | 24 of 24 |
| [`NODEMAILER-009`](#nodemailer-009) | Warning | Catches known mistakes, decides in real code | 88 | 139 | 0 | 0 | 0 | 6 of 6 |
| [`NODEMAILER-010`](#nodemailer-010) | Warning | Catches known mistakes, decides in real code | 146 | 81 | 0 | 0 | 0 | 6 of 6 |
| [`NODEMAILER-011`](#nodemailer-011) | Error | Catches known mistakes, no decision in real code | 0 | 49 | 0 | 0 | 0 | 15 of 15 |

## NODEMAILER-001

The consumer Node.js engine declaration must overlap the range supported by Nodemailer. ([source](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 0 stayed open. The rule reached a decision in 76 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 1 of 1).

## NODEMAILER-002

createTransport() requires a transport configuration, connection URL or transport instance. ([source](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 193 checks passed and 34 stayed open. The rule reached a decision in 122 repositories.
- **New projects:** 21 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 4 of 4, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 4 of 4).

## NODEMAILER-003

createTransport() throws an ECONFIG error "Using legacy SES configuration, expecting @aws-sdk/client-sesv2" when the SES option still carries both the Nodemailer 6 keys ses and aws. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 74 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 3 of 3, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 3 of 3).

## NODEMAILER-004

createTransport({ SES }) throws an ECONFIG error "Missing SES configuration, expecting { sesClient, SendEmailCommand } from @aws-sdk/client-sesv2" when the SES object has no sesClient. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 77 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 3 of 3, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 3 of 3).

## NODEMAILER-005

transporter.sendMail() returns a Promise when no callback is passed; a bare statement drops the rejection and the sent message info. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 167 checks passed and 0 stayed open. The rule reached a decision in 58 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 2 of 2).

## NODEMAILER-006

transporter.verify() resolves with true or rejects with the connection error when no callback is passed; a bare statement turns a failed configuration check into an unhandled rejection. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 22 checks passed and 0 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 2 of 2).

## NODEMAILER-007

createTransport() tests only whether the pool option is truthy, so pool: { maxConnections: 5 } or pool: 'yes' also enables the pooled transport, but one that ignores the nested settings. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 153 checks passed and 74 stayed open. The rule reached a decision in 99 repositories.
- **New projects:** 19 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 2 of 2).

## NODEMAILER-008

createTransport() dispatches on pool first: with pool set to a truthy value the sendmail, streamTransport, jsonTransport and SES options are silently ignored and an SMTP pool is built instead. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 76 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 24 of 24 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 8 of 8, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 8 of 8, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 8 of 8).

## NODEMAILER-009

secure is coerced with !!options.secure, so a non-boolean value such as secure: 'false' or secure: 'no' still opens a TLS-first connection and connects to the wrong port mode. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 88 checks passed and 139 stayed open. The rule reached a decision in 52 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 2 of 2).

## NODEMAILER-010

The tls option is a tls.ConnectionOptions object merged into the socket options; a boolean or string such as tls: true is silently dropped by Object.assign and the intended TLS settings never reach the socket. ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 146 checks passed and 81 stayed open. The rule reached a decision in 94 repositories.
- **New projects:** 19 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 2 of 2).

## NODEMAILER-011

A message with an otp option fails the send with an EOTP error unless otp.code is a non-empty string and otp.origin is an absolute URL; a missing field throws "The otp code must be a non-empty string of printable ASCII characters" or "The otp origin must be an absolute https URL". ([source](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 49 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 10.0.10: 5 of 5, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 10.0.13: 5 of 5, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 10.6.11: 5 of 5).

[All rules](../rules.md)
