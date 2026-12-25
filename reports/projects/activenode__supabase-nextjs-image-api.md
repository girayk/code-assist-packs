# activenode/supabase-nextjs-image-api

The scan reported no problems.

| | |
|---|---|
| Project | [activenode/supabase-nextjs-image-api](https://github.com/activenode/supabase-nextjs-image-api) |
| Commit | [`a3b818a`](https://github.com/activenode/supabase-nextjs-image-api/tree/a3b818a98cf41ee0e8925ad4f3e4454c45dd7b02) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **8** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [activenode__supabase-nextjs-image-api.csv](activenode__supabase-nextjs-image-api.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 13.4.9 | 0 | 0 | 0 | 8 |
| `@supabase/supabase-js` | 2.26.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **8** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 4 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next` 13.4.9 (rules cover 16.x).
- **No matching code.** The rules for `@supabase/supabase-js` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 2 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`typescript`, `uglify-js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/activenode/supabase-nextjs-image-api.git
cd supabase-nextjs-image-api
git checkout a3b818a98cf41ee0e8925ad4f3e4454c45dd7b02
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
