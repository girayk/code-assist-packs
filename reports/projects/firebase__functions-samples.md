# firebase/functions-samples

The scan reported no problems. 5 of the 87 checks stayed open.

| | |
|---|---|
| Project | [firebase/functions-samples](https://github.com/firebase/functions-samples), "Samples for Cloud Functions for Firebase" |
| Commit | [`0b79cb3`](https://github.com/firebase/functions-samples/tree/0b79cb3ea689504a2b00c71032f01312b3390d6d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 125 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 87 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 52 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **87** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [firebase__functions-samples.csv](firebase__functions-samples.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-004` | [Node-1st-gen/template-handlebars/functions/index.js:27](https://github.com/firebase/functions-samples/blob/0b79cb3ea689504a2b00c71032f01312b3390d6d/Node-1st-gen/template-handlebars/functions/index.js#L27) | Unresolved argument of express#default |
| 2 | `EXPRESS-007` | [Node-1st-gen/authenticated-json-api/functions/index.js:148](https://github.com/firebase/functions-samples/blob/0b79cb3ea689504a2b00c71032f01312b3390d6d/Node-1st-gen/authenticated-json-api/functions/index.js#L148) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [Node-1st-gen/image-maker/functions/index.js:31](https://github.com/firebase/functions-samples/blob/0b79cb3ea689504a2b00c71032f01312b3390d6d/Node-1st-gen/image-maker/functions/index.js#L31) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [Node-1st-gen/image-maker/functions/index.js:62](https://github.com/firebase/functions-samples/blob/0b79cb3ea689504a2b00c71032f01312b3390d6d/Node-1st-gen/image-maker/functions/index.js#L62) | A condition decides whether express#default runs |
| 5 | `EXPRESS-022` | [Node-1st-gen/okta-auth/functions/index.js:99](https://github.com/firebase/functions-samples/blob/0b79cb3ea689504a2b00c71032f01312b3390d6d/Node-1st-gen/okta-auth/functions/index.js#L99) | Unresolved argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 32 | 5 | 8 |
| `cors` | 2.8.6 | 0 | 14 | 0 | 6 |
| `resend` | 4.8.0 | 0 | 0 | 0 | 10 |
| `stripe` | 22.6.2 | 0 | 0 | 0 | 6 |
| `cookie-parser` | 1.4.7 | 0 | 4 | 0 | 0 |
| `hono` | 5.0.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **52** | **5** | **30** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 4 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 8 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 6 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 6 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 7 | 0 | 0 |
| [`EXPRESS-004`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L294-L297) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 5 | 3 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 6 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 12 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 0 | 0 | 4 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 0 | 4 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 0 | 1 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `resend` 4.8.0 (rules cover 6.x), `stripe` 22.6.2 (rules cover 23.x).
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/runtime`, `@elastic/elasticsearch`, `@genkit-ai/googleai`, `@google-cloud/bigquery`, `@google-cloud/firestore`, `@google-cloud/language`, `@google-cloud/logging`, `@google-cloud/opentelemetry-cloud-trace-exporter`, `@google-cloud/opentelemetry-cloud-trace-propagator`, `@google-cloud/storage`, `@google-cloud/translate`, `@google-cloud/vertexai`, `@google-cloud/vision`, `@hono/node-server`, `@jest/globals`, `@okta/jwt-verifier`, `@okta/oidc-middleware`, `@opentelemetry/api`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-grpc`, `@opentelemetry/instrumentation-http`, `@opentelemetry/resource-detector-gcp`, `@opentelemetry/sdk-node`, `@types/jest`, `@types/marked`, `@types/mocha`, `@types/node`, `algoliasearch`, `bad-words`, `canvas`, `chai`, `child-process-promise`, `dotenv`, `es6-promise-pool`, `express-handlebars`, `ffmpeg-static`, `firebase`, `firebase-admin`, `firebase-functions`, `firebase-functions-test`, `fluent-ffmpeg`, `formdata-polyfill`, `genkit`, `google-auth-library`, `googleapis`, `handlebars`, `jest`, `json-diff`, `marked`, `mocha`, `moment`, `opentelemetry-instrumentation-express`, `oxfmt`, `oxlint`, `pnpm`, `secure-compare`, `sharp`, `sinon`, `spotify-web-api-node`, `ts-jest`, `typescript`, `typesense`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/firebase/functions-samples.git
cd functions-samples
git checkout 0b79cb3ea689504a2b00c71032f01312b3390d6d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
