# bimo-10/media-jaya-rak

The scan reported no problems. 5 of the 36 checks stayed open.

| | |
|---|---|
| Project | [bimo-10/media-jaya-rak](https://github.com/bimo-10/media-jaya-rak) |
| Commit | [`24941e6`](https://github.com/bimo-10/media-jaya-rak/tree/24941e648839b11da5ad7723958887851895dd9e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 15 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 36 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 31 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **36** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bimo-10__media-jaya-rak.csv](bimo-10__media-jaya-rak.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-012` | [src/lib/heroImages.ts:20](https://github.com/bimo-10/media-jaya-rak/blob/24941e648839b11da5ad7723958887851895dd9e/src/lib/heroImages.ts#L20) | Cannot verify astro:assets#getImage src |
| 2 | `ASTRO-012` | [src/lib/image.ts:22](https://github.com/bimo-10/media-jaya-rak/blob/24941e648839b11da5ad7723958887851895dd9e/src/lib/image.ts#L22) | Cannot verify astro:assets#getImage src |
| 3 | `ASTRO-012` | [src/lib/image.ts:37](https://github.com/bimo-10/media-jaya-rak/blob/24941e648839b11da5ad7723958887851895dd9e/src/lib/image.ts#L37) | Cannot verify astro:assets#getImage src |
| 4 | `ASTRO-012` | [src/lib/mitraImages.ts:92](https://github.com/bimo-10/media-jaya-rak/blob/24941e648839b11da5ad7723958887851895dd9e/src/lib/mitraImages.ts#L92) | Cannot verify astro:assets#getImage src |
| 5 | `ASTRO-012` | [src/lib/produkImages.ts:167](https://github.com/bimo-10/media-jaya-rak/blob/24941e648839b11da5ad7723958887851895dd9e/src/lib/produkImages.ts#L167) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 24 | 0 | 0 |
| `astro` | 7.1.6 | 0 | 7 | 5 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **31** | **5** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 5 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 5 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/react`, `@iconify-json/mdi`, `@iconify-json/simple-icons`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `astro-icon`, `astro-seo`, `class-variance-authority`, `clsx`, `lucide-react`, `pdfjs-dist`, `radix-ui`, `react-pageflip`, `tailwind-merge`, `tw-animate-css`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bimo-10/media-jaya-rak.git
cd media-jaya-rak
git checkout 24941e648839b11da5ad7723958887851895dd9e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
