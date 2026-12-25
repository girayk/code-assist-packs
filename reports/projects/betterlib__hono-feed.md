# betterlib/hono-feed

The scan reported no problems.

| | |
|---|---|
| Project | [betterlib/hono-feed](https://github.com/betterlib/hono-feed), "RSS, Atom and JSON Feed responses for Hono, with podcast, OPML, WebSub and feed discovery support" |
| Commit | [`f6d9297`](https://github.com/betterlib/hono-feed/tree/f6d9297895f4bf0c7eeb5e25bb830f8e4c4705ef) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 89 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [betterlib__hono-feed.csv](betterlib__hono-feed.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 9 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **11** | **0** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`HONO-013`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L156-L164) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@biomejs/biome`, `@vitest/coverage-v8`, `fast-xml-parser`, `kiritan`, `publint`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/betterlib/hono-feed.git
cd hono-feed
git checkout f6d9297895f4bf0c7eeb5e25bb830f8e4c4705ef
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
