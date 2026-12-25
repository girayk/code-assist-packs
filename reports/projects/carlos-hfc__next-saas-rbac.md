# carlos-hfc/next-saas-rbac

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [carlos-hfc/next-saas-rbac](https://github.com/carlos-hfc/next-saas-rbac) |
| Commit | [`9070cb8`](https://github.com/carlos-hfc/next-saas-rbac/tree/9070cb812147ff34e74ccc93e2fa013f37cbbfd0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 150 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `@tanstack/react-query`, `fastify`, `next`, `react`, `react-dom`, `tailwindcss`, `zod`, so their rules did not run.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@casl/ability`, `@ch-faustino/eslint-config`, `@faker-js/faker`, `@fastify/cors`, `@fastify/jwt`, `@fastify/swagger`, `@fastify/swagger-ui`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@t3-oss/env-nextjs`, `@types/bcryptjs`, `@types/node`, `@types/react`, `@types/react-dom`, `bcryptjs`, `class-variance-authority`, `clsx`, `cookies-next`, `dayjs`, `dotenv-cli`, `eslint-plugin-simple-import-sort`, `fastify-plugin`, `fastify-type-provider-zod`, `ky`, `lucide-react`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `turbo`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/carlos-hfc/next-saas-rbac.git
cd next-saas-rbac
git checkout 9070cb812147ff34e74ccc93e2fa013f37cbbfd0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
