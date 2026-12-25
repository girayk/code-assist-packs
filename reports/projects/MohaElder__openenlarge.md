# MohaElder/openenlarge

The scan reported no problems.

| | |
|---|---|
| Project | [MohaElder/openenlarge](https://github.com/MohaElder/openenlarge) |
| Commit | [`a6f3561`](https://github.com/MohaElder/openenlarge/tree/a6f35617c60b79a4b3ceb313479b52fc82ec3828) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 138 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 41 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 41 | The rule does not concern this place or the installed version |
| **Total** | **41** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MohaElder__openenlarge.csv](MohaElder__openenlarge.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.8 | 0 | 0 | 0 | 41 |
| `@sveltejs/kit` | 2.63.0 | 0 | 0 | 0 | 0 |
| `svelte` | 5.56.1 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **41** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 13 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 22 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.63.0 (rules cover 3.x), `vite` 6.4.3 (rules cover 8.x), `vitest` 4.1.8 (rules cover 5.x).
- **No matching code.** The rules for `svelte` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `@webgpu/types`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MohaElder/openenlarge.git
cd openenlarge
git checkout a6f35617c60b79a4b3ceb313479b52fc82ec3828
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
