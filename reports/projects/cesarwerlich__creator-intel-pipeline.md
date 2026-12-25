# cesarwerlich/creator-intel-pipeline

The scan reported no problems. 4 of the 17 checks stayed open.

| | |
|---|---|
| Project | [cesarwerlich/creator-intel-pipeline](https://github.com/cesarwerlich/creator-intel-pipeline), "Creator intelligence and data-ingestion pipeline. Connects to subreddits, Discord communities, and Skool learning bootcamps to extract workflows, visual benchmark configurations, and monetization insi" |
| Commit | [`1cad287`](https://github.com/cesarwerlich/creator-intel-pipeline/tree/1cad287b292e3b3807048ddd74d125d45191e6ed) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cesarwerlich__creator-intel-pipeline.csv](cesarwerlich__creator-intel-pipeline.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PLAYWRIGHT-007` | [src/scripts/ingest-playwright.ts:100](https://github.com/cesarwerlich/creator-intel-pipeline/blob/1cad287b292e3b3807048ddd74d125d45191e6ed/src/scripts/ingest-playwright.ts#L100) | A condition decides whether playwright#chromium.launch runs |
| 2 | `PLAYWRIGHT-007` | [src/scripts/ingest-playwright.ts:105](https://github.com/cesarwerlich/creator-intel-pipeline/blob/1cad287b292e3b3807048ddd74d125d45191e6ed/src/scripts/ingest-playwright.ts#L105) | A condition decides whether playwright#chromium.launch runs |
| 3 | `SUPABASE-002` | [src/db.ts:29](https://github.com/cesarwerlich/creator-intel-pipeline/blob/1cad287b292e3b3807048ddd74d125d45191e6ed/src/db.ts#L29) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-003` | [src/db.ts:29](https://github.com/cesarwerlich/creator-intel-pipeline/blob/1cad287b292e3b3807048ddd74d125d45191e6ed/src/db.ts#L29) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `playwright` | 1.60.0 | 0 | 6 | 2 | 0 |
| `@supabase/supabase-js` | 2.106.2 | 0 | 2 | 2 | 0 |
| `axios` | 1.16.1 | 0 | 3 | 0 | 1 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **11** | **4** | **2** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 0 | 2 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 3 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x).
- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `dotenv`, `input`, `prisma`, `telegram`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cesarwerlich/creator-intel-pipeline.git
cd creator-intel-pipeline
git checkout 1cad287b292e3b3807048ddd74d125d45191e6ed
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
