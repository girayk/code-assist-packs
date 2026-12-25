# 0xCodez/bastion

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [0xCodez/bastion](https://github.com/0xCodez/bastion), "Close your router's backdoors, see where your traffic goes, speed up your Wi-Fi, and let AI agents watch your network." |
| Commit | [`6fca59b`](https://github.com/0xCodez/bastion/tree/6fca59ba7a25c62875d1cf3a2b3892f33da23931) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 82 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@anthropic-ai/sdk` | 1.3.0 | 0 | 0 | 0 | 0 |
| `openai` | 7.45.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `@anthropic-ai/sdk`, `openai`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/bricolage-grotesque`, `@fontsource/barlow`, `@fontsource/barlow-semi-condensed`, `@fontsource/jetbrains-mono`, `@fontsource/plus-jakarta-sans`, `@huggingface/transformers`, `electron`, `electron-builder`, `gsap`, `lenis`, `three`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/0xCodez/bastion.git
cd bastion
git checkout 6fca59ba7a25c62875d1cf3a2b3892f33da23931
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
