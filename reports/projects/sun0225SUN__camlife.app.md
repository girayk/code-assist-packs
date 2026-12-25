# sun0225SUN/camlife.app

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [sun0225SUN/camlife.app](https://github.com/sun0225SUN/camlife.app) |
| Commit | [`a1754fb`](https://github.com/sun0225SUN/camlife.app/tree/a1754fb2fd1788220465d69ab0ce1033dbd18e98) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 174 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `@tanstack/react-query`, `@tanstack/react-table`, `@testing-library/react`, `@trpc/server`, `@vitejs/plugin-react`, `better-auth`, `drizzle-orm`, `next`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 73 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@hookform/resolvers`, `@mapbox/mapbox-gl-language`, `@mapbox/mapbox-sdk`, `@next/bundle-analyzer`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@smastrom/react-rating`, `@svgr/webpack`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@testing-library/dom`, `@trpc/client`, `@trpc/react-query`, `@types/canvas-confetti`, `@types/mapbox__mapbox-sdk`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `blurhash`, `canvas-confetti`, `class-variance-authority`, `clsx`, `cmdk`, `compressorjs`, `drizzle-kit`, `drizzle-zod`, `exifreader`, `gsap`, `happy-dom`, `knip`, `lefthook`, `lucide-react`, `mapbox-gl`, `motion`, `nanoid`, `next-intl`, `next-themes`, `nextjs-toploader`, `postcss`, `postgres`, `react-day-picker`, `react-dropzone`, `react-intersection-observer`, `react-loading-indicators`, `react-map-gl`, `react-use`, `recharts`, `server-only`, `sonner`, `superjson`, `tailwind-merge`, `tw-animate-css`, `typescript`, `ua-parser-js`, `vaul`, `vite-tsconfig-paths`, `yet-another-react-lightbox`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sun0225SUN/camlife.app.git
cd camlife.app
git checkout a1754fb2fd1788220465d69ab0ce1033dbd18e98
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
