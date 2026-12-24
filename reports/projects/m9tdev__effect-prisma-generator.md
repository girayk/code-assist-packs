# m9tdev/effect-prisma-generator

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [m9tdev/effect-prisma-generator](https://github.com/m9tdev/effect-prisma-generator), "Prisma generator for Effect" |
| Commit | [`9f2ab38`](https://github.com/m9tdev/effect-prisma-generator/tree/9f2ab388ec62bd0ff904b0dc51d91616a6ff1b82) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@prisma/client` | 7.8.0 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `@prisma/client` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@prisma/client`, so their rules did not run.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@effect/platform-node`, `@effect/vitest`, `@prisma/adapter-better-sqlite3`, `@prisma/generator-helper`, `@types/node`, `effect`, `oxfmt`, `oxlint`, `prisma`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/m9tdev/effect-prisma-generator.git
cd effect-prisma-generator
git checkout 9f2ab388ec62bd0ff904b0dc51d91616a6ff1b82
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
