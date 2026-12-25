# Rules for tailwindcss

This page shows the evidence for each of the 6 rules for `tailwindcss`. The rules were reviewed for release 4.3.5. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TAILWIND-001`](#tailwind-001) | Error | Catches known mistakes, decides in real code | 13 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TAILWIND-002`](#tailwind-002) | Error | Catches known mistakes, decides in real code | 3 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`TAILWIND-003`](#tailwind-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TAILWIND-004`](#tailwind-004) | Warning | Catches known mistakes, decides in real code | 15 | 2 | 0 | 0 | 0 | 9 of 9 |
| [`TAILWIND-005`](#tailwind-005) | Warning | Catches known mistakes, decides in real code | 16 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`TAILWIND-006`](#tailwind-006) | Warning | Catches known mistakes, decides in real code | 14 | 3 | 0 | 0 | 0 | 9 of 9 |

## TAILWIND-001

compile() parses its first argument and rejects with a TypeError when it is missing. ([source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 13 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.3.3: 3 of 3, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 4.3.5: 3 of 3).

## TAILWIND-002

__unstable__loadDesignSystem() parses its first argument and rejects with a TypeError without a CSS string. ([source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L866-L869))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 1 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.3.3: 3 of 3, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 4.3.5: 3 of 3).

## TAILWIND-003

Tailwind CSS 4 is not a PostCSS plugin: calling the tailwindcss package as one throws. ([source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.3.3: 2 of 2, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 4.3.5: 2 of 2).

## TAILWIND-004

CompileOptions only reads base, from, polyfills, loadModule and loadStylesheet; any other option key is silently ignored. ([source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 2 stayed open. The rule reached a decision in 12 repositories.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.3.3: 3 of 3, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 4.3.5: 3 of 3).

## TAILWIND-005

loadModule must be a function; when a @plugin or @config rule needs it and the value is not callable, the compiler throws a TypeError. The error 'No `loadModule` function provided to `compile`' appears only when the option is omitted. ([source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 16 checks passed and 1 stayed open. The rule reached a decision in 12 repositories.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.3.3: 3 of 3, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 4.3.5: 3 of 3).

## TAILWIND-006

loadStylesheet must be a function; when an @import needs it and the value is not callable, the compiler throws a TypeError. The error 'No `loadStylesheet` function provided to `compile`' appears only when the option is omitted. ([source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 14 checks passed and 3 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 4.3.3: 3 of 3, [Yeasifjanimishad/Elite-Mess-Management](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) with release 4.3.5: 3 of 3).

[All rules](../rules.md)
