# CaoMeiYouRen/hono-template

The scan reported no problems.

| | |
|---|---|
| Project | [CaoMeiYouRen/hono-template](https://github.com/CaoMeiYouRen/hono-template), "基于 Hono 和 TypeScript 的云函数模板，支持 Vercel/Cloudflare Workers/Docker/Node.js 等多种部署方式" |
| Commit | [`bb6f7f8`](https://github.com/CaoMeiYouRen/hono-template/tree/bb6f7f866aa19a954cfab05ed19f9480dc9d2cf4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 19 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CaoMeiYouRen__hono-template.csv](CaoMeiYouRen__hono-template.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `hono` | 5.0.5 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **3** | **0** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@commitlint/cli`, `@hono/bun`, `@hono/node-server`, `@types/autocannon`, `@types/bun`, `@types/debug`, `@types/fs-extra`, `@types/lodash-es`, `@types/node`, `@vercel/nft`, `autocannon`, `await-to-js`, `better-bytes`, `commitizen`, `commitlint-config-cmyr`, `cross-env`, `cz-conventional-changelog-cmyr`, `dayjs`, `debug`, `dotenv`, `eslint`, `eslint-config-cmyr`, `fs-extra`, `husky`, `isomorphic-unfetch`, `lint-staged`, `lodash-es`, `octokit`, `rimraf`, `semantic-release`, `semantic-release-cmyr-config`, `tsdown`, `tslib`, `tsx`, `typescript`, `unrun`, `vercel`, `winston`, `winston-daily-rotate-file`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CaoMeiYouRen/hono-template.git
cd hono-template
git checkout bb6f7f866aa19a954cfab05ed19f9480dc9d2cf4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
