# VodTinker/portfolio-daniel

The scan reported no problems.

| | |
|---|---|
| Project | [VodTinker/portfolio-daniel](https://github.com/VodTinker/portfolio-daniel), "Modern multilingual portfolio website built with Astro, React, and TypeScript. Features AI-powered chat assistant, dark/light theme, and responsive design." |
| Commit | [`dfcc2a3`](https://github.com/VodTinker/portfolio-daniel/tree/dfcc2a336fe842ba0ed1640cd31b45f3fe25cfcc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 95 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 135 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 134 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **135** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [VodTinker__portfolio-daniel.csv](VodTinker__portfolio-daniel.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 132 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 2 | 0 | 0 |
| `astro` | 6.4.8 | 0 | 0 | 0 | 1 |
| `axios` | 1.19.0 | 0 | 0 | 0 | 0 |
| `i18next` | 26.4.0 | 0 | 0 | 0 | 0 |
| `openai` | 6.49.0 | 0 | 0 | 0 | 0 |
| `react-i18next` | 17.0.12 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **134** | **0** | **1** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 55 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 69 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `astro` 6.4.8 (rules cover 7.x), `i18next` 26.4.0 (rules cover 27.x), `openai` 6.49.0 (rules cover 7.x), `react-i18next` 17.0.12 (rules cover 18.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/cloudflare`, `@astrojs/react`, `@astrojs/tailwind`, `@biomejs/biome`, `@emailjs/browser`, `@eslint/js`, `@fontsource/jetbrains-mono`, `@fontsource/pixelify-sans`, `@fontsource/press-start-2p`, `@fontsource/silkscreen`, `@fontsource/vt323`, `@microagents/server-brave-search`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server-brave-search`, `@noble/hashes`, `@phosphor-icons/react`, `@radix-ui/react-icons`, `@radix-ui/react-slot`, `@types/animejs`, `@types/aos`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `animejs`, `aos`, `autoprefixer`, `classnames`, `clsx`, `dotenv`, `dotenv-cli`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `i18next-browser-languagedetector`, `lucide-react`, `node-fetch`, `nostr-tools`, `postcss`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `react-icons`, `react-markdown`, `react-router-dom`, `remark-gfm`, `shadcn-ui`, `tailwind-merge`, `tailwindcss-animate`, `terser`, `typescript`, `typescript-eslint`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/VodTinker/portfolio-daniel.git
cd portfolio-daniel
git checkout dfcc2a336fe842ba0ed1640cd31b45f3fe25cfcc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
