# MapColonies/metatile-queue-populator

The scan reported no problems.

| | |
|---|---|
| Project | [MapColonies/metatile-queue-populator](https://github.com/MapColonies/metatile-queue-populator), "Service for adding metatiles to a queue based on variety of inputs" |
| Commit | [`1fd32c1`](https://github.com/MapColonies/metatile-queue-populator/tree/1fd32c11e2f6c540cd4b35ab5d61096f6d0048dc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 15 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **15** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MapColonies__metatile-queue-populator.csv](MapColonies__metatile-queue-populator.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 12 | 0 | 0 |
| `express` | 4.22.2 | 0 | 0 | 0 | 2 |
| `pg-boss` | 12.21.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **13** | **0** | **2** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 2 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.2 (rules cover 5.x).
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@faker-js/faker`, `@godaddy/terminus`, `@map-colonies/cleanup-registry`, `@map-colonies/commitlint-config`, `@map-colonies/config`, `@map-colonies/detiler-common`, `@map-colonies/error-express-handler`, `@map-colonies/eslint-config`, `@map-colonies/express-access-log-middleware`, `@map-colonies/js-logger`, `@map-colonies/openapi-express-viewer`, `@map-colonies/prettier-config`, `@map-colonies/prometheus`, `@map-colonies/read-pkg`, `@map-colonies/schemas`, `@map-colonies/tile-calc`, `@map-colonies/tracing`, `@map-colonies/tracing-utils`, `@map-colonies/tsconfig`, `@opentelemetry/api`, `@redocly/cli`, `@swc/core`, `@swc/jest`, `@turf/boolean-intersects`, `@turf/boolean-valid`, `@turf/turf`, `@types/compression`, `@types/express`, `@types/jest`, `@types/multer`, `@types/snake-case`, `@types/supertest`, `@types/swagger-ui-express`, `@vitest/eslint-plugin`, `compression`, `copyfiles`, `cross-env`, `eslint`, `express-openapi-validator`, `http-status-codes`, `husky`, `jest`, `jest-create-mock-instance`, `jest-html-reporters`, `jest-openapi`, `prettier`, `pretty-quick`, `prom-client`, `reflect-metadata`, `rimraf`, `snake-case`, `ts-jest`, `tsc-alias`, `tsyringe`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MapColonies/metatile-queue-populator.git
cd metatile-queue-populator
git checkout 1fd32c11e2f6c540cd4b35ab5d61096f6d0048dc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
