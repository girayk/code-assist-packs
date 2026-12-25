# Nevercold/caldav-provider-server

The scan reported no problems. 4 of the 9 checks stayed open.

| | |
|---|---|
| Project | [Nevercold/caldav-provider-server](https://github.com/Nevercold/caldav-provider-server), "CalDAV server library (RFC 4791, 6578, 6638, 6764) that keeps no data of its own: everything goes through a provider you implement. Ships with a Fastify plugin." |
| Commit | [`fe461c9`](https://github.com/Nevercold/caldav-provider-server/tree/fe461c9f20cb191dafb9b7576f96c5b73705155a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Nevercold__caldav-provider-server.csv](Nevercold__caldav-provider-server.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-005` | [example/server.ts:80](https://github.com/Nevercold/caldav-provider-server/blob/fe461c9f20cb191dafb9b7576f96c5b73705155a/example/server.ts#L80) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-006` | [example/server.ts:80](https://github.com/Nevercold/caldav-provider-server/blob/fe461c9f20cb191dafb9b7576f96c5b73705155a/example/server.ts#L80) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-014` | [test/fastify.test.ts:12](https://github.com/Nevercold/caldav-provider-server/blob/fe461c9f20cb191dafb9b7576f96c5b73705155a/test/fastify.test.ts#L12) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-016` | [test/fastify.test.ts:12](https://github.com/Nevercold/caldav-provider-server/blob/fe461c9f20cb191dafb9b7576f96c5b73705155a/test/fastify.test.ts#L12) | Cannot verify fastify#default bodyLimit |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.8 | 0 | 2 | 4 | 2 |
| `vitest` | 5.1.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **3** | **4** | **2** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 0 | 1 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 0 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@xmldom/xmldom`, `ical-generator`, `ical.js`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Nevercold/caldav-provider-server.git
cd caldav-provider-server
git checkout fe461c9f20cb191dafb9b7576f96c5b73705155a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
