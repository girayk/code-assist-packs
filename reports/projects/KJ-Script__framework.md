# KJ-Script/framework

The scan reported no problems. 3 of the 22 checks stayed open.

| | |
|---|---|
| Project | [KJ-Script/framework](https://github.com/KJ-Script/framework), "A TypeScript Electron application built with Bun" |
| Commit | [`59535cc`](https://github.com/KJ-Script/framework/tree/59535cc328a63c48c9b34bf569124bc48f36f16b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 7 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 22 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **22** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KJ-Script__framework.csv](KJ-Script__framework.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PLAYWRIGHT-007` | [src/browser/Browser.ts:66](https://github.com/KJ-Script/framework/blob/59535cc328a63c48c9b34bf569124bc48f36f16b/src/browser/Browser.ts#L66) | Cannot verify playwright#firefox.launch devtools |
| 2 | `PLAYWRIGHT-007` | [src/browser/Browser.ts:69](https://github.com/KJ-Script/framework/blob/59535cc328a63c48c9b34bf569124bc48f36f16b/src/browser/Browser.ts#L69) | Cannot verify playwright#webkit.launch devtools |
| 3 | `PLAYWRIGHT-007` | [src/browser/Browser.ts:72](https://github.com/KJ-Script/framework/blob/59535cc328a63c48c9b34bf569124bc48f36f16b/src/browser/Browser.ts#L72) | Cannot verify playwright#chromium.launch devtools |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.67 | 0 | 0 | 0 | 14 |
| `playwright` | 1.53.1 | 0 | 4 | 3 | 0 |
| `ai` | 4.3.16 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **4** | **3** | **15** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 0 | 3 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 2 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 9 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 4.3.16 (rules cover 7.x), `zod` 3.25.67 (rules cover 4.x).
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/generative-ai`, `@types/bun`, `@types/electron`, `@types/node`, `cheerio`, `chromium-bidi`, `dotenv`, `electron`, `electron-builder`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KJ-Script/framework.git
cd framework
git checkout 59535cc328a63c48c9b34bf569124bc48f36f16b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
