# Blaqted1/Sung-1.0_DCx_Version

The scan reported no problems. 6 of the 6 checks stayed open.

| | |
|---|---|
| Project | [Blaqted1/Sung-1.0_DCx_Version](https://github.com/Blaqted1/Sung-1.0_DCx_Version) |
| Commit | [`4b4aa66`](https://github.com/Blaqted1/Sung-1.0_DCx_Version/tree/4b4aa662fc92a5a5be36c122ed687e48fece0927) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 104 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Blaqted1__Sung-1.0_DCx_Version.csv](Blaqted1__Sung-1.0_DCx_Version.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SEQUELIZE-005` | [config.js:15](https://github.com/Blaqted1/Sung-1.0_DCx_Version/blob/4b4aa662fc92a5a5be36c122ed687e48fece0927/config.js#L15) | A condition decides whether sequelize#Sequelize runs |
| 2 | `SEQUELIZE-005` | [config.js:20](https://github.com/Blaqted1/Sung-1.0_DCx_Version/blob/4b4aa662fc92a5a5be36c122ed687e48fece0927/config.js#L20) | A condition decides whether sequelize#Sequelize runs |
| 3 | `SEQUELIZE-009` | [config.js:15](https://github.com/Blaqted1/Sung-1.0_DCx_Version/blob/4b4aa662fc92a5a5be36c122ed687e48fece0927/config.js#L15) | A condition decides whether sequelize#Sequelize runs |
| 4 | `SEQUELIZE-009` | [config.js:20](https://github.com/Blaqted1/Sung-1.0_DCx_Version/blob/4b4aa662fc92a5a5be36c122ed687e48fece0927/config.js#L20) | A condition decides whether sequelize#Sequelize runs |
| 5 | `SEQUELIZE-010` | [config.js:15](https://github.com/Blaqted1/Sung-1.0_DCx_Version/blob/4b4aa662fc92a5a5be36c122ed687e48fece0927/config.js#L15) | A condition decides whether sequelize#Sequelize runs |
| 6 | `SEQUELIZE-010` | [config.js:20](https://github.com/Blaqted1/Sung-1.0_DCx_Version/blob/4b4aa662fc92a5a5be36c122ed687e48fece0927/config.js#L20) | A condition decides whether sequelize#Sequelize runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `sequelize` | 6.37.3 | 0 | 0 | 6 | 0 |
| `axios` | 1.7.2 | 0 | 0 | 0 | 0 |
| `pg` | 8.12.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **6** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios`, `pg` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 40 bundled or binary files were left out.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`baileys`, `browser-id3-writer`, `cheerio`, `cookie`, `dotenv`, `file-type`, `fluent-ffmpeg`, `form-data`, `fs-extra`, `google-tts-api`, `googleapis`, `got`, `heroku-client`, `jimp`, `link-preview-js`, `moment`, `node-cron`, `node-fetch`, `node-webpmux`, `pdfkit`, `pino-pretty`, `pm2`, `qrcode-reader`, `qrcode-terminal`, `sharp`, `simple-git`, `sqlite3`, `translate-google-api`, `youtubei.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Blaqted1/Sung-1.0_DCx_Version.git
cd Sung-1.0_DCx_Version
git checkout 4b4aa662fc92a5a5be36c122ed687e48fece0927
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
