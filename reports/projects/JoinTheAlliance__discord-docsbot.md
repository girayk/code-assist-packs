# JoinTheAlliance/discord-docsbot

The scan reported no problems. 2 of the 4 checks stayed open.

| | |
|---|---|
| Project | [JoinTheAlliance/discord-docsbot](https://github.com/JoinTheAlliance/discord-docsbot), "A-Frame Helpbot" |
| Commit | [`093d31a`](https://github.com/JoinTheAlliance/discord-docsbot/tree/093d31a4365c7a36bb03605b13839900f0eaf625) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JoinTheAlliance__discord-docsbot.csv](JoinTheAlliance__discord-docsbot.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [src/supabaseHelperFunctions.ts:13](https://github.com/JoinTheAlliance/discord-docsbot/blob/093d31a4365c7a36bb03605b13839900f0eaf625/src/supabaseHelperFunctions.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-003` | [src/supabaseHelperFunctions.ts:13](https://github.com/JoinTheAlliance/discord-docsbot/blob/093d31a4365c7a36bb03605b13839900f0eaf625/src/supabaseHelperFunctions.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@supabase/supabase-js` | 2.39.7 | 0 | 1 | 2 | 0 |
| `openai` | 4.28.0 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **1** | **2** | **1** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `openai` 4.28.0 (rules cover 7.x).
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tsndr/cloudflare-worker-jwt`, `@types/node`, `@typescript-eslint/eslint-plugin`, `bgent`, `discord-interactions`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `itty-router`, `ngrok`, `octokit`, `prettier`, `uuid-by-string`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JoinTheAlliance/discord-docsbot.git
cd discord-docsbot
git checkout 093d31a4365c7a36bb03605b13839900f0eaf625
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
