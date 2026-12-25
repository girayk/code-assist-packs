# thinkalpha/socket.io-amqp0

The scan reported no problems. 9 of the 18 checks stayed open.

| | |
|---|---|
| Project | [thinkalpha/socket.io-amqp0](https://github.com/thinkalpha/socket.io-amqp0), "socket.io adapter for amqp 0.9.1+ (e.g. RabbitMQ)" |
| Commit | [`7889dd9`](https://github.com/thinkalpha/socket.io-amqp0/tree/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 18 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **18** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [thinkalpha__socket.io-amqp0.csv](thinkalpha__socket.io-amqp0.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SOCKETIO-001` | [src/index.test.ts:48](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L48) | Unresolved argument of socket.io#Server |
| 2 | `SOCKETIO-001` | [src/index.test.ts:72](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L72) | Unresolved argument of socket.io#Server |
| 3 | `SOCKETIO-001` | [src/index.test.ts:89](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L89) | Unresolved argument of socket.io#Server |
| 4 | `SOCKETIO-001` | [src/index.test.ts:122](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L122) | Unresolved argument of socket.io#Server |
| 5 | `SOCKETIO-004` | [src/index.test.ts:42](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L42) | Unresolved argument of socket.io#Server |
| 6 | `SOCKETIO-004` | [src/index.test.ts:60](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L60) | Unresolved argument of socket.io#Server |
| 7 | `SOCKETIO-004` | [src/index.test.ts:87](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L87) | Unresolved argument of socket.io#Server |
| 8 | `SOCKETIO-004` | [src/index.test.ts:101](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L101) | Unresolved argument of socket.io#Server |
| 9 | `SOCKETIO-004` | [src/index.test.ts:116](https://github.com/thinkalpha/socket.io-amqp0/blob/7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc/src/index.test.ts#L116) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `socket.io` | 4.7.5 | 0 | 1 | 9 | 0 |
| `rxjs` | 7.8.1 | 0 | 5 | 0 | 0 |
| `vitest` | 1.6.0 | 0 | 0 | 0 | 3 |
| **Total** | | **0** | **6** | **9** | **3** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 5 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 4 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 5 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 1.6.0 (rules cover 5.x).
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@types/amqplib`, `@types/debug`, `@types/node`, `@vitest/coverage-v8`, `amqplib`, `concurrently`, `debug`, `eslint`, `eslint-plugin-jest`, `eslint-plugin-node`, `get-port`, `mocha`, `prettier`, `socket.io-adapter`, `socket.io-client`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/thinkalpha/socket.io-amqp0.git
cd socket.io-amqp0
git checkout 7889dd9bfde34f6e43cfd1d9e0cba5be424d61fc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
