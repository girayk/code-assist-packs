# abhiram-ar/aicademy-backend

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [abhiram-ar/aicademy-backend](https://github.com/abhiram-ar/aicademy-backend) |
| Commit | [`bd5db59`](https://github.com/abhiram-ar/aicademy-backend/tree/bd5db59b222c1580307cc788d0996b2bbc4e6cf7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 72 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `cookie-parser`, `cors`, `express`, `jsonwebtoken`, `mongoose`, `multer`, `nodemailer`, `pino`, so their rules did not run.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@langchain/core`, `@langchain/langgraph`, `@langchain/openai`, `@langchain/qdrant`, `@types/amqplib`, `@types/cookie-parser`, `@types/cors`, `@types/ejs`, `@types/express`, `@types/fluent-ffmpeg`, `@types/glob`, `@types/jsonwebtoken`, `@types/morgan`, `@types/node`, `@types/nodemailer`, `@types/ws`, `amqplib`, `assemblyai`, `bcrypt`, `chalk`, `cloudinary`, `dotenv`, `ejs`, `fluent-ffmpeg`, `glob`, `google-auth-library`, `langchain`, `morgan`, `pino-pretty`, `razorpay`, `tsx`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/abhiram-ar/aicademy-backend.git
cd aicademy-backend
git checkout bd5db59b222c1580307cc788d0996b2bbc4e6cf7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
