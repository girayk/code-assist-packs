# Vanilla-IceCream/fastify-i18n

The scan reported no problems.

| | |
|---|---|
| Project | [Vanilla-IceCream/fastify-i18n](https://github.com/Vanilla-IceCream/fastify-i18n), "Internationalization plugin for Fastify. Built upon node-polyglot." |
| Commit | [`d21f01c`](https://github.com/Vanilla-IceCream/fastify-i18n/tree/d21f01ce3f668a1755aa9dfdadfd6e72f538157d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 46 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **5** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Vanilla-IceCream__fastify-i18n.csv](Vanilla-IceCream__fastify-i18n.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.0.0, 5.8.5 | 0 | 3 | 0 | 0 |
| `vitest` | 2.1.1 | 0 | 0 | 0 | 2 |
| `vite` | 5.4.6, 8.0.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **0** | **2** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 5.4.6 (rules cover 8.x), `vitest` 2.1.1 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/one-line-logger`, `@types/node`, `@types/node-polyglot`, `@vitest/coverage-v8`, `fastify-plugin`, `message-interpolation`, `node-polyglot`, `process-envify`, `typescript`, `vite-plugin-dts`, `vite-plugin-fastify`, `vite-plugin-fastify-routes`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Vanilla-IceCream/fastify-i18n.git
cd fastify-i18n
git checkout d21f01ce3f668a1755aa9dfdadfd6e72f538157d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
