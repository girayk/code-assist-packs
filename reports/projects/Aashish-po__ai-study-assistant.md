# Aashish-po/ai-study-assistant

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Aashish-po/ai-study-assistant](https://github.com/Aashish-po/ai-study-assistant) |
| Commit | [`c323efd`](https://github.com/Aashish-po/ai-study-assistant/tree/c323efd72c16f847b20f795a9bcaf260e88d9e53) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 86 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-query`, `@trpc/server`, `axios`, `drizzle-orm`, `express`, `jose`, `mysql2`, `react`, `react-dom`, `tailwindcss`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@expo/metro-runtime`, `@expo/ngrok`, `@expo/vector-icons`, `@react-native-async-storage/async-storage`, `@react-navigation/bottom-tabs`, `@react-navigation/elements`, `@react-navigation/native`, `@trpc/client`, `@trpc/react-query`, `@types/cookie`, `@types/express`, `@types/node`, `@types/qrcode`, `@types/react`, `autoprefixer`, `clsx`, `concurrently`, `cookie`, `cross-env`, `dotenv`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-config-expo`, `expo`, `expo-asset`, `expo-audio`, `expo-build-properties`, `expo-constants`, `expo-document-picker`, `expo-file-system`, `expo-font`, `expo-haptics`, `expo-image`, `expo-image-picker`, `expo-keep-awake`, `expo-linking`, `expo-notifications`, `expo-print`, `expo-router`, `expo-secure-store`, `expo-sharing`, `expo-splash-screen`, `expo-status-bar`, `expo-symbols`, `expo-system-ui`, `expo-video`, `expo-web-browser`, `nativewind`, `package-name`, `postcss`, `prettier`, `qrcode`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-web`, `react-native-worklets`, `superjson`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Aashish-po/ai-study-assistant.git
cd ai-study-assistant
git checkout c323efd72c16f847b20f795a9bcaf260e88d9e53
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
