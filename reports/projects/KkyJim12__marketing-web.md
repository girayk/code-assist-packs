# KkyJim12/marketing-web

The scan reported no problems.

| | |
|---|---|
| Project | [KkyJim12/marketing-web](https://github.com/KkyJim12/marketing-web) |
| Commit | [`5a64af9`](https://github.com/KkyJim12/marketing-web/tree/5a64af9c54f4c1d8d181adf4077707e706d5d357) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 95 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 244 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 109 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 135 | The rule does not concern this place or the installed version |
| **Total** | **244** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KkyJim12__marketing-web.csv](KkyJim12__marketing-web.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.7.7 | 0 | 109 | 0 | 38 |
| `react` | 18.3.1 | 0 | 0 | 0 | 80 |
| `react-i18next` | 12.3.1 | 0 | 0 | 0 | 12 |
| `@testing-library/react` | 14.3.1 | 0 | 0 | 0 | 3 |
| `i18next` | 22.5.1 | 0 | 0 | 0 | 1 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `@testing-library/user-event` | 14.5.2 | 0 | 0 | 0 | 0 |
| `yup` | 1.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **109** | **0** | **135** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 35 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 4 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 23 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 12 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 23 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 10 | 0 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 23 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 12 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 36 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 43 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-006`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/withTranslation.js#L5-L9) | 0 | 0 | 0 | 8 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 4 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 1 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/react` 14.3.1 (rules cover 16.x), `i18next` 22.5.1 (rules cover 27.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 12.3.1 (rules cover 18.x).
- **No matching code.** The rules for `@testing-library/user-event`, `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 93 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@fullcalendar/bootstrap`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@fullcalendar/react`, `@icons/material`, `@material-ui/core`, `@react-pdf/renderer`, `@testing-library/jest-dom`, `@toast-ui/react-chart`, `@vtaits/react-color-picker`, `apexcharts`, `axios-mock-adapter`, `bootstrap`, `chart.js`, `chartist`, `draft-js`, `echarts`, `echarts-for-react`, `feather-icons-react`, `firebase`, `formik`, `google-maps-react`, `html-react-parser`, `html2canvas`, `i18next-browser-languagedetector`, `json-loader`, `jwt-decode`, `leaflet`, `lodash`, `lodash.clonedeep`, `mdbreact`, `metismenujs`, `moment`, `nouislider-react`, `react-apexcharts`, `react-bootstrap-editable`, `react-bootstrap-table-next`, `react-bootstrap-table2-editor`, `react-bootstrap-table2-paginator`, `react-chartist`, `react-chartjs-2`, `react-click-away-listener`, `react-color`, `react-copy-to-clipboard`, `react-countdown`, `react-countup`, `react-cropper`, `react-date-picker`, `react-datepicker`, `react-draft-wysiwyg`, `react-dropzone`, `react-facebook-login`, `react-flatpickr`, `react-google-login`, `react-hot-toast`, `react-image-lightbox`, `react-input-mask`, `react-jvectormap`, `react-leaflet`, `react-metismenu`, `react-modal-video`, `react-owl-carousel`, `react-perfect-scrollbar`, `react-quill`, `react-rangeslider`, `react-rating`, `react-rating-tooltip`, `react-redux`, `react-router-dom`, `react-scripts`, `react-select`, `react-sparklines`, `react-super-responsive-table`, `react-switch`, `react-table`, `react-toastr`, `reactstrap`, `redux`, `redux-devtools`, `redux-saga`, `sass`, `save-svg-as-png`, `simplebar-react`, `styled-components`, `toastr`, `web-vitals`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KkyJim12/marketing-web.git
cd marketing-web
git checkout 5a64af9c54f4c1d8d181adf4077707e706d5d357
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
