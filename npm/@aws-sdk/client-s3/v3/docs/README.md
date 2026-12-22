# aws-sdk-client-s3 — offline code-assist pack

| | |
| --- | --- |
| Pack name | `aws-sdk-client-s3` |
| Dependency | `@aws-sdk/client-s3` |
| Pinned version | `3.1194.0` |
| Upstream repo | `aws/aws-sdk-js-v3` (repository directory `clients/client-s3`) |
| Pinned commit | `4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae` (annotated tag `v3.1194.0`) |
| Additional pinned release | [3.1189.0](../releases/3.1189.0.json), all four blocking rules were run with it |
| Published engines | `node >=20.0.0` |
| Rules | 8 deterministic rules (4 blocking, 4 advisory) |
| Best practices | 41 entries across 7 topics |
| Requires | `{}` (nothing) |

## What this pack is

`@aws-sdk/client-s3` is the AWS SDK for JavaScript v3 S3 client: one modular package that
exports `S3Client` (the bare-bones client), the aggregate `S3` class, one Command class per
S3 API operation (for example `GetObjectCommand`, `PutObjectCommand`,
`CompleteMultipartUploadCommand`), the modeled exception classes, waiters and paginators.
This pack teaches an AI coding agent the v3 contracts that are easy to get wrong: commands
are objects passed to `client.send(...)`, `new S3Client({})` resolves region and credentials
from the ambient chain instead of requiring them inline, `GetObject` returns a stream that
must be consumed, v2 helpers such as `upload()` / `getSignedUrl()` / `waitFor()` no longer
exist, and multipart upload, checksums, presigning, CORS, encryption and error handling each
have their own shape. All citations point into the pinned upstream commit or into the
archived official AWS documentation.

## Deterministic rules

4 blocking rules (allowed to fail a build) and 4 advisory rules (surfaced as suggestions).

