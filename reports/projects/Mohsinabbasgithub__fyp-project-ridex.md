# Mohsinabbasgithub/fyp-project-ridex

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Mohsinabbasgithub/fyp-project-ridex](https://github.com/Mohsinabbasgithub/fyp-project-ridex) |
| Commit | [`5f87770`](https://github.com/Mohsinabbasgithub/fyp-project-ridex/tree/5f87770a324e68d79f396ac7c8951453212e5531) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `@testing-library/user-event`, `axios`, `cors`, `express`, `multer`, `react`, `react-dom`, `tailwindcss`, so their rules did not run.
- **Not checked:** `root package` (package-lock.json cannot be read).
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/eslint-parser`, `@babel/preset-env`, `@babel/preset-react`, `@emailjs/browser`, `@react-google-maps/api`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@testing-library/jest-dom`, `@vercel/blob`, `autoprefixer`, `babel-jest`, `dotenv`, `emailjs-com`, `eslint`, `eslint-config-react-app`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `firebase`, `firebase-admin`, `history`, `identity-obj-proxy`, `jest`, `jest-environment-jsdom`, `postcss`, `react-icons`, `react-router-dom`, `react-scripts`, `sentiment`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mohsinabbasgithub/fyp-project-ridex.git
cd fyp-project-ridex
git checkout 5f87770a324e68d79f396ac7c8951453212e5531
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
