# CaoMeiYouRen/push-all-in-cloud

The scan reported no problems. 4 of the 17 checks stayed open.

| | |
|---|---|
| Project | [CaoMeiYouRen/push-all-in-cloud](https://github.com/CaoMeiYouRen/push-all-in-cloud), "基于 push-all-in-one 和 hono 开发的云函数推送服务。支持 nodejs/docker/vercel 等部署方式" |
| Commit | [`e7ff836`](https://github.com/CaoMeiYouRen/push-all-in-cloud/tree/e7ff836a3fbcb5b29f76e6e7f4b2cab623d368fa) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 25 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CaoMeiYouRen__push-all-in-cloud.csv](CaoMeiYouRen__push-all-in-cloud.csv).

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
| 1 | `HONO-011` | [src/app.ts:145](https://github.com/CaoMeiYouRen/push-all-in-cloud/blob/e7ff836a3fbcb5b29f76e6e7f4b2cab623d368fa/src/app.ts#L145) | Cannot verify hono/bearer-auth#bearerAuth noAuthenticationHeaderMessage, invalidAuthenticationHeaderMessage, invalidTokenMessage |
| 2 | `HONO-011` | [src/app.ts:179](https://github.com/CaoMeiYouRen/push-all-in-cloud/blob/e7ff836a3fbcb5b29f76e6e7f4b2cab623d368fa/src/app.ts#L179) | Cannot verify hono/bearer-auth#bearerAuth noAuthenticationHeaderMessage, invalidAuthenticationHeaderMessage, invalidTokenMessage |
| 3 | `HONO-017` | [src/app.ts:145](https://github.com/CaoMeiYouRen/push-all-in-cloud/blob/e7ff836a3fbcb5b29f76e6e7f4b2cab623d368fa/src/app.ts#L145) | Cannot verify hono/bearer-auth#bearerAuth token, verifyToken |
| 4 | `HONO-017` | [src/app.ts:179](https://github.com/CaoMeiYouRen/push-all-in-cloud/blob/e7ff836a3fbcb5b29f76e6e7f4b2cab623d368fa/src/app.ts#L179) | Cannot verify hono/bearer-auth#bearerAuth token, verifyToken |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.21.1 | 0 | 9 | 0 | 3 |
| `hono` | 5.0.5 | 0 | 1 | 4 | 0 |
| **Total** | | **0** | **10** | **4** | **3** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`HONO-011`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153) | 0 | 0 | 2 | 0 |
| [`HONO-017`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cao-mei-you-ren/avue-types`, `@hono/node-server`, `@types/debug`, `@types/jest`, `@types/node`, `@vercel/nft`, `commitizen`, `commitlint`, `commitlint-config-cmyr`, `cross-env`, `cz-conventional-changelog-cmyr`, `debug`, `dotenv`, `eslint`, `eslint-config-cmyr`, `fs-extra`, `husky`, `jest`, `lint-staged`, `push-all-in-one`, `rimraf`, `semantic-release`, `semantic-release-cmyr-config`, `ts-jest`, `ts-node`, `ts-node-dev`, `tslib`, `tsup`, `tsx`, `typescript`, `vercel`, `winston`, `winston-daily-rotate-file`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CaoMeiYouRen/push-all-in-cloud.git
cd push-all-in-cloud
git checkout e7ff836a3fbcb5b29f76e6e7f4b2cab623d368fa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
