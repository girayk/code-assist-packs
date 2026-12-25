# cool-team-official/cool-uni

The scan reported no problems. 4 of the 18 checks stayed open.

| | |
|---|---|
| Project | [cool-team-official/cool-uni](https://github.com/cool-team-official/cool-uni) |
| Commit | [`b55c37d`](https://github.com/cool-team-official/cool-uni/tree/b55c37d3a509f37c929ffbdae594b694dc0a1730) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 46 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 18 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **18** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cool-team-official__cool-uni.csv](cool-team-official__cool-uni.csv).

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
| 1 | `VUE-005` | [main.ts:8](https://github.com/cool-team-official/cool-uni/blob/b55c37d3a509f37c929ffbdae594b694dc0a1730/main.ts#L8) | Unresolved argument of vue#createSSRApp |
| 2 | `VUE-007` | [main.ts:9](https://github.com/cool-team-official/cool-uni/blob/b55c37d3a509f37c929ffbdae594b694dc0a1730/main.ts#L9) | Unresolved argument of vue#createSSRApp |
| 3 | `VUE-009` | [cool/store/dict.ts:15](https://github.com/cool-team-official/cool-uni/blob/b55c37d3a509f37c929ffbdae594b694dc0a1730/cool/store/dict.ts#L15) | Unresolved argument of vue#computed |
| 4 | `VUE-010` | [cool/hooks/app.ts:22](https://github.com/cool-team-official/cool-uni/blob/b55c37d3a509f37c929ffbdae594b694dc0a1730/cool/hooks/app.ts#L22) | Unresolved argument of vue#reactive |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.13 | 0 | 13 | 4 | 0 |
| `vite` | 5.4.14 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **13** | **4** | **1** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 1 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 2 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 7 | 1 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 3 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 5.4.14 (rules cover 8.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cool-vue/vite-plugin`, `@dcloudio/types`, `@dcloudio/uni-app`, `@hyoga/uni-socket.io`, `@types/lodash-es`, `@types/md5`, `@types/node`, `@vue/tsconfig`, `dayjs`, `js-pinyin`, `lodash-es`, `md5`, `pinia`, `typescript`, `vue-i18n`, `weixin-js-sdk`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cool-team-official/cool-uni.git
cd cool-uni
git checkout b55c37d3a509f37c929ffbdae594b694dc0a1730
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
