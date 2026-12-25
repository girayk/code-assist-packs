# FYSolution/dots-ocr-app

The scan reported no problems.

| | |
|---|---|
| Project | [FYSolution/dots-ocr-app](https://github.com/FYSolution/dots-ocr-app) |
| Commit | [`6f5bf0b`](https://github.com/FYSolution/dots-ocr-app/tree/6f5bf0b17f8be142376354bd81cc4b2c0849a3ac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 70 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 239 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 223 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **239** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FYSolution__dots-ocr-app.csv](FYSolution__dots-ocr-app.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.0 | 0 | 155 | 0 | 0 |
| `axios` | 1.10.0 | 0 | 67 | 0 | 2 |
| `react-i18next` | 14.1.3 | 0 | 0 | 0 | 13 |
| `i18next` | 23.16.8 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.1.0 | 0 | 1 | 0 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **223** | **0** | **16** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 63 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 40 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 97 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 13 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 23.16.8 (rules cover 27.x), `react-i18next` 14.1.3 (rules cover 18.x).
- **No matching code.** The rules for `@testing-library/react`, `@testing-library/user-event`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@testing-library/dom`, `@testing-library/jest-dom`, `ajv`, `dotenv-cli`, `i18next-browser-languagedetector`, `i18next-http-backend`, `katex`, `oidc-client`, `primeflex`, `primeicons`, `primereact`, `react-markdown`, `react-redux`, `react-router-dom`, `react-scripts`, `react-syntax-highlighter`, `react-transition-group`, `redux`, `redux-logger`, `redux-persist`, `redux-thunk`, `rehype-katex`, `rehype-raw`, `rehype-sanitize`, `remark-gfm`, `remark-math`, `sass`, `survey-core`, `survey-creator-core`, `survey-creator-react`, `survey-pdf`, `survey-react-ui`, `typescript`, `uuid`, `web-vitals`, `yet-another-react-lightbox`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FYSolution/dots-ocr-app.git
cd dots-ocr-app
git checkout 6f5bf0b17f8be142376354bd81cc4b2c0849a3ac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
