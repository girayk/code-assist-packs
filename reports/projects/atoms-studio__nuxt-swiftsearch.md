# atoms-studio/nuxt-swiftsearch

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [atoms-studio/nuxt-swiftsearch](https://github.com/atoms-studio/nuxt-swiftsearch), "A tailor made implementation of algolia instantsearch for nuxt 4" |
| Commit | [`324b588`](https://github.com/atoms-studio/nuxt-swiftsearch/tree/324b5888d2ae6deb52f9d1dfbf0fba84a3ba68b1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 79 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `nuxt` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, `playwright`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/runtime`, `@nuxt/devtools`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/test-utils`, `@types/node`, `@vitest/browser`, `@vue/compiler-dom`, `@vue/compiler-sfc`, `@vue/test-utils`, `algoliasearch`, `better-sqlite3`, `changelogen`, `docus`, `happy-dom`, `instantsearch.js`, `lint-staged`, `magic-string`, `ohash`, `oxfmt`, `oxlint`, `picoquery`, `playwright-core`, `simple-git-hooks`, `typescript`, `vue-instantsearch`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/atoms-studio/nuxt-swiftsearch.git
cd nuxt-swiftsearch
git checkout 324b5888d2ae6deb52f9d1dfbf0fba84a3ba68b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
