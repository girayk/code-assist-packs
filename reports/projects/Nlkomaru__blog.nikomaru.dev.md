# Nlkomaru/blog.nikomaru.dev

The scan reported no problems. 1 of the 14 checks stayed open.

| | |
|---|---|
| Project | [Nlkomaru/blog.nikomaru.dev](https://github.com/Nlkomaru/blog.nikomaru.dev) |
| Commit | [`a19885c`](https://github.com/Nlkomaru/blog.nikomaru.dev/tree/a19885c628ccad59e67e390d2972fe8133a74a02) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 14 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **14** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Nlkomaru__blog.nikomaru.dev.csv](Nlkomaru__blog.nikomaru.dev.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [app/lib/auth.ts:20](https://github.com/Nlkomaru/blog.nikomaru.dev/blob/a19885c628ccad59e67e390d2972fe8133a74a02/app/lib/auth.ts#L20) | Cannot verify better-auth#betterAuth secret |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 10 | 0 | 0 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| `hono` | 4.13.24 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **11** | **1** | **2** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.24 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@jsquash/avif`, `@mdxeditor/editor`, `@mdxeditor/gurx`, `@morinoparty/hagaki`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `@varlock/aws-secrets-plugin`, `@void/react`, `cf`, `lexical`, `rehype-react`, `remark-directive`, `remark-gfm`, `remark-rehype`, `typescript`, `varlock`, `vite-plus`, `void`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Nlkomaru/blog.nikomaru.dev.git
cd blog.nikomaru.dev
git checkout a19885c628ccad59e67e390d2972fe8133a74a02
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
