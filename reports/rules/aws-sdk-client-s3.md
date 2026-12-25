# Rules for @aws-sdk/client-s3

This page shows the evidence for each of the 8 rules for `@aws-sdk/client-s3`. The rules were reviewed for release 3.1194.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`AWS-S3-001`](#aws-s3-001) | Warning | Catches known mistakes, decides in real code | 98 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`AWS-S3-002`](#aws-s3-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 30 of 30 |
| [`AWS-S3-003`](#aws-s3-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`AWS-S3-004`](#aws-s3-004) | Error | Catches known mistakes, decides in real code | 96 | 1,747 | 0 | 0 | 0 | 93 of 93 |
| [`AWS-S3-005`](#aws-s3-005) | Error | Catches known mistakes, decides in real code | 235 | 1,165 | 0 | 0 | 0 | 63 of 63 |
| [`AWS-S3-006`](#aws-s3-006) | Warning | Confirmed in real code | 439 | 0 | 1 | 0 | 0 | 12 of 12 |
| [`AWS-S3-007`](#aws-s3-007) | Warning | Confirmed in real code | 308 | 108 | 2 | 0 | 0 | 108 of 108 |
| [`AWS-S3-008`](#aws-s3-008) | Warning | Catches known mistakes, decides in real code | 2 | 108 | 0 | 0 | 0 | 18 of 18 |

## AWS-S3-001

@aws-sdk/client-s3 3.1194.0 declares engines.node ">=20.0.0" (clients/client-s3/package.json lines 80-82). The consuming project must install and run this client on a Node.js runtime the package supports, so its package.json engines.node range must overlap ">=20.0.0". ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 98 checks passed and 0 stayed open. The rule reached a decision in 94 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 1 of 1, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 1 of 1, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 1 of 1).

## AWS-S3-002

The AWS SDK for JavaScript v2 helper methods client.upload(), client.getSignedUrl() and client.getSignedUrlPromise() do not exist on the v3 S3Client or the aggregate S3 class (neither member is present in clients/client-s3/src/S3.ts or src/S3Client.ts); calling them fails at runtime with a TypeError because the property is undefined. ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L532-L555))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 30 of 30 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 10 of 10, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 10 of 10, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 10 of 10).

## AWS-S3-003

The v2 client method client.waitFor(state, params) does not exist on the v3 S3Client or S3 class; v3 exports standalone waiter functions (waitUntilBucketExists, waitUntilBucketNotExists, waitUntilObjectExists, waitUntilObjectNotExists) instead of waiter methods. ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L645-L670))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 4 of 4, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 4 of 4, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 4 of 4).

## AWS-S3-004

S3RestXmlProtocol.serializeRequest throws Error("No value provided for input HTTP label: Bucket.") whenever Bucket is falsy on a command that models Bucket as a required top-level member. An upstream integration test asserts this exact error for client.headBucket({}) through a real S3 client. ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 96 checks passed and 1,747 stayed open. The rule reached a decision in 18 repositories.
- **Known mistakes:** 93 of 93 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 31 of 31, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 31 of 31, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 31 of 31).

## AWS-S3-005

Every listed object command needs a Key. Without one, send() rejects with "No value provided for input HTTP label: Key." before any request leaves. ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 235 checks passed and 1,165 stayed open. The rule reached a decision in 64 repositories.
- **Known mistakes:** 63 of 63 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 21 of 21, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 21 of 21, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 21 of 21).

## AWS-S3-006

client.send(command) returns a Promise for the parsed command output; the client README consumes it with await (or .then) and wraps it in try/catch. An unawaited send discards both the parsed output and any S3ServiceException it rejects with. ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83))

- **Verdict:** Confirmed in real code.
- **Real code:** 439 checks passed and 0 stayed open. The rule reached a decision in 78 repositories.
- **Findings:** 1 right.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 4 of 4, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 4 of 4, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 4 of 4).

## AWS-S3-007

These AWS SDK v2 client configuration keys are not part of the v3 S3ClientConfig (none of them occurs in clients/client-s3/src, @aws-sdk/middleware-sdk-s3 or @aws-sdk/checksums). JavaScript callers get no error when they pass them, the options are simply never read, so path-style access, retry counts or HTTP options are silently not applied. ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235))

- **Verdict:** Confirmed in real code.
- **Real code:** 308 checks passed and 108 stayed open. The rule reached a decision in 161 repositories.
- **Findings:** 2 right.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 108 of 108 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 36 of 36, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 36 of 36, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 36 of 36).

## AWS-S3-008

When a retryStrategy is passed to the S3 client constructor, the maxAttempts and retryMode options are ignored because the strategy already carries the attempt count and backoff, per supplemental-docs/CLIENTS.md. Setting both configures a value that never takes effect. ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 108 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 18 of 18 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 3.1119.0: 6 of 6, [outsideris/citizen](https://github.com/outsideris/citizen/tree/6061a2531b9de45471a607c9d89536668838d1c9) with release 3.503.1: 6 of 6, [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) with release 3.1195.0: 6 of 6).

Every finding with its verdict is listed in [aws-sdk-client-s3.csv](aws-sdk-client-s3.csv).

[All rules](../rules.md)
