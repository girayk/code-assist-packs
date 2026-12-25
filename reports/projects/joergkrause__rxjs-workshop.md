# joergkrause/rxjs-workshop

The scan reported 43 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [joergkrause/rxjs-workshop](https://github.com/joergkrause/rxjs-workshop), "Samples and demos for a RxJs workshop" |
| Commit | [`bbbcb16`](https://github.com/joergkrause/rxjs-workshop/tree/bbbcb1647f21a5a31acd593b1914cb57f490feff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 73 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 49 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 43 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **49** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [joergkrause__rxjs-workshop.csv](joergkrause__rxjs-workshop.csv).

## Findings

### 1. Warning: `RXJS-011`, 43 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.3.0 |
| Review | Confirmed by a script: 42, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 43 places</summary>

- [src/advanced/pairwise.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/advanced/pairwise.ts#L2)
- [src/advanced/scan.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/advanced/scan.ts#L2)
- [src/advanced/scan\_array.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/advanced/scan_array.ts#L2)
- [src/advanced/scan\_obj.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/advanced/scan_obj.ts#L2)
- [src/advanced/scan\_reduce.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/advanced/scan_reduce.ts#L2)
- [src/intro/concat.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/concat.ts#L2)
- [src/intro/filter.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/filter.ts#L2)
- [src/intro/interval.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/interval.ts#L2)
- [src/intro/interval\_two\_subs.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/interval_two_subs.ts#L2)
- [src/intro/operator.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/operator.ts#L2)
- [src/intro/pluck.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/pluck.ts#L2)
- [src/intro/reduce.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/reduce.ts#L2)
- [src/intro/share.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/share.ts#L2)
- [src/intro/shareReplay.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/shareReplay.ts#L2)
- [src/intro/share\_timed.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/share_timed.ts#L2)
- [src/intro/timer.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/intro/timer.ts#L2)
- [src/map/concatMap.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/map/concatMap.ts#L2)
- [src/map/map.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/map/map.ts#L2)
- [src/map/mergeMap.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/map/mergeMap.ts#L2)
- [src/map/mergeStrategySample.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/map/mergeStrategySample.ts#L2)
- [src/map/switchMap.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/map/switchMap.ts#L2)
- [src/observable/hot2.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/observable/hot2.ts#L2)
- [src/scheduler/asyncScheduler.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/scheduler/asyncScheduler.ts#L2)
- [src/scheduler/timer.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/scheduler/timer.ts#L2)
- [src/scheduler/timer\_scheduler.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/scheduler/timer_scheduler.ts#L2)
- [src/subjects/shareReply.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/subjects/shareReply.ts#L2)
- [src/web/ajax.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/ajax.ts#L2)
- [src/web/combineLatestWith.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/combineLatestWith.ts#L2)
- [src/web/concatMap.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/concatMap.ts#L2)
- [src/web/concatMapParam.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/concatMapParam.ts#L2)
- [src/web/debounceTime.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/debounceTime.ts#L2)
- [src/web/mergeMapDiffersFromconcatMap.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/mergeMapDiffersFromconcatMap.ts#L2)
- [src/web/mergekey.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/mergekey.ts#L2)
- [src/web/scan\_progressbar.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/scan_progressbar.ts#L2)
- [src/web/smartCounter.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/smartCounter.ts#L2)
- [src/web/socket.ts:3](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/socket.ts#L3)
- [src/web/stopWatch.ts:3](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/stopWatch.ts#L3)
- [src/web/switchMap.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/switchMap.ts#L2)
- [src/web/switchMapAhead.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/switchMapAhead.ts#L2)
- [src/web/withLatestFrom.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/web/withLatestFrom.ts#L2)
- [src/websocket/socket\_advanced.ts:3](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/websocket/socket_advanced.ts#L3)
- [src/websocket/socket\_heartbeat.ts:3](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/websocket/socket_heartbeat.ts#L3)
- [src/websocket/socket\_retry.ts:2](https://github.com/joergkrause/rxjs-workshop/blob/bbbcb1647f21a5a31acd593b1914cb57f490feff/src/websocket/socket_retry.ts#L2)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.3.0 | 43 | 6 | 0 | 0 |
| **Total** | | **43** | **6** | **0** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`RXJS-001`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/pluck.ts#L89-L93) | 0 | 4 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 43 | 0 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`copy-webpack-plugin`, `html-webpack-plugin`, `http-server`, `ts-loader`, `ts-node`, `typescript`, `webpack`, `webpack-cli`, `webpack-dev-server`, `webpack-node-externals`, `ws`, `xhr2`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/joergkrause/rxjs-workshop.git
cd rxjs-workshop
git checkout bbbcb1647f21a5a31acd593b1914cb57f490feff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
