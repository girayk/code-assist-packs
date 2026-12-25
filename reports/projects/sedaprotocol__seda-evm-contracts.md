# sedaprotocol/seda-evm-contracts

The scan reported no problems. 9 of the 13 checks stayed open.

| | |
|---|---|
| Project | [sedaprotocol/seda-evm-contracts](https://github.com/sedaprotocol/seda-evm-contracts), "EVM smart contracts enabling any blockchain to connect with the SEDA decentralized network" |
| Commit | [`5bc181b`](https://github.com/sedaprotocol/seda-evm-contracts/tree/5bc181b9f1371b9679487227a53a9ffee6c0824e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sedaprotocol__seda-evm-contracts.csv](sedaprotocol__seda-evm-contracts.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [tasks/common/deploy/helpers.ts:34](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/common/deploy/helpers.ts#L34) | A condition decides whether valibot#parse runs |
| 2 | `VALIBOT-006` | [tasks/common/params.ts:24](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/common/params.ts#L24) | Cannot verify valibot#parse ~run |
| 3 | `VALIBOT-007` | [tasks/common/params.ts:5](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/common/params.ts#L5) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-008` | [tasks/common/params.ts:5](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/common/params.ts#L5) | Unresolved argument of valibot#pipe |
| 5 | `VALIBOT-009` | [tasks/common/params.ts:5](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/common/params.ts#L5) | Unresolved argument of valibot#regex |
| 6 | `VALIBOT-015` | [tasks/tasks/deploy/core.ts:29](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/tasks/deploy/core.ts#L29) | Cannot verify valibot#optional ~run |
| 7 | `VALIBOT-015` | [tasks/tasks/deploy/core.ts:30](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/tasks/deploy/core.ts#L30) | Cannot verify valibot#optional ~run |
| 8 | `VALIBOT-015` | [tasks/tasks/deploy/proverBase.ts:23](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/tasks/deploy/proverBase.ts#L23) | Cannot verify valibot#optional ~run |
| 9 | `VALIBOT-015` | [tasks/tasks/deploy/proverBase.ts:24](https://github.com/sedaprotocol/seda-evm-contracts/blob/5bc181b9f1371b9679487227a53a9ffee6c0824e/tasks/tasks/deploy/proverBase.ts#L24) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.1.0 | 0 | 4 | 9 | 0 |
| **Total** | | **0** | **4** | **9** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 1 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 1 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 4 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@dotenvx/dotenvx`, `@nomicfoundation/hardhat-toolbox`, `@nomicfoundation/hardhat-verify`, `@openzeppelin/contracts`, `@openzeppelin/contracts-upgradeable`, `@openzeppelin/hardhat-upgrades`, `@openzeppelin/merkle-tree`, `dotenv`, `hardhat`, `prettier`, `prettier-plugin-solidity`, `rimraf`, `solhint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sedaprotocol/seda-evm-contracts.git
cd seda-evm-contracts
git checkout 5bc181b9f1371b9679487227a53a9ffee6c0824e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
