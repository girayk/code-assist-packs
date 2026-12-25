# TheCraigHewitt/namedrop

The scan reported no problems.

| | |
|---|---|
| Project | [TheCraigHewitt/namedrop](https://github.com/TheCraigHewitt/namedrop) |
| Commit | [`f12e076`](https://github.com/TheCraigHewitt/namedrop/tree/f12e076a47ac4b4631509d4177c5d67a9bf3c6b2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TheCraigHewitt__namedrop.csv](TheCraigHewitt__namedrop.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.10 | 0 | 0 | 0 | 12 |
| `astro` | 7.1.5 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **12** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 12 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.10 (rules cover 5.x).
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/cloudflare`, `@cloudflare/vitest-pool-workers`, `typescript`, `undici`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TheCraigHewitt/namedrop.git
cd namedrop
git checkout f12e076a47ac4b4631509d4177c5d67a9bf3c6b2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
