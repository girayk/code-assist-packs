# Format of the test reports

Every test report in this repository follows this format. It covers the reports on the behavior of the rule packs on public projects. All reports are in English.

## Files

| File | Content |
|---|---|
| `report.md` | The overview: totals, errors, warnings, performance, limits, results by library, all projects |
| `projects/<owner>__<repository>.md` | One page per project |
| `projects/<owner>__<repository>.csv` | Every check of that project. Lists over 250 KB are compressed (`.csv.gz`) |

The CSV columns are `library`, `rule`, `outcome`, `file`, `line` and `reason`. One row is one check. `reason` is the text that Code Assist recorded for an open check. Rows are sorted by rule, file and line, except that rows with a withheld location come last.

## Outcomes

A check is one rule applied to one place in the code. It has one of four outcomes, named after the result kinds of [SARIF 2.1.0](https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html).

| Outcome | SARIF | Meaning |
|---|---|---|
| Failed | `fail` | Code Assist found that the code breaks the rule |
| Passed | `pass` | The code follows the rule |
| Open | `open` | The source does not show enough to decide, so nothing is reported |
| Not applicable | `notApplicable` | The rule does not concern this place or the installed version |

A rule can make several checks on one line, for example one per argument. An open check is never counted as a pass.

A failed check is an **error** if the code certainly fails with the installed version, and otherwise a **warning**. A rule for errors only warns on a version that the pack has not reviewed.

## Review states

The report says whether a person or an AI assistant did the reviews.

| State | Meaning |
|---|---|
| Confirmed by running the code | We ran the project and saw the problem |
| Confirmed by reading the code | A reviewer read the code and the installed version of the library |
| Wrong finding | A reviewer found that the code is fine. The finding stays in the report |
| Not reviewed | Nobody has checked it yet |

## Sections

A project page has these sections, in this order. Leave out a section that has no content.

1. **Summary:** the result in one or two sentences, then the project, the commit, the versions of Code Assist and the packs, the test date and the number of source files.
2. **Results:** checks by outcome, with the total and a link to the list.
3. **Findings:** errors first. Each has its rule, source, severity, location, review state, problem and fix. An error also has evidence.
4. **Open checks:** checks by cause. State whether someone tested the cause. List the checks if there are 300 or fewer.
5. **Results by library**, with the results by rule folded.
6. **Not covered:** other major versions, libraries without matching code, dependencies without rules, files left out.
7. **Reproduce:** the commands.

`report.md` has these sections: summary, results, errors, warnings, performance, limits, results by library, projects, how the review works, about this format.

## Rules

- Every count has a list behind it, and the lengths match. The script that writes the pages stops if they differ.
- Every project is pinned to a commit, and every link to code uses that commit.
- Figures from an unfinished scan are marked as partial, with the number of projects.
- State the limits next to the results: how the projects were chosen, what was not measured and what outsiders cannot repeat.
- Leave out repositories that are no longer public on the day of publication, and say how many.
- Do not call a finding correct unless someone ran or read the code.
- If a warning can point to a security weakness, give the rule and the number of places, but not the file and line. The order of the rows must not reveal them either.
- Do not include secrets, local paths or anything from a private repository.

## Sources

- [SARIF 2.1.0](https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html): outcomes
- [Crater](https://forge.rust-lang.org/release/crater.html): confirmed results apart from unreviewed ones
- [ruff-ecosystem](https://github.com/astral-sh/ruff/tree/main/python/ruff-ecosystem): results per project, with long lists folded
- [SIGPLAN Empirical Evaluation Guidelines](https://www.sigplan.org/Resources/EmpiricalEvaluation): limits next to the claims
- [ACM Artifact Review and Badging](https://www.acm.org/publications/policies/artifact-review-and-badging-current): fixed versions, raw data and commands
