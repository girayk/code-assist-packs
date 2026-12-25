# socketio/socket.io-redis-emitter

The scan reported no problems. 2 of the 22 checks stayed open.

| | |
|---|---|
| Project | [socketio/socket.io-redis-emitter](https://github.com/socketio/socket.io-redis-emitter), "The Socket.IO Redis emitter, allowing to communicate with a group of Socket.IO servers from another Node.js process" |
| Commit | [`bfefbde`](https://github.com/socketio/socket.io-redis-emitter/tree/bfefbdefd963b59279b7f55673a88296a660f7d8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 22 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **22** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [socketio__socket.io-redis-emitter.csv](socketio__socket.io-redis-emitter.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SOCKETIO-004` | [test/custom-parser.ts:29](https://github.com/socketio/socket.io-redis-emitter/blob/bfefbdefd963b59279b7f55673a88296a660f7d8/test/custom-parser.ts#L29) | Unresolved argument of socket.io#Server |
| 2 | `SOCKETIO-004` | [test/index.ts:48](https://github.com/socketio/socket.io-redis-emitter/blob/bfefbdefd963b59279b7f55673a88296a660f7d8/test/index.ts#L48) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `redis` | 4.0.1 | 0 | 0 | 0 | 20 |
| `socket.io` | 4.5.4 | 0 | 0 | 2 | 0 |
| **Total** | | **0** | **0** | **2** | **20** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 4 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 4 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `redis` 4.0.1 (rules cover 6.x).
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@socket.io/redis-adapter`, `@types/mocha`, `@types/node`, `debug`, `expect.js`, `mocha`, `notepack.io`, `nyc`, `prettier`, `socket.io-client`, `socket.io-parser`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/socketio/socket.io-redis-emitter.git
cd socket.io-redis-emitter
git checkout bfefbdefd963b59279b7f55673a88296a660f7d8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
