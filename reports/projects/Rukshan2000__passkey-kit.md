# Rukshan2000/passkey-kit

The scan reported no problems. 7 of the 37 checks stayed open.

| | |
|---|---|
| Project | [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit) |
| Commit | [`7bb6615`](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 37 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 24 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **37** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Rukshan2000__passkey-kit.csv](Rukshan2000__passkey-kit.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [examples/express/server.mjs:45](https://github.com/Rukshan2000/passkey-kit/blob/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab/examples/express/server.mjs#L45) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [examples/express/server.mjs:63](https://github.com/Rukshan2000/passkey-kit/blob/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab/examples/express/server.mjs#L63) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [examples/express/server.mjs:64](https://github.com/Rukshan2000/passkey-kit/blob/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab/examples/express/server.mjs#L64) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [tests/frameworks.test.ts:87](https://github.com/Rukshan2000/passkey-kit/blob/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab/tests/frameworks.test.ts#L87) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-007` | [examples/express/server.mjs:36](https://github.com/Rukshan2000/passkey-kit/blob/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab/examples/express/server.mjs#L36) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [packages/express/src/index.ts:29](https://github.com/Rukshan2000/passkey-kit/blob/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab/packages/express/src/index.ts#L29) | A condition decides whether express#default.Router runs |
| 7 | `EXPRESS-007` | [packages/express/src/index.ts:30](https://github.com/Rukshan2000/passkey-kit/blob/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab/packages/express/src/index.ts#L30) | A condition decides whether express#default.Router runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 12 | 7 | 5 |
| `vitest` | 5.1.2 | 0 | 6 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 2 | 0 | 0 |
| `hono` | 4.13.27 | 0 | 0 | 0 | 1 |
| `ioredis` | 6.2.0 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.27.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **24** | **7** | **6** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 4 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 3 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.27 (rules cover 5.x).
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@types/express`, `@types/node`, `@types/pg`, `eslint`, `express-session`, `mongodb`, `prettier`, `tsup`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Rukshan2000/passkey-kit.git
cd passkey-kit
git checkout 7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
