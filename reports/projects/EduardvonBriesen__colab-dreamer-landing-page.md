# EduardvonBriesen/colab-dreamer-landing-page

The scan reported no problems. 3 of the 7 checks stayed open.

| | |
|---|---|
| Project | [EduardvonBriesen/colab-dreamer-landing-page](https://github.com/EduardvonBriesen/colab-dreamer-landing-page) |
| Commit | [`8985c3d`](https://github.com/EduardvonBriesen/colab-dreamer-landing-page/tree/8985c3df3ac65e960bba8c72d2ef1afc04a7da83) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EduardvonBriesen__colab-dreamer-landing-page.csv](EduardvonBriesen__colab-dreamer-landing-page.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-012` | [src/components/gallery/photos.ts:70](https://github.com/EduardvonBriesen/colab-dreamer-landing-page/blob/8985c3df3ac65e960bba8c72d2ef1afc04a7da83/src/components/gallery/photos.ts#L70) | Cannot verify astro:assets#getImage src |
| 2 | `ASTRO-012` | [src/components/gallery/photos.ts:73](https://github.com/EduardvonBriesen/colab-dreamer-landing-page/blob/8985c3df3ac65e960bba8c72d2ef1afc04a7da83/src/components/gallery/photos.ts#L73) | Cannot verify astro:assets#getImage src |
| 3 | `ASTRO-012` | [src/lib/og-image.ts:8](https://github.com/EduardvonBriesen/colab-dreamer-landing-page/blob/8985c3df3ac65e960bba8c72d2ef1afc04a7da83/src/lib/og-image.ts#L8) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.2.1 | 0 | 4 | 3 | 0 |
| `i18next` | 23.16.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **3** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 3 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 23.16.8 (rules cover 27.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@carbon/charts`, `@fontsource/inter`, `@iconify-json/mdi`, `@tailwindcss/vite`, `@types/micromodal`, `astro-icon`, `d3`, `d3-cloud`, `d3-sankey`, `micromodal`, `photoswipe`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `rimraf`, `sharp`, `tiny-invariant`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EduardvonBriesen/colab-dreamer-landing-page.git
cd colab-dreamer-landing-page
git checkout 8985c3df3ac65e960bba8c72d2ef1afc04a7da83
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
