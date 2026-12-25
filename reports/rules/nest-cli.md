# Rules for @nestjs/cli

This page shows the evidence for each of the 1 rule for `@nestjs/cli`. The rules were reviewed for release 12.0.15. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-CLI-001`](#nest-cli-001) | Error | Catches known mistakes, decides in real code | 206 | 0 | 0 | 0 | 0 | 6 of 6 |

## NEST-CLI-001

The Nest CLI parses a nonempty nest-cli.json as strict JSON. A comment, a trailing comma, a byte order mark or the value null stops every command that loads the file. ([source](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 206 checks passed and 0 stayed open. The rule reached a decision in 179 repositories.
- **New projects:** 58 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.0.8: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.15: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.0.15: 2 of 2).

[All rules](../rules.md)
