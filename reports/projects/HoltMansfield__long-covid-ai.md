# HoltMansfield/long-covid-ai

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [HoltMansfield/long-covid-ai](https://github.com/HoltMansfield/long-covid-ai) |
| Commit | [`6e1780e`](https://github.com/HoltMansfield/long-covid-ai/tree/6e1780e4776c95e17cd2385a1052fc24f39ad241) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `react`, `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `ai`, `drizzle-orm`, `next`, `openai`, `pg`, `react`, `react-dom`, `react-hook-form`, `resend`, `tailwindcss`, `yup`, so their rules did not run.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@highlight-run/next`, `@highlight-run/node`, `@hookform/resolvers`, `@neondatabase/serverless`, `@playwright/test`, `@radix-ui/react-slot`, `@radix-ui/themes`, `@react-email/components`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `bcryptjs`, `class-variance-authority`, `clsx`, `dotenv`, `dotenv-cli`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-plugin-jsx-a11y`, `lucide-react`, `mkcert`, `node-fetch`, `npm-run-all`, `react-email`, `start-server-and-test`, `tailwind-merge`, `ts-node`, `tsconfig-paths`, `typescript`, `uuid`, `wait-on`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HoltMansfield/long-covid-ai.git
cd long-covid-ai
git checkout 6e1780e4776c95e17cd2385a1052fc24f39ad241
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
