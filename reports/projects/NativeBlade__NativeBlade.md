# NativeBlade/NativeBlade

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [NativeBlade/NativeBlade](https://github.com/NativeBlade/NativeBlade) |
| Commit | [`72279c0`](https://github.com/NativeBlade/NativeBlade/tree/72279c04dca80a306f078351cf0e7ac0502f4622) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 148 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **No rule pack.** 2 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@docmd/core`, `@phosphor-icons/core`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NativeBlade/NativeBlade.git
cd NativeBlade
git checkout 72279c04dca80a306f078351cf0e7ac0502f4622
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
