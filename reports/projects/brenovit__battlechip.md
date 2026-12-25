# brenovit/battlechip

The scan reported no problems. 2 of the 25 checks stayed open.

| | |
|---|---|
| Project | [brenovit/battlechip](https://github.com/brenovit/battlechip) |
| Commit | [`484343a`](https://github.com/brenovit/battlechip/tree/484343aa0c0c52c55c3277ca6a34e26cc7fe1c03) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 25 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 19 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **25** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [brenovit__battlechip.csv](brenovit__battlechip.csv).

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
| 1 | `SOCKETIO-004` | [server/server.ts:25](https://github.com/brenovit/battlechip/blob/484343aa0c0c52c55c3277ca6a34e26cc7fe1c03/server/server.ts#L25) | Unresolved argument of socket.io#Server |
| 2 | `SOCKETIO-004` | [vite.config.ts:11](https://github.com/brenovit/battlechip/blob/484343aa0c0c52c55c3277ca6a34e26cc7fe1c03/vite.config.ts#L11) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 18 | 0 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 4 |
| `socket.io` | 4.8.3 | 0 | 0 | 2 | 0 |
| `express` | 5.2.1 | 0 | 1 | 0 | 0 |
| `@sveltejs/kit` | 2.61.1 | 0 | 0 | 0 | 0 |
| `svelte` | 5.55.9 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **19** | **2** | **4** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 3 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.61.1 (rules cover 3.x), `vite` 7.3.3 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `svelte` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sveltejs/adapter-auto`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@types/express`, `@types/node`, `socket.io-client`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/brenovit/battlechip.git
cd battlechip
git checkout 484343aa0c0c52c55c3277ca6a34e26cc7fe1c03
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
