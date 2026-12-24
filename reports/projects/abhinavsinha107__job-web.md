# abhinavsinha107/job-web

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [abhinavsinha107/job-web](https://github.com/abhinavsinha107/job-web) |
| Commit | [`d6a5198`](https://github.com/abhinavsinha107/job-web/tree/d6a5198c8ea6555999815f4b4e40773cd0c48b6f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 290 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@reduxjs/toolkit`, `next`, `react`, `react-dom`, `react-hook-form`, `yup`, so their rules did not run.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@hookform/resolvers`, `@stripe/stripe-js`, `aos`, `bootstrap`, `chart.js`, `eslint-config-next`, `google-map-react`, `photoswipe`, `react-chartjs-2`, `react-circular-progressbar`, `react-country-state-city`, `react-countup`, `react-icons`, `react-input-range`, `react-intersection-observer`, `react-modal-video`, `react-parallax-tilt`, `react-photoswipe-gallery`, `react-pro-sidebar`, `react-redux`, `react-select`, `react-slick`, `react-tabs`, `react-toastify`, `redux-persist`, `sass`, `sharp`, `slick-carousel`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/abhinavsinha107/job-web.git
cd job-web
git checkout d6a5198c8ea6555999815f4b4e40773cd0c48b6f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
