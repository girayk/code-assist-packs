# itsyoboieltr/bender-stack

The scan reported no problems. 17 of the 120 checks stayed open.

| | |
|---|---|
| Project | [itsyoboieltr/bender-stack](https://github.com/itsyoboieltr/bender-stack) |
| Commit | [`80b6e61`](https://github.com/itsyoboieltr/bender-stack/tree/80b6e61a3a399908db822f989c50e48358b01249) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 120 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 73 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **120** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [itsyoboieltr__bender-stack.csv](itsyoboieltr__bender-stack.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-FORM-006` | [lib/form.ts:7](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/lib/form.ts#L7) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 2 | `TQ-QUERY-001` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Unresolved argument of @tanstack/react-query#useQuery |
| 3 | `TQ-QUERY-001` | [app/(app)/index.tsx:27](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L27) | Unresolved argument of @tanstack/react-query#useMutation |
| 4 | `TQ-QUERY-001` | [components/todo.tsx:17](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/components/todo.tsx#L17) | Unresolved argument of @tanstack/react-query#useMutation |
| 5 | `TQ-QUERY-002` | [app/\_layout.tsx:140](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/_layout.tsx#L140) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 6 | `TQ-QUERY-006` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-012` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 8 | `TQ-QUERY-014` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 9 | `TQ-QUERY-015` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 10 | `TQ-QUERY-015` | [app/(app)/index.tsx:27](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L27) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 11 | `TQ-QUERY-015` | [components/todo.tsx:17](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/components/todo.tsx#L17) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 12 | `TQ-QUERY-016` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 13 | `TQ-QUERY-017` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 14 | `TQ-QUERY-019` | [app/(app)/index.tsx:23](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/app/%28app%29/index.tsx#L23) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 15 | `TRPC-010` | [server/trpc.ts:31](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/server/trpc.ts#L31) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-011` | [server/trpc.ts:31](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/server/trpc.ts#L31) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-012` | [server/trpc.ts:31](https://github.com/itsyoboieltr/bender-stack/blob/80b6e61a3a399908db822f989c50e48358b01249/server/trpc.ts#L31) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.90.6 | 0 | 26 | 13 | 0 |
| `zod` | 4.1.12 | 0 | 27 | 0 | 0 |
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 18 |
| `react` | 19.1.0 | 0 | 13 | 0 | 0 |
| `nodemailer` | 7.0.10 | 0 | 0 | 0 | 11 |
| `@trpc/server` | 11.7.1 | 0 | 3 | 3 | 0 |
| `@tanstack/react-form` | 1.23.8 | 0 | 2 | 1 | 0 |
| `better-auth` | 1.3.34 | 0 | 2 | 0 | 1 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **73** | **17** | **30** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 12 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 1 | 0 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 0 | 1 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 1 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 18 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.7 (rules cover 0.x), `nodemailer` 7.0.10 (rules cover 10.x), `tailwindcss` 3.4.17 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@better-auth/expo`, `@biomejs/biome`, `@formatjs/intl-locale`, `@formatjs/intl-pluralrules`, `@lingui/babel-plugin-lingui-macro`, `@lingui/core`, `@lingui/metro-transformer`, `@lingui/react`, `@react-email/components`, `@react-email/preview-server`, `@react-native-async-storage/async-storage`, `@rn-primitives/label`, `@rn-primitives/slot`, `@rn-primitives/types`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/bun`, `@types/negotiator`, `@types/nodemailer`, `@types/pg`, `@types/react`, `class-variance-authority`, `clsx`, `drizzle-kit`, `drizzle-zod`, `expo`, `expo-clipboard`, `expo-constants`, `expo-dev-client`, `expo-linking`, `expo-localization`, `expo-router`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `expo-web-browser`, `input-otp-native`, `lucide-react-native`, `nativewind`, `negotiator`, `react-email`, `react-native`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-toast-message`, `react-native-web`, `react-native-worklets`, `react-qr-code`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `ulidx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/itsyoboieltr/bender-stack.git
cd bender-stack
git checkout 80b6e61a3a399908db822f989c50e48358b01249
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
