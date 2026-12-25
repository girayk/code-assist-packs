# MeteorProxy/meteor-old

The scan reported no problems.

| | |
|---|---|
| Project | [MeteorProxy/meteor-old](https://github.com/MeteorProxy/meteor-old), "The modern interception proxy you've been waiting for" |
| Commit | [`cf5caa0`](https://github.com/MeteorProxy/meteor-old/tree/cf5caa081a8014af30695b21918c656fc42b0d0a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MeteorProxy__meteor-old.csv](MeteorProxy__meteor-old.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.0.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fastify/static`, `@mercuryworkshop/bare-mux`, `@mercuryworkshop/epoxy-transport`, `@mercuryworkshop/wisp-js`, `@types/estraverse`, `@types/estree`, `@types/node`, `@types/set-cookie-parser`, `@webreflection/idb-map`, `astring`, `consola`, `cookie-es`, `dom-serializer`, `domhandler`, `domutils`, `esbuild`, `esbuild-plugin-copy`, `estraverse`, `htmlparser2`, `meriyah`, `prettier`, `rimraf`, `set-cookie-parser`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MeteorProxy/meteor-old.git
cd meteor-old
git checkout cf5caa081a8014af30695b21918c656fc42b0d0a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
