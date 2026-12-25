# AntonyLeons/casper

The scan reported no problems. 3 of the 17 checks stayed open.

| | |
|---|---|
| Project | [AntonyLeons/casper](https://github.com/AntonyLeons/casper) |
| Commit | [`28a3f21`](https://github.com/AntonyLeons/casper/tree/28a3f21e5a9eedce8a6e938f954abe1bbcbb540a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AntonyLeons__casper.csv](AntonyLeons__casper.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-004` | [src/pages/author/\[author\]/feed.xml.ts:15](https://github.com/AntonyLeons/casper/blob/28a3f21e5a9eedce8a6e938f954abe1bbcbb540a/src/pages/author/%5Bauthor%5D/feed.xml.ts#L15) | A condition decides whether astro:content#getEntry runs |
| 2 | `ASTRO-004` | [src/pages/tag/\[tag\]/feed.xml.ts:36](https://github.com/AntonyLeons/casper/blob/28a3f21e5a9eedce8a6e938f954abe1bbcbb540a/src/pages/tag/%5Btag%5D/feed.xml.ts#L36) | A condition decides whether astro:content#getEntry runs |
| 3 | `ASTRO-004` | [src/utils/feed.ts:31](https://github.com/AntonyLeons/casper/blob/28a3f21e5a9eedce8a6e938f954abe1bbcbb540a/src/utils/feed.ts#L31) | A condition decides whether astro:content#getEntry runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.4.7 | 0 | 14 | 3 | 0 |
| **Total** | | **0** | **14** | **3** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 5 | 0 | 0 |
| [`ASTRO-004`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L230-L258) | 0 | 0 | 3 | 0 |
| [`ASTRO-006`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L834-L868) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 3 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/rss`, `js-yaml`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AntonyLeons/casper.git
cd casper
git checkout 28a3f21e5a9eedce8a6e938f954abe1bbcbb540a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
