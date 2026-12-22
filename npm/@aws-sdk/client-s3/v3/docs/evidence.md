# Evidence ledger — `@aws-sdk/client-s3` 3.1194.0

Pinned upstream commit: `4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae` (tag `v3.1194.0`) of
`aws/aws-sdk-js-v3`. Every citation below is either a pinned GitHub blob at that commit with
an in-range line anchor or an archived official AWS documentation page.

## 1. Deterministic rule ledger

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `AWS-S3-001` (manifest, advisory) | [clients/client-s3/package.json#L80-L82](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | n/a (manifest rule) | `"engines": { "node": ">=20.0.0" }` is lines 80-82 of the published package manifest; `manifest.json` of the archive reports the same value, and the pack's `compatibility.range` is `">=20.0.0"`. |
| `AWS-S3-002` (selector `instance` + `prohibit`, blocking) | [UPGRADING.md#L532-L555](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L532-L555) | n/a (`prohibit` of removed symbols) | v2's `S3.upload()` maps to `@aws-sdk/lib-storage` `Upload`, and v2's `getSignedUrl()` / `getSignedUrlPromise()` map to `@aws-sdk/s3-request-presigner`. Neither `upload`, `getSignedUrl` nor `getSignedUrlPromise` occurs anywhere in `clients/client-s3/src/S3.ts` (356 method declarations) or `clients/client-s3/src/S3Client.ts`. |
| `AWS-S3-003` (selector `instance` + `prohibit`, blocking) | [UPGRADING.md#L645-L670](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L645-L670) | n/a (`prohibit` of removed symbols) | The Waiters section documents the move from `waitFor("bucketExists")` to the imported waiter `waitUntilBucketExists`. `waitFor` does not occur in `clients/client-s3/src/S3.ts` or `S3Client.ts`; the package exports exactly four waiters (`waitUntilBucketExists`, `waitUntilBucketNotExists`, `waitUntilObjectExists`, `waitUntilObjectNotExists`). |
| `AWS-S3-004` (selector `new` + `checks` on `Bucket`, blocking) | [packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | [packages-internal/middleware-sdk-s3/src/middleware-sdk-s3.integ.spec.ts#L99-L128](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/middleware-sdk-s3.integ.spec.ts#L99-L128) | `serializeRequest` throws `new Error("No value provided for input HTTP label: Bucket.")` when `!(input as any).Bucket && memberNs.getMergedTraits().httpLabel` for a required top-level member. The integration test drives a real `new S3({...})` client with `client.headBucket({})` and asserts `expect(err).toEqual(new Error("No value provided for input HTTP label: Bucket."))`. Because the guard is a falsy check, `nonEmptyString` on `Bucket` matches the throw condition exactly. |
| `AWS-S3-005` (selector `new` + `checks` on `Key`, blocking) | [clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | none in this repo | `GetObjectRequest$` declares members `[_B, _K, ...]` with required-member count `2`; the operation route is `/GET /{Key+}`, so `Key` is the path label of every object command listed in the selector. The generated TS types mark `Key: string | undefined` (non-optional) in `GetObjectRequest` (models_0.ts line 9064). The HTTP-label check for path labels is implemented in `@smithy/core/protocols`, outside the pinned repository. All 20 listed commands were sent without a key with the published release and rejected before a request left. |
| `AWS-S3-006` (selector `instance` + `requireAwait` on `send`, **advisory**) | [clients/client-s3/README.md#L68-L83](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | none | The README's "Async/await" section consumes `client.send(command)` with `await` inside `try/catch` and its "Promises" section with `.then`. No upstream test asserts a failure for an unawaited send, so the rule is advisory. `S3Client.destroy()` is declared `destroy(): void` (S3Client.ts lines 1008-1010), so `destroy` is deliberately excluded from `requireAwait`. |
| `AWS-S3-007` (selector `new` + `checks` `absent`, **advisory**) | [UPGRADING.md#L17-L235](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | none | The Client Constructors index maps v2 options to v3: `maxRetries` -> `maxAttempts`, `s3BucketEndpoint` -> `bucketEndpoint`, `s3ForcePathStyle` -> `forcePathStyle`, `s3UseArnRegion` -> `useArnRegion`; `signatureVersion`, `signatureCache`, `s3UsEast1RegionalEndpoint`, `convertResponseTypes`, `correctClockSkew`, `hostPrefixEnabled`, `endpointDiscoveryEnabled` are listed as deprecated/removed. A token scan of `clients/client-s3/src`, `packages-internal/middleware-sdk-s3/src` and `packages-internal/checksums/src` finds **0** files mentioning any of the twelve keys in the rule, while `forcePathStyle`, `bucketEndpoint`, `useArnRegion`, `maxAttempts`, `retryMode`, `systemClockOffset` and `useGlobalEndpoint` are present. |
| `AWS-S3-008` (selector `new` + `checks` `absent` on `maxAttempts`/`retryMode` with `when: { field: "retryStrategy", present: true }`, **advisory**) | [supplemental-docs/CLIENTS.md#L504-L506](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | none | "when specifying a `retryStrategy`, the values for `retryMode` and `maxAttempts` will be ignored, since the `retryStrategy` contains values for those two concepts." Documented behavior, no throw, hence advisory. The `when` guard keeps the valid `{ maxAttempts, retryMode }` pair unflagged, and `present` (rather than `truthy`) lets the check see a non-literal `retryStrategy` variable too. |

Rule counts: **8 rules = 1 manifest + 7 selectors; 4 blocking (002-005) and 4 advisory (001, 006-008)**.

## 2. Manual verification notes

What was read or grepped in the pinned tree for each claim (all commands scoped to
`clients/client-s3`, `packages-internal/middleware-sdk-s3`, `packages-internal/checksums`,
`packages/s3-request-presigner`, `lib/lib-storage` or `supplemental-docs`; never a recursive
grep over the whole 53k-file repo).

* `AWS-S3-001` — `clients/client-s3/package.json` is 84 lines; lines 80-82 are
  `"engines": { "node": ">=20.0.0" }`. The archive `manifest.json` reports the same
  `engines.node`.
* `AWS-S3-002` / `AWS-S3-003` — grepped `clients/client-s3/src/S3.ts` and `src/S3Client.ts`
  for `upload`, `getSignedUrl`, `getSignedUrlPromise`, `waitFor`: no matches. `S3.ts` contains
  356 `name(` method declarations (one per operation, plus `waitUntil*` and paginators, all
  inherited operations present) and `src/waiters/` exports only the four `waitUntil*`
  functions. `UPGRADING.md` sections "S3 Multipart Upload" (532-541), "S3 Presigned URL"
  (542-555) and "Waiters" (645-670) document the replacements.
* `AWS-S3-004` — read `S3RestXmlProtocol.ts` (57 lines) end to end: the class extends
  `AwsRestXmlProtocol`, calls `super.serializeRequest`, then walks `ns.structIterator()` up to
  `staticStructureSchema[6]` (the required-member count) and throws when the member is named
  `Bucket`, the input value is falsy and the merged trait `httpLabel` is set. Scripted a read
  of every `*Request$` structure in `clients/client-s3/src/schemas/schemas_0.ts`: for the 30
  commands in the selector the first member is `Bucket` and the required-member count is >= 1.
  Confirmed the paired integration test in `middleware-sdk-s3.integ.spec.ts` (lines 99-128)
  and the unit test in `submodules/s3/protocol/S3RestXmlProtocol.spec.ts` (lines 35-60).
* `AWS-S3-005` — the same schema scan lists 31 object commands whose required prefix contains
  `Key`; 20 of them are in the selector. `models_0.ts` line 9064 declares
  `Key: string | undefined` inside `GetObjectRequest`.
* `AWS-S3-006` — read `clients/client-s3/README.md` lines 51-165 (usage, async/await, promises,
  aggregated client, troubleshooting) and `S3Client.ts` lines 950-1010 (class, constructor,
  `destroy(): void`).
* `AWS-S3-007` — for each of the twelve v2 keys, a token grep across
  `clients/client-s3/src`, `packages-internal/middleware-sdk-s3/src` and
  `packages-internal/checksums/src` returned 0 files. The same scan returns matches for
  `systemClockOffset`, `forcePathStyle`, `bucketEndpoint`, `useAccelerateEndpoint`,
  `useGlobalEndpoint`, `requestStreamBufferSize`, so those were deliberately left out of the
  rule.
* `AWS-S3-008` — read `supplemental-docs/CLIENTS.md` lines 496-617 (retry strategy, retryMode,
  clock skew) and `clients/client-s3/src/S3Client.ts` lines 831-842 (`maxAttempts`,
  `retryMode`).

Additional reads that feed the best practices and `sdk-contracts.md`: `src/index.ts` (export
surface), `src/runtimeConfig.ts` / `runtimeConfig.shared.ts`, `src/auth/httpAuthSchemeProvider.ts`,
`src/models/errors.ts`, `src/models/S3ServiceException.ts`, `src/pagination/*`,
`src/waiters/*`, `test/unit/S3.spec.ts`, `packages-internal/credential-provider-node/README.md`,
`packages-internal/checksums/src/submodules/flexible-checksums/*`,
`packages-internal/middleware-sdk-s3/src/submodules/s3/*`,
`packages/s3-request-presigner/README.md` + `src/presigner.ts`, `lib/lib-storage/README.md`,
`supplemental-docs/CLIENTS.md`, `ERROR_HANDLING.md`, `EFFECTIVE_PRACTICES.md`, `UPGRADING.md`.

## 3. Engine gaps / deliberate omissions

Contracts that were verified in the pinned tree but deliberately **not** encoded as rules:

| Contract | Why it is not a rule |
| --- | --- |
| `new S3Client({})` needs no `region` or `credentials` option (runtimeConfig falls back to `loadNodeConfig(NODE_REGION_CONFIG_OPTIONS)` and `credentialDefaultProvider`, environment/profile/SSO/web-identity/IMDS chain) | A required-field rule would be a false positive for every environment that resolves them ambiently. Encoded as best practices `AWS-S3-BP-006` and `AWS-S3-BP-009`. |
| Missing region fails at send time with `Error: expected 'region' to be configured for 'aws.auth#sigv4'` (`src/auth/httpAuthSchemeProvider.ts` lines 120-130) | The condition depends on runtime environment variables and the shared config file, not on source syntax; no AST test can decide it, and a source-level "region must be set" rule would fire on valid ambient configurations. Best practice `AWS-S3-BP-006` plus a row in `sdk-contracts.md`. |
| `Bucket` containing `/` throws `InvalidBucketName` (`validate-bucket-name.ts` lines 21-34, integration test lines 8-33) | The available `checks`/`argumentContract` test kinds cannot express "string contains a slash and is not an ARN". Blocking it with `nonEmptyString` would be the wrong condition; a substring rule would need an engine feature that does not exist. Left as a contract row and best practice `AWS-S3-BP-041`. |
| Missing `Key` produces the HTTP-label serialization error | See `AWS-S3-005`: blocks. The throw lives in `@smithy/core/protocols` (outside the pinned repo) and no test in this repo asserts the `Key` message, so it was run with the published release. |
| `CopyObject` / `UploadPartCopy` / `CompleteMultipartUpload` throw `Error("S3 aborted request")` (name `InternalError`, `$metadata.httpStatusCode = 503`) on a 200 response with an empty body, and a 200 body ending in `</Error>` is rewritten to 503 | The trigger is a malformed server response, not an argument shape; no selector shape can see it. Documented in best practice `AWS-S3-BP-038` and in `sdk-contracts.md`. |
| `PutObject` with a stream of unknown length rejects with a `TypeError`, or with `requestChecksumCalculation: "WHEN_REQUIRED"` logs "Are you using a Stream of unknown length as the Body of a PutObject request? Consider using Upload instead from @aws-sdk/lib-storage." (`middleware-sdk-s3.integ.spec.ts` lines 36-65) | The failure depends on a value the AST cannot type (a stream) and only when `ContentLength` is absent. Best practice `AWS-S3-BP-019`. |
| `send()` requires a Command instance; `client.config` mutation throws `TypeError: config.region is not a function` | The Command check happens inside `@smithy/core` client code that is not in this repo; the `config` mutation is a runtime assignment-typing issue, and a `checks: expected function` on an argument that is not an object literal risks false positives. Best practices `AWS-S3-BP-002` and `AWS-S3-BP-004`. |
| `forcePathStyle` + `useAccelerateEndpoint` combination, `Bucket` ARN + accelerate errors (`bucketHostname.spec.ts` throws "Accelerate endpoint is not supported when bucket is an ARN") | Those errors are produced by the legacy `bucketHostname` helper whose tests act on a different surface (ARN parsing of the Bucket value), not on option exclusivity in the constructor; encoding an `exclusiveKeys` rule would flag valid S3-compatible configurations such as path style + accelerate-disabled setups. Listed in `sdk-contracts.md` instead. |
| Presigned URL helpers (`getSignedUrl`) | `@aws-sdk/s3-request-presigner` is a separate package and `requires` must stay `{}`, so no selector can resolve its origin from this pack. Covered by best practices `AWS-S3-BP-027` to `AWS-S3-BP-030`. |
| `Upload` from `@aws-sdk/lib-storage` (`upload.done()` must be awaited) | Different package, same reason: out of this pack's dependency scope. Covered by `AWS-S3-BP-015` to `AWS-S3-BP-019`. |
| `allowedKeys` on `S3ClientConfig` | An allow-list of constructor keys would fire on every newly added SDK option and on options inherited from `@smithy/*` types; rejected as an unacceptable false-positive risk. |

## 4. Best-practices coverage summary

* **41 best practices**, 100% carrying all 13 required fields; 32 of the 41 also carry a
  `sources` array of 1-3 supporting citations.
* Topics: `core` 8, `client-and-credentials` 6, `uploads-and-multipart` 6,
  `downloads-and-streams` 6, `presigned-urls-and-cors` 5, `security-and-encryption` 5,
  `errors-and-retries` 5.
* Severity mix: `must` 7, `should` 28, `avoid` 3, `info` 3.
* Example languages: 37 `ts` and 4 `json`. The four JSON examples are the `package.json`
  dependency block (`AWS-S3-BP-005`), the `AbortIncompleteMultipartUpload` lifecycle rule
  (`AWS-S3-BP-017`), the `s3:signatureAge` bucket policy (`AWS-S3-BP-029`) and the
  least-privilege IAM policy (`AWS-S3-BP-034`). No Java, Python, Go, C#, Ruby or PHP snippets
  from the S3 User Guide were copied into any `example`; service-side rules are expressed as
  JSON policies or TypeScript SDK calls.

Primary sources used for the best practices:

| Source family | Examples of what it supports |
| --- | --- |
| `supplemental-docs/EFFECTIVE_PRACTICES.md` (#L33-L72, #L74-L184, #L185-L248, #L250-L276) | client reuse, `client.config` immutability, streaming responses, cross-region socket timeouts |
| `supplemental-docs/CLIENTS.md` (#L78-L99, #L101-L151, #L496-L530, #L504-L506, #L596-L616, #L935-L949, #L968-L980) | region/credentials, inner-client region, retry options, clock skew, `followRegionRedirects`, bucket endpoint |
| `supplemental-docs/ERROR_HANDLING.md` (#L3-L36, #L58-L77, #L78-L139, #L140-L172) | version alignment, modeled vs unmodeled errors, `S3ServiceException` branching, `$responseBodyText` |
| `clients/client-s3/README.md` (#L51-L66, #L68-L83, #L103-L141) | usage, async/await, aggregated `S3` class |
| `clients/client-s3/src/**` (S3Client.ts, runtimeConfig.ts, auth/httpAuthSchemeProvider.ts, models/errors.ts, models/*, schemas/schemas_0.ts, pagination/*, waiters/*, commands/PutBucketCorsCommand.ts, test/unit/S3.spec.ts) | option defaults, error classes, required members, paginator/waiter signatures, CORS rule semantics, throw-on-200 |
| `packages-internal/middleware-sdk-s3/**` | `S3InputConfig`, `S3RestXmlProtocol`, `InvalidBucketName`, `throw200Exceptions`, region redirect, integration tests |
| `packages-internal/checksums/src/submodules/flexible-checksums/**` | `requestChecksumCalculation` / `responseChecksumValidation` defaults, CRC32 default algorithm |
| `packages-internal/credential-provider-node/README.md`, `lib/lib-storage/README.md`, `packages/s3-request-presigner/README.md` + `src/presigner.ts` | default provider chain and IRSA, `Upload` options, `getSignedUrl` options and 900 s default |
| Archived S3 User Guide pages | `using-presigned-url`, `mpuoverview`, `conditional-writes`, `conditional-reads`, `download-objects`, `listingkeysusingapis`, `bucket-encryption`, `serv-side-encryption`, `UsingKMSEncryption`, `bucket-key`, `configuring-bucket-key`, `Versioning`, `object-lock`, `security`, `data-protection`, `granting-public-access`, `about-object-ownership`, `bucket-policies`, `VirtualHosting`, `UsingMetadata`, `Quotas`, `object-lifecycle-mgmt`, `CopyingObjectsMPUapi`, `copy-object`, `ListingKeysUsingAPIs` |
