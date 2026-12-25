# CaoMeiYouRen/rsshub-never-die

The scan reported no problems.

| | |
|---|---|
| Project | [CaoMeiYouRen/rsshub-never-die](https://github.com/CaoMeiYouRen/rsshub-never-die), "一个基于 hono 的 RSSHub 代理服务，支持自动负载均衡、自动容错和反向代理 RSSHub 实例，支持 Node.js/Docker/Vercel/Cloudflare Workers 等方式部署。" |
| Commit | [`8ebb254`](https://github.com/CaoMeiYouRen/rsshub-never-die/tree/8ebb254727903b6561562b63f2d0bd68be3511c9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 19 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CaoMeiYouRen__rsshub-never-die.csv](CaoMeiYouRen__rsshub-never-die.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 6 | 0 | 0 |
| `hono` | 5.0.5 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **7** | **0** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@commitlint/cli`, `@hono/node-server`, `@types/debug`, `@types/fs-extra`, `@types/lodash-es`, `@types/node`, `@vercel/nft`, `@vitest/coverage-v8`, `commitizen`, `commitlint-config-cmyr`, `cross-env`, `cz-conventional-changelog-cmyr`, `debug`, `dotenv`, `eslint`, `eslint-config-cmyr`, `husky`, `lint-staged`, `rimraf`, `semantic-release`, `semantic-release-cmyr-config`, `tslib`, `tsup`, `tsx`, `typescript`, `vercel`, `winston`, `winston-daily-rotate-file`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CaoMeiYouRen/rsshub-never-die.git
cd rsshub-never-die
git checkout 8ebb254727903b6561562b63f2d0bd68be3511c9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
