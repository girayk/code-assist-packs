# Rules for multer

This page shows the evidence for each of the 9 rules for `multer`. The rules were reviewed for release 2.5.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 9 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`MULTER-001`](#multer-001) | Warning | Catches known mistakes, decides in real code | 55 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`MULTER-002`](#multer-002) | Error | Catches known mistakes, decides in real code | 179 | 73 | 0 | 0 | 0 | 9 of 9 |
| [`MULTER-003`](#multer-003) | Error | Catches known mistakes, decides in real code | 166 | 84 | 0 | 0 | 0 | 9 of 9 |
| [`MULTER-004`](#multer-004) | Error | Catches known mistakes, decides in real code | 19 | 231 | 0 | 0 | 0 | 9 of 9 |
| [`MULTER-005`](#multer-005) | Error | Catches known mistakes, decides in real code | 154 | 96 | 0 | 0 | 0 | 6 of 6 |
| [`MULTER-006`](#multer-006) | Error | Catches known mistakes, decides in real code | 150 | 100 | 0 | 0 | 0 | 6 of 6 |
| [`MULTER-007`](#multer-007) | Error | Catches known mistakes, decides in real code | 153 | 97 | 0 | 0 | 0 | 6 of 6 |
| [`MULTER-008`](#multer-008) | Warning | Catches known mistakes, decides in real code | 156 | 96 | 0 | 0 | 0 | 3 of 3 |
| [`MULTER-009`](#multer-009) | Warning | Catches known mistakes, decides in real code | 139 | 113 | 0 | 0 | 0 | 3 of 3 |

## MULTER-001

The consumer Node.js engine declaration must overlap the range multer 2.5.0 supports (engines.node ">= 10.16.0"). ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 55 checks passed and 0 stayed open. The rule reached a decision in 53 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 1 of 1, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 1 of 1).

## MULTER-002

multer() accepts an options object or no argument; null, a string, a number, a boolean or a function throws TypeError('Expected object for argument options'). ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 179 checks passed and 73 stayed open. The rule reached a decision in 64 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 3 of 3, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 3 of 3).

## MULTER-003

streamHandler must be a function: multer 2.5.0 throws TypeError('Expected streamHandler to be a function') for any defined value that is not a function, including null. ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 166 checks passed and 84 stayed open. The rule reached a decision in 62 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 3 of 3, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 3 of 3).

## MULTER-004

multer 2.5.0 validates every limits.* value at construction: `limits.fileSize` must be a non-negative integer or Infinity, otherwise it throws TypeError 'Expected limits.fileSize to be a non-negative integer or Infinity'. ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 19 checks passed and 231 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 3 of 3, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 3 of 3).

## MULTER-005

multer 2.5.0 validates every limits.* value at construction: `limits.parts` must be a non-negative integer or Infinity, otherwise it throws TypeError 'Expected limits.parts to be a non-negative integer or Infinity'. ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 154 checks passed and 96 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 2 of 2, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 2 of 2).

## MULTER-006

multer 2.5.0 validates every limits.* value at construction: `limits.files` must be a non-negative integer or Infinity, otherwise it throws TypeError 'Expected limits.files to be a non-negative integer or Infinity'. ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 150 checks passed and 100 stayed open. The rule reached a decision in 59 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 2 of 2, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 2 of 2).

## MULTER-007

multer 2.5.0 validates every limits.* value at construction: `limits.fields` must be a non-negative integer or Infinity, otherwise it throws TypeError 'Expected limits.fields to be a non-negative integer or Infinity'. ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 153 checks passed and 97 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 2 of 2, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 2 of 2).

## MULTER-008

limits must be an object (or, since 2.4.0, a function of the request). Multer passes anything truthy that is not a function to validateLimits, which enumerates its keys and throws TypeError for the first value that is not a non-negative integer or Infinity. ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 156 checks passed and 96 stayed open. The rule reached a decision in 61 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 1 of 1, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 1 of 1).

## MULTER-009

`fileFilter` is called as a function for every file; a truthy non-function value (for example a string or an object) fails at request time instead of at construction. A falsy value, including null, falls back to allowAll. ([source](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 139 checks passed and 113 stayed open. The rule reached a decision in 55 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 2.2.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 2.2.0: 1 of 1, [omarigg04/ml-dash](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) with release 2.5.0: 1 of 1).

[All rules](../rules.md)
