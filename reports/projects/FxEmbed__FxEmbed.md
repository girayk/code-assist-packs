# FxEmbed/FxEmbed

The scan reported no problems. 4 of the 135 checks stayed open.

| | |
|---|---|
| Project | [FxEmbed/FxEmbed](https://github.com/FxEmbed/FxEmbed), "Embed X/Twitter and Bluesky videos, polls, and more on Discord and Telegram" |
| Commit | [`d07ac30`](https://github.com/FxEmbed/FxEmbed/tree/d07ac3095be1a342a2b702f82de45ea6ca2f9388) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 356 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 135 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 124 | The rule does not concern this place or the installed version |
| **Total** | **135** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FxEmbed__FxEmbed.csv](FxEmbed__FxEmbed.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [tools/credential-tools.mjs:190](https://github.com/FxEmbed/FxEmbed/blob/d07ac3095be1a342a2b702f82de45ea6ca2f9388/tools/credential-tools.mjs#L190) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [tools/credential-tools.mjs:199](https://github.com/FxEmbed/FxEmbed/blob/d07ac3095be1a342a2b702f82de45ea6ca2f9388/tools/credential-tools.mjs#L199) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-005` | [tools/credential-tools.mjs:190](https://github.com/FxEmbed/FxEmbed/blob/d07ac3095be1a342a2b702f82de45ea6ca2f9388/tools/credential-tools.mjs#L190) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 4 | `AWS-S3-005` | [tools/credential-tools.mjs:199](https://github.com/FxEmbed/FxEmbed/blob/d07ac3095be1a342a2b702f82de45ea6ca2f9388/tools/credential-tools.mjs#L199) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.12 | 0 | 0 | 0 | 123 |
| `@aws-sdk/client-s3` | 3.1192.0 | 0 | 2 | 4 | 1 |
| `astro` | 7.4.14 | 0 | 3 | 0 | 0 |
| `i18next` | 27.2.13 | 0 | 2 | 0 | 0 |
| `hono` | 4.13.27 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **4** | **124** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 77 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 36 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.27 (rules cover 5.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/starlight`, `@aws-sdk/s3-request-presigner`, `@cloudflare/vitest-pool-workers`, `@cloudflare/workers-types`, `@eslint/js`, `@hono/sentry`, `@hono/zod-openapi`, `@microsoft/eslint-formatter-sarif`, `@sentry/esbuild-plugin`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `dotenv`, `entities`, `eslint`, `eslint-config-prettier`, `eslint-config-typescript`, `eslint-plugin-optimize-regex`, `eslint-plugin-prettier`, `globals`, `i18next-icu`, `prettier`, `starlight-openapi`, `ts-loader`, `tsx`, `typescript`, `typescript-eslint`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FxEmbed/FxEmbed.git
cd FxEmbed
git checkout d07ac3095be1a342a2b702f82de45ea6ca2f9388
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
