# kitschpatrol/astro-media-kit

The scan reported no problems. 1 of the 153 checks stayed open.

| | |
|---|---|
| Project | [kitschpatrol/astro-media-kit](https://github.com/kitschpatrol/astro-media-kit), "Astro components for images and video." |
| Commit | [`8a45a0d`](https://github.com/kitschpatrol/astro-media-kit/tree/8a45a0d8203521528d787d1c581b84ca932f5645) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 181 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 153 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 152 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **153** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kitschpatrol__astro-media-kit.csv](kitschpatrol__astro-media-kit.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-012` | [playground/src/pages/zoom-cold-image.ts:11](https://github.com/kitschpatrol/astro-media-kit/blob/8a45a0d8203521528d787d1c581b84ca932f5645/playground/src/pages/zoom-cold-image.ts#L11) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 139 | 0 | 0 |
| `astro` | 7.4.14 | 0 | 12 | 1 | 0 |
| `playwright` | 1.65.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **152** | **1** | **0** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 3 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 6 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 1 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 61 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 69 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/compiler-rs`, `@astrojs/mdx`, `@astrojs/node`, `@astrojs/starlight`, `@kitschpatrol/chagent`, `@kitschpatrol/shared-config`, `@kitschpatrol/unplugin-aphex`, `@kitschpatrol/unplugin-tldraw`, `@mux/ts`, `@oscnord/get-video-resolution`, `@sindresorhus/is`, `@types/node`, `@videojs/hlsjs-video`, `@videojs/html`, `@videojs/skills`, `@videojs/vimeo-video`, `@videojs/youtube-video`, `@vitest/browser-playwright`, `astro-mdx-kit`, `bumpp`, `cheerio`, `esbuild`, `exiftool-vendored`, `happy-dom`, `linkedom`, `modern-web-guidance`, `mrmime`, `poptab`, `pretty-bytes`, `sharp`, `shx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kitschpatrol/astro-media-kit.git
cd astro-media-kit
git checkout 8a45a0d8203521528d787d1c581b84ca932f5645
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
