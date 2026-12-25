# Ocelot-Social-Community/Ocelot-Social

The scan reported no problems. 50 of the 1,595 checks stayed open.

| | |
|---|---|
| Project | [Ocelot-Social-Community/Ocelot-Social](https://github.com/Ocelot-Social-Community/Ocelot-Social), "Free and open source software program code available to run social networks." |
| Commit | [`9a3577b`](https://github.com/Ocelot-Social-Community/Ocelot-Social/tree/9a3577b95158709b2e213c6cddb846e9c87b4b8e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,728 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,595 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,298 | The code follows the rule |
| Open | 50 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 247 | The rule does not concern this place or the installed version |
| **Total** | **1,595** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ocelot-Social-Community__Ocelot-Social.csv](Ocelot-Social-Community__Ocelot-Social.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 49 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **50** | |

<details>
<summary>All 50 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [backend/src/uploads/emptyBucket.ts:37](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/uploads/emptyBucket.ts#L37) | Cannot verify @aws-sdk/client-s3#ListObjectVersionsCommand Bucket |
| 2 | `AWS-S3-004` | [backend/src/uploads/emptyBucket.ts:44](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/uploads/emptyBucket.ts#L44) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 3 | `AWS-S3-004` | [backend/src/uploads/s3Service.ts:78](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/uploads/s3Service.ts#L78) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-005` | [backend/src/uploads/s3Service.ts:78](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/uploads/s3Service.ts#L78) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 5 | `EXPRESS-005` | [backend/src/server.ts:179](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L179) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [backend/src/server.ts:197](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L197) | Unresolved condition argument of express#default |
| 7 | `HELMET-002` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Unresolved argument of helmet#default |
| 8 | `HELMET-005` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default strictTransportSecurity, hsts |
| 9 | `HELMET-006` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 10 | `HELMET-007` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xDnsPrefetchControl, dnsPrefetchControl |
| 11 | `HELMET-008` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 12 | `HELMET-009` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xFrameOptions, frameguard |
| 13 | `HELMET-010` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xPermittedCrossDomainPolicies, permittedCrossDomainPolicies |
| 14 | `HELMET-011` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 15 | `HELMET-012` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xXssProtection, xssFilter |
| 16 | `HELMET-013` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xPoweredBy, hidePoweredBy |
| 17 | `HELMET-014` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xDownloadOptions, ieNoOpen |
| 18 | `HELMET-015` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default originAgentCluster |
| 19 | `HELMET-016` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xContentTypeOptions, noSniff |
| 20 | `HELMET-017` | [backend/src/server.ts:166](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/server.ts#L166) | Cannot verify helmet#default xXssProtection, xssFilter |
| 21 | `JWT-001` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Unresolved argument of jsonwebtoken#sign |
| 22 | `JWT-002` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Unresolved argument of jsonwebtoken#sign |
| 23 | `JWT-002` | [backend/src/jwt/encode.ts:22](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/encode.ts#L22) | Unresolved argument of jsonwebtoken#default.sign |
| 24 | `JWT-003` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Unresolved argument of jsonwebtoken#default.verify |
| 25 | `JWT-003` | [backend/src/jwt/decode.ts:45](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.ts#L45) | Unresolved argument of jsonwebtoken#default.verify |
| 26 | `JWT-003` | [backend/src/jwt/encode.spec.ts:37](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/encode.spec.ts#L37) | Unresolved argument of jsonwebtoken#default.verify |
| 27 | `JWT-003` | [backend/src/jwt/encode.spec.ts:71](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/encode.spec.ts#L71) | Unresolved argument of jsonwebtoken#default.verify |
| 28 | `JWT-004` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Unresolved argument of jsonwebtoken#default.verify |
| 29 | `JWT-004` | [backend/src/jwt/encode.spec.ts:37](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/encode.spec.ts#L37) | Unresolved argument of jsonwebtoken#default.verify |
| 30 | `JWT-004` | [backend/src/jwt/encode.spec.ts:71](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/encode.spec.ts#L71) | Unresolved argument of jsonwebtoken#default.verify |
| 31 | `JWT-006` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 32 | `JWT-007` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 33 | `JWT-008` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Cannot verify jsonwebtoken#sign algorithm |
| 34 | `JWT-009` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Cannot verify jsonwebtoken#default.verify algorithms |
| 35 | `JWT-010` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Cannot verify jsonwebtoken#default.verify nonce |
| 36 | `JWT-011` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Cannot verify jsonwebtoken#sign noTimestamp |
| 37 | `JWT-012` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 38 | `JWT-013` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 39 | `JWT-014` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 40 | `JWT-015` | [backend/src/jwt/decode.spec.ts:314](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/jwt/decode.spec.ts#L314) | Cannot verify jsonwebtoken#sign header |
| 41 | `JWT-016` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Cannot verify jsonwebtoken#default.verify algorithms |
| 42 | `JWT-017` | [backend/src/graphql/resolvers/user\_management.spec.ts:244](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/graphql/resolvers/user_management.spec.ts#L244) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 43 | `NODEMAILER-003` | [backend/src/emails/sendEmail.ts:58](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/emails/sendEmail.ts#L58) | Cannot verify nodemailer#createTransport SES.ses |
| 44 | `NODEMAILER-004` | [backend/src/emails/sendEmail.ts:58](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/emails/sendEmail.ts#L58) | Cannot verify nodemailer#createTransport SES.sesClient |
| 45 | `NODEMAILER-007` | [backend/src/emails/sendEmail.ts:58](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/emails/sendEmail.ts#L58) | Cannot verify nodemailer#createTransport pool |
| 46 | `NODEMAILER-008` | [backend/src/emails/sendEmail.ts:58](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/emails/sendEmail.ts#L58) | Cannot verify nodemailer#createTransport sendmail, streamTransport, jsonTransport, SES |
| 47 | `NODEMAILER-009` | [backend/src/emails/sendEmail.ts:58](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/emails/sendEmail.ts#L58) | Cannot verify nodemailer#createTransport secure |
| 48 | `NODEMAILER-010` | [backend/src/emails/sendEmail.ts:58](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/backend/src/emails/sendEmail.ts#L58) | Cannot verify nodemailer#createTransport tls |
| 49 | `VUE-005` | [packages/ui/examples/vue3-css/src/main.ts:7](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/packages/ui/examples/vue3-css/src/main.ts#L7) | Unresolved argument of vue#createApp |
| 50 | `VUE-005` | [packages/ui/examples/vue3-tailwind/src/main.ts:7](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/9a3577b95158709b2e213c6cddb846e9c87b4b8e/packages/ui/examples/vue3-tailwind/src/main.ts#L7) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 1,225 | 0 | 0 |
| `graphql` | 14.7.0, 16.14.2 | 0 | 0 | 0 | 140 |
| `vue` | 2.6.10, 2.7.16, 3.5.48 | 0 | 26 | 2 | 62 |
| `jsonwebtoken` | 9.0.3 | 0 | 15 | 22 | 12 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 20 |
| `ioredis` | 6.2.0 | 0 | 10 | 0 | 9 |
| `helmet` | 9.0.0 | 0 | 1 | 14 | 0 |
| `@aws-sdk/client-s3` | 3.1194.0 | 0 | 6 | 4 | 3 |
| `express` | 5.3.0 | 0 | 11 | 2 | 0 |
| `nodemailer` | 10.6.8 | 0 | 2 | 6 | 0 |
| `@sentry/node` | 11.28.0 | 0 | 2 | 0 | 0 |
| `vite` | 7.3.1, 7.3.8, 8.4.4 | 0 | 0 | 0 | 1 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 0 |
| `nuxt` | 2.18.1, 4.7.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,298** | **50** | **247** |

<details>
<summary>Results by rule (100 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 0 | 0 | 1 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 0 | 1 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 1 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 1 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 0 | 0 | 1 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 0 | 0 | 1 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 0 | 0 | 1 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 0 | 0 | 1 |
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 0 | 1 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 0 | 0 | 1 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 2 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 3 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 3 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 2 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 45 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 45 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 45 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 0 | 0 | 1 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 1 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 1 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 1 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 1 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 1 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 1 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 1 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 1 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 1 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 1 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 1 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 1 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 1 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 3 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 3 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 3 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 3 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 4 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 3 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 1 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 1 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 1 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 1 | 2 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 29 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1,165 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 20 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`VUE-002`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/vue/src/index.ts#L106-L107) | 0 | 0 | 0 | 62 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 22 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x), `date-fns` 3.6.0 (rules cover 4.x), `graphql` 14.7.0, 16.14.2 (rules cover 17.x), `nuxt` 2.18.1 (rules cover 4.x), `vite` 7.3.1, 7.3.8 (rules cover 8.x), `vue` 2.6.10, 2.7.16 (rules cover 3.x).
- **No matching code.** The rules for `nuxt`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 251 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@as-integrations/express5`, `@aws-sdk/lib-storage`, `@axe-core/playwright`, `@babel/core`, `@babel/plugin-syntax-dynamic-import`, `@babel/preset-env`, `@babel/register`, `@babel/standalone`, `@badeball/cypress-cucumber-preprocessor`, `@csstools/postcss-global-data`, `@cucumber/cucumber`, `@cypress/webpack-preprocessor`, `@eslint/js`, `@faker-js/faker`, `@fontsource-variable/inter`, `@graphql-tools/load-files`, `@graphql-tools/merge`, `@graphql-tools/schema`, `@mapbox/mapbox-gl-geocoder`, `@nuxt/eslint`, `@nuxt/test-utils`, `@nuxtjs/apollo`, `@nuxtjs/axios`, `@nuxtjs/dotenv`, `@nuxtjs/i18n`, `@nuxtjs/pwa`, `@nuxtjs/sentry`, `@playwright/test`, `@size-limit/file`, `@storybook/addon-a11y`, `@storybook/addon-actions`, `@storybook/addon-docs`, `@storybook/addon-toolbars`, `@storybook/vue`, `@storybook/vue-webpack5`, `@storybook/vue3-vite`, `@tailwindcss/cli`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@testing-library/vue`, `@types/debug`, `@types/email-templates`, `@types/express`, `@types/jsonwebtoken`, `@types/lodash`, `@types/mime-types`, `@types/node`, `@types/node-fetch`, `@types/request`, `@types/slug`, `@types/validator`, `@types/ws`, `@vitejs/plugin-vue`, `@vitejs/plugin-vue2`, `@vitest/coverage-v8`, `@vue/cli-plugin-babel`, `@vue/cli-plugin-eslint`, `@vue/cli-plugin-unit-jest`, `@vue/cli-service`, `@vue/eslint-config-prettier`, `@vue/test-utils`, `@vue/vue2-jest`, `@vuepress/bundler-vite`, `accounting`, `ajv`, `apollo-cache-inmemory`, `apollo-client`, `apollo-link`, `async-validator`, `babel-core`, `babel-jest`, `babel-loader`, `babel-plugin-require-context-hook`, `babel-plugin-transform-require-context`, `bcryptjs`, `body-parser`, `cheerio`, `class-variance-authority`, `clipboard-copy`, `clone-deep`, `clsx`, `codemirror`, `cookie-universal-nuxt`, `core-js`, `cropperjs`, `cross-env`, `css-loader`, `cypress`, `cypress-network-idle`, `dataloader`, `debug`, `dot-prop`, `dotenv`, `email-templates`, `eslint`, `eslint-config-it4c`, `eslint-config-prettier`, `eslint-plugin-jest`, `eslint-plugin-jsdoc`, `eslint-plugin-playwright`, `eslint-plugin-prettier`, `eslint-plugin-storybook`, `eslint-plugin-vue`, `eslint-plugin-vuejs-accessibility`, `floating-vue`, `flush-promises`, `glob`, `globals`, `graphql-guard`, `graphql-middleware`, `graphql-redis-subscriptions`, `graphql-request`, `graphql-subscriptions`, `graphql-tag`, `graphql-upload`, `graphql-ws`, `happy-dom`, `http-server`, `identity-obj-proxy`, `intersection-observer`, `jest`, `jest-environment-jsdom`, `jest-serializer-vue`, `jsdom`, `languagedetect`, `linkify-html`, `linkify-it`, `linkifyjs`, `livekit-client`, `livekit-server-sdk`, `lodash`, `mapbox-gl`, `markdown-it`, `markdown-it-abbr`, `markdown-it-deflist`, `markdown-it-emoji`, `markdown-it-footnote`, `markdown-it-ins`, `markdown-it-katex`, `markdown-it-mark`, `markdown-it-sub`, `markdown-it-sup`, `markdown-it-task-lists`, `metascraper`, `metascraper-author`, `metascraper-date`, `metascraper-description`, `metascraper-image`, `metascraper-lang`, `metascraper-lang-detector`, `metascraper-logo`, `metascraper-publisher`, `metascraper-soundcloud`, `metascraper-title`, `metascraper-url`, `metascraper-video`, `metascraper-youtube`, `migrate`, `mime-types`, `minimatch`, `mock-socket`, `multiple-cucumber-html-reporter`, `mustache`, `mutation-observer`, `nanotar`, `neo4j-driver`, `node-fetch`, `node-polyfill-webpack-plugin`, `nodemailer-html-to-text`, `nodemon`, `npm-run-all`, `nuxt-dropzone`, `nuxt-env`, `nuxt-start`, `onchange`, `portal-vue`, `postcss`, `postcss-custom-media`, `postcss-loader`, `prettier`, `preview-email`, `prosemirror-model`, `prosemirror-state`, `prosemirror-view`, `publint`, `pug`, `raw-loader`, `rosie`, `sanitize-html`, `sass`, `sass-embedded`, `sass-loader`, `sharp`, `size-limit`, `slugify`, `spectaql`, `storybook`, `storybook-design-token`, `style-loader`, `subscriptions-transport-ws`, `tailwind-csstree`, `tailwind-merge`, `theo`, `tippy.js`, `tiptap`, `tiptap-extensions`, `trunc-html`, `tsc-alias`, `tslib`, `tslog`, `tsx`, `typescript`, `typescript-eslint`, `uuid`, `v-mapbox`, `v-tooltip`, `validator`, `vite-plugin-dts`, `vite-tsconfig-paths`, `vue-advanced-chat`, `vue-apollo`, `vue-cli-plugin-apollo`, `vue-click-outside`, `vue-demi`, `vue-docgen-api`, `vue-infinite-loading`, `vue-izitoast`, `vue-loader`, `vue-meta`, `vue-observe-visibility`, `vue-router`, `vue-scrollto`, `vue-svg-loader`, `vue-sweetalert-icons`, `vue-template-compiler`, `vue-tsc`, `vue-virtual-scroller`, `vue2-datepicker`, `vuep`, `vuepress`, `vuepress-plugin-search-pro`, `vuepress-theme-hope`, `vuex`, `vuex-i18n`, `webpack`, `webpack-bundle-analyzer`, `webpack-merge-and-include-globally`, `ws`, `xregexp`, `zxcvbn`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ocelot-Social-Community/Ocelot-Social.git
cd Ocelot-Social
git checkout 9a3577b95158709b2e213c6cddb846e9c87b4b8e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
