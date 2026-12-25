# GoogleCloudPlatform/functions-framework-nodejs

The scan reported no problems.

| | |
|---|---|
| Project | [GoogleCloudPlatform/functions-framework-nodejs](https://github.com/GoogleCloudPlatform/functions-framework-nodejs), "FaaS (Function as a service) framework for writing portable Node.js functions" |
| Commit | [`9dd036f`](https://github.com/GoogleCloudPlatform/functions-framework-nodejs/tree/9dd036f479b3b52bbfc5fb501cff116ed3b831bd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GoogleCloudPlatform__functions-framework-nodejs.csv](GoogleCloudPlatform__functions-framework-nodejs.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 1 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **2** | **0** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@microsoft/api-extractor`, `@types/body-parser`, `@types/express`, `@types/minimist`, `@types/mocha`, `@types/node`, `@types/on-finished`, `@types/sinon`, `@types/supertest`, `body-parser`, `cloudevents`, `google-artifactregistry-auth`, `gts`, `minimist`, `mocha`, `nise`, `on-finished`, `pack-n-play`, `read-package-up`, `sinon`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GoogleCloudPlatform/functions-framework-nodejs.git
cd functions-framework-nodejs
git checkout 9dd036f479b3b52bbfc5fb501cff116ed3b831bd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
