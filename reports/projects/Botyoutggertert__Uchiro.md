# Botyoutggertert/Uchiro

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Botyoutggertert/Uchiro](https://github.com/Botyoutggertert/Uchiro) |
| Commit | [`4b8752f`](https://github.com/Botyoutggertert/Uchiro/tree/4b8752f802e9cd91893e93b0a5f07e23a867b0f8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 69 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `express`, `jsonwebtoken`, `nodemailer`, `react`, `react-dom`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@tailwindcss/vite`, `@types/canvas-confetti`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/nodemailer`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bakong-khqr`, `canvas-confetti`, `dotenv`, `esbuild`, `firebase`, `firebase-admin`, `jspdf`, `lucide-react`, `motion`, `qrcode`, `recharts`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Botyoutggertert/Uchiro.git
cd Uchiro
git checkout 4b8752f802e9cd91893e93b0a5f07e23a867b0f8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