| Rule | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| `AWS-S3-001` | manifest `engines.node` | no (advisory) | `@aws-sdk/client-s3` 3.1194.0 declares `engines.node >=20.0.0` (clients/client-s3/package.json#L80-L82); the consumer `package.json` `engines.node` range must overlap it. |
| `AWS-S3-002` | selector `instance` + `prohibit` | yes | `client.upload()`, `client.getSignedUrl()` and `client.getSignedUrlPromise()` do not exist on the v3 `S3Client` / `S3` classes; use `Upload` from `@aws-sdk/lib-storage` and `getSignedUrl` from `@aws-sdk/s3-request-presigner`. |
| `AWS-S3-003` | selector `instance` + `prohibit` | yes | The v2 waiter method `client.waitFor()` does not exist on the v3 client; use the exported `waitUntilBucketExists` / `waitUntilBucketNotExists` / `waitUntilObjectExists` / `waitUntilObjectNotExists` functions. |
| `AWS-S3-004` | selector `new` + `checks` (field `Bucket`) | yes | For 30 S3 commands that model `Bucket` as a required top-level member, `Bucket` must be a non-empty string; otherwise `S3RestXmlProtocol.serializeRequest` throws `No value provided for input HTTP label: Bucket.` (paired upstream integration test). |
| `AWS-S3-005` | selector `new` + `checks` (field `Key`) | yes | For 20 object commands, `Key` is part of the required-member prefix and the `{Key+}` path label; a missing key rejects. The label check in `@smithy/core/protocols` rejects before a request leaves; an empty string is sent. |
| `AWS-S3-006` | selector `instance` + `requireAwait` (`send`) | no (advisory) | `client.send(command)` returns a Promise for the parsed output; an unawaited send discards the output and any `S3ServiceException` rejection. `destroy()` is synchronous in v3 and is deliberately not covered. |
| `AWS-S3-007` | selector `new` + `checks` (v2 config keys `absent`) | no (advisory) | Twelve v2 client options (`s3ForcePathStyle`, `s3BucketEndpoint`, `s3UseArnRegion`, `maxRetries`, `signatureVersion`, `httpOptions`, `computeChecksums`, `sslEnabled`, `convertResponseTypes`, `correctClockSkew`, `hostPrefixEnabled`, `endpointDiscoveryEnabled`) are not part of the v3 `S3ClientConfig` and are silently never read. |
| `AWS-S3-008` | selector `new` + `checks` (`absent` on `maxAttempts`/`retryMode` when `retryStrategy` is set) | no (advisory) | `retryStrategy` makes `maxAttempts` / `retryMode` ignored: passing them together configures values that never take effect. |

Rule details, paired tests and the verification method for each rule are in
[`evidence.md`](./evidence.md).

## Best practices

41 entries, each with all 13 required fields (`id`, `topic`, `title`, `appliesTo`,
`severity`, `when`, `guidance`, `avoid`, `prefer`, `checklist`, `example`, `exampleLang`,
`source`, plus `sources` where extra support is useful).

| Topic | Entries | IDs |
| --- | --- | --- |
| `core` | 8 | `AWS-S3-BP-001` … `AWS-S3-BP-008` |
| `client-and-credentials` | 6 | `AWS-S3-BP-009` … `AWS-S3-BP-014` |
| `uploads-and-multipart` | 6 | `AWS-S3-BP-015` … `AWS-S3-BP-020` |
| `downloads-and-streams` | 6 | `AWS-S3-BP-021` … `AWS-S3-BP-026` |
| `presigned-urls-and-cors` | 5 | `AWS-S3-BP-027` … `AWS-S3-BP-031` |
| `security-and-encryption` | 5 | `AWS-S3-BP-032` … `AWS-S3-BP-036` |
| `errors-and-retries` | 5 | `AWS-S3-BP-037` … `AWS-S3-BP-041` |

Topic totals: 8 + 6 + 6 + 6 + 5 + 5 + 5 = **41**.

### How `core` renders

`renderGuide(pack)` renders the deterministic rules (all 8 rule IDs) and then inlines the
8 `core` practices (`AWS-S3-BP-001` … `AWS-S3-BP-008`) in the main guide body, followed by a
topic index. The remaining six topics are rendered separately by `renderTopicGuides(pack)`
into one guide per topic slug, and the main guide links to them by slug
(`client-and-credentials`, `uploads-and-multipart`, `downloads-and-streams`,
`presigned-urls-and-cors`, `security-and-encryption`, `errors-and-retries`). An agent that
reads only the inline guide still gets client reuse, `client.config` immutability, stream
consumption, `send(new XCommand(...))` vs the aggregate `S3` class, version alignment, region
resolution, Node socket timeouts and paginators/waiters.

Examples are TypeScript for the AWS SDK v3 for JavaScript (`S3Client`, `*Command`,
`@aws-sdk/lib-storage` `Upload`, `@aws-sdk/s3-request-presigner` `getSignedUrl`,
`@aws-sdk/credential-providers` factories) or JSON for bucket policies, CORS configuration,
lifecycle rules, IAM policies and `package.json` dependency blocks. No Java, Python, Go, C#,
Ruby or PHP snippets are carried over from the S3 User Guide.

## Files in this pack

| File | Purpose |
| --- | --- |
| `pack.json` | Machine-readable pack: manifest declaration, 7 selectors (8 rules), 27 evidence URLs and the 41 best practices. |
| `docs/README.md` | This overview. |
| `docs/evidence.md` | Evidence ledger per rule, manual verification notes, deliberate omissions, best-practice coverage. |
| `docs/sdk-contracts.md` | Engine-independent inventory of 75 runtime/API/behavior contracts found in the pinned tree. |

## Related packages used by the guidance (not dependencies of this pack)

- `@aws-sdk/lib-storage` — `Upload` for multipart uploads and unknown-length streams.
- `@aws-sdk/s3-request-presigner` — `getSignedUrl` for presigned URLs.
- `@aws-sdk/credential-providers` — `fromNodeProviderChain`, `fromTemporaryCredentials`, `fromIni`, `fromSSO`, `fromCognitoIdentity`.
- `@aws-sdk/config/retryStrategy` — `StandardRetryStrategy`, `AdaptiveRetryStrategy`, `ConfiguredRetryStrategy`.

The pack keeps `requires: {}` so that only `@aws-sdk/client-s3` is resolved by the engine.
