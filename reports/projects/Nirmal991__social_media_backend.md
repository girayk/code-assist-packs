# Nirmal991/social_media_backend

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Nirmal991/social_media_backend](https://github.com/Nirmal991/social_media_backend) |
| Commit | [`e01bdab`](https://github.com/Nirmal991/social_media_backend/tree/e01bdabd90a717e6abf5f89dd7913405ce93b480) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 34 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `cookie-parser`, `cors`, `express`, `helmet`, `jsonwebtoken`, `mongoose`, `multer`, `nodemailer`, `socket.io`, so their rules did not run.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/bcryptjs`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/sanitize-html`, `@types/socket.io`, `bcryptjs`, `cloudinary`, `dotenv`, `http-status-codes`, `i`, `joi`, `mongodb`, `mongoose-aggregate-paginate-v2`, `nodemon`, `npm`, `sanitize-html`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Nirmal991/social_media_backend.git
cd social_media_backend
git checkout e01bdabd90a717e6abf5f89dd7913405ce93b480
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
