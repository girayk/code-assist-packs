# golemui/golemui

The scan reported no problems. 4 of the 266 checks stayed open.

| | |
|---|---|
| Project | [golemui/golemui](https://github.com/golemui/golemui) |
| Commit | [`b2977e4`](https://github.com/golemui/golemui/tree/b2977e4c633807853206b4e49a2a630f978155f3) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 2,067 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 266 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 29 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 233 | The rule does not concern this place or the installed version |
| **Total** | **266** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [golemui__golemui.csv](golemui__golemui.csv).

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
| 1 | `REACT-001` | [test/skillunit/framework-setup.skill.spec.ts:219](https://github.com/golemui/golemui/blob/b2977e4c633807853206b4e49a2a630f978155f3/test/skillunit/framework-setup.skill.spec.ts#L219) | Unresolved argument of react#createElement |
| 2 | `REACT-001` | [test/skillunit/framework-setup.skill.spec.ts:222](https://github.com/golemui/golemui/blob/b2977e4c633807853206b4e49a2a630f978155f3/test/skillunit/framework-setup.skill.spec.ts#L222) | Unresolved argument of react#createElement |
| 3 | `VUE-005` | [tools/bench-ssr-components.ts:188](https://github.com/golemui/golemui/blob/b2977e4c633807853206b4e49a2a630f978155f3/tools/bench-ssr-components.ts#L188) | Unresolved argument of vue#createSSRApp |
| 4 | `VUE-005` | [tools/bench-ssr-components.ts:189](https://github.com/golemui/golemui/blob/b2977e4c633807853206b4e49a2a630f978155f3/tools/bench-ssr-components.ts#L189) | Unresolved argument of vue#createSSRApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.24 | 0 | 0 | 0 | 216 |
| `react` | 19.0.0 | 0 | 21 | 2 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `vue` | 3.5.42 | 0 | 6 | 2 | 0 |
| `i18next` | 25.10.10 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.0.0 | 0 | 2 | 0 | 0 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 2 |
| `@tanstack/react-router` | 1.170.44 | 0 | 0 | 0 | 0 |
| `astro` | 7.2.10 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.4.8 | 0 | 0 | 0 | 0 |
| `react-router` | 7.18.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.5 | 0 | 0 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **29** | **4** | **233** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 3 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 108 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 108 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 2 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 4 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 2 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `i18next` 25.10.10 (rules cover 27.x), `react-router` 7.18.2 (rules cover 8.x), `vite` 7.3.5 (rules cover 8.x), `vitest` 4.1.9 (rules cover 5.x).
- **No matching code.** The rules for `@tanstack/react-router`, `astro`, `nuxt`, `rxjs`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `astro`, `i18next`, `next`, `nuxt`, `react`, `react-dom`, `rxjs`, `vite`, `vue`, `zod`, so their rules did not run.
- **No rule pack.** 97 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@analogjs/content`, `@analogjs/platform`, `@analogjs/router`, `@analogjs/vite-plugin-angular`, `@analogjs/vite-plugin-nitro`, `@analogjs/vitest-angular`, `@angular-devkit/build-angular`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/language-service`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/platform-server`, `@angular/router`, `@astrojs/check`, `@astrojs/node`, `@custom-elements-manifest/analyzer`, `@lit-labs/ssr`, `@lit-labs/ssr-client`, `@lit/context`, `@lit/react`, `@modelcontextprotocol/sdk`, `@nuxt/kit`, `@nx/angular`, `@nx/cypress`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/js`, `@nx/react`, `@nx/vite`, `@nx/vitest`, `@nx/web`, `@nx/workspace`, `@schematics/angular`, `@standard-schema/spec`, `@swc-node/register`, `@swc/core`, `@swc/helpers`, `@tanstack/react-start`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-reconciler`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vitest/ui`, `@vue/tsconfig`, `ag-charts-community`, `ajv`, `angular-eslint`, `axe-core`, `chart.js`, `cypress`, `cypress-axe`, `cypress-ct-lit`, `czg`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-vue`, `jiti`, `jsdom`, `jsonc-eslint-parser`, `lit`, `ng-packagr`, `nx`, `parse5`, `postcss`, `prettier`, `react-reconciler`, `react18`, `react18-dom`, `sass`, `skillunit`, `snarkdown`, `subscript`, `ts-lit-plugin`, `ts.data.json`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `verdaccio`, `vite-plugin-dts`, `vue-eslint-parser`, `vue-router`, `vue-tsc`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/golemui/golemui.git
cd golemui
git checkout b2977e4c633807853206b4e49a2a630f978155f3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
