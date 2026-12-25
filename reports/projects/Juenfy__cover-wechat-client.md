# Juenfy/cover-wechat-client

The scan reported no problems. 4 of the 9 checks stayed open.

| | |
|---|---|
| Project | [Juenfy/cover-wechat-client](https://github.com/Juenfy/cover-wechat-client) |
| Commit | [`c8c30ed`](https://github.com/Juenfy/cover-wechat-client/tree/c8c30ed22085b52e9b3e19883e0c3daa894f9232) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Juenfy__cover-wechat-client.csv](Juenfy__cover-wechat-client.csv).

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
| 1 | `VUE-005` | [src/main.js:23](https://github.com/Juenfy/cover-wechat-client/blob/c8c30ed22085b52e9b3e19883e0c3daa894f9232/src/main.js#L23) | Unresolved argument of vue#createApp |
| 2 | `VUE-007` | [src/main.js:37](https://github.com/Juenfy/cover-wechat-client/blob/c8c30ed22085b52e9b3e19883e0c3daa894f9232/src/main.js#L37) | Unresolved argument of vue#createApp |
| 3 | `VUE-007` | [src/main.js:38](https://github.com/Juenfy/cover-wechat-client/blob/c8c30ed22085b52e9b3e19883e0c3daa894f9232/src/main.js#L38) | Unresolved argument of vue#createApp |
| 4 | `VUE-007` | [src/main.js:39](https://github.com/Juenfy/cover-wechat-client/blob/c8c30ed22085b52e9b3e19883e0c3daa894f9232/src/main.js#L39) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.4.27 | 0 | 2 | 4 | 0 |
| `axios` | 1.6.8 | 0 | 2 | 0 | 1 |
| `vite` | 5.2.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **4** | **1** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 5.2.11 (rules cover 8.x).
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tauri-apps/api`, `@tauri-apps/cli`, `@vitejs/plugin-basic-ssl`, `@vitejs/plugin-vue`, `crypto-js`, `emoji-picker-element`, `less`, `mitt`, `pinia`, `pinia-plugin-persistedstate`, `qrcode`, `si-grenoble`, `vant`, `vconsole`, `vue-qrcode-reader`, `vue-router`, `vue-wechat-camera`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Juenfy/cover-wechat-client.git
cd cover-wechat-client
git checkout c8c30ed22085b52e9b3e19883e0c3daa894f9232
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
