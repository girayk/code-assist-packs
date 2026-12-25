# Rules for react-i18next

This page shows the evidence for each of the 7 rules for `react-i18next`. The rules were reviewed for release 18.0.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`REACT-I18NEXT-001`](#react-i18next-001) | Warning | Catches known mistakes, no decision in real code | 0 | 252 | 0 | 0 | 0 | 3 of 3 |
| [`REACT-I18NEXT-002`](#react-i18next-002) | Warning | Catches known mistakes, decides in real code | 21 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`REACT-I18NEXT-003`](#react-i18next-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-I18NEXT-004`](#react-i18next-004) | Warning | Confirmed in real code | 289 | 2 | 2 | 0 | 0 | 6 of 6 |
| [`REACT-I18NEXT-005`](#react-i18next-005) | Warning | Catches known mistakes, decides in real code | 28 | 33 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-I18NEXT-006`](#react-i18next-006) | Warning | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`REACT-I18NEXT-007`](#react-i18next-007) | Warning | Catches known mistakes, decides in real code | 5,813 | 6 | 0 | 0 | 0 | 3 of 3 |

## REACT-I18NEXT-001

I18nextProvider is meant to receive the i18n instance it provides to its children. ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 252 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) with release 18.0.3: 1 of 1, [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 18.0.3: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 18.0.4: 1 of 1).

## REACT-I18NEXT-002

The consumer Node.js engine declaration must overlap the range supported by react-i18next. ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 0 stayed open. The rule reached a decision in 20 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) with release 18.0.3: 1 of 1, [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 18.0.3: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 18.0.4: 1 of 1).

## REACT-I18NEXT-003

react-i18next 18.0.0 removed the react-i18next/icu.macro Babel entry point and its placeholder exports (date, time, number, select, plural, selectOrdinal). The 18.0.3 package has no exports entry and no file at that path, so the specifier fails to resolve (ERR_PACKAGE_PATH_NOT_EXPORTED). ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/CHANGELOG.md#L26-L26))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) with release 18.0.3: 3 of 3, [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 18.0.3: 3 of 3, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 18.0.4: 3 of 3).

## REACT-I18NEXT-004

Trans decodes HTML entities in its output (text and attribute values) unconditionally since 18.0.0, so the shouldUnescape prop is ignored. In development, and only when i18next runs with debug: true, the component logs DEPRECATED_OPTION once per instance: 'Trans: shouldUnescape is ignored, Trans always decodes HTML entities now.' ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534))

- **Verdict:** Confirmed in real code.
- **Real code:** 289 checks passed and 2 stayed open. The rule reached a decision in 17 repositories.
- **Findings:** 2 right.
- **New projects:** 15 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) with release 18.0.3: 2 of 2, [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 18.0.3: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 18.0.4: 2 of 2).

## REACT-I18NEXT-005

react.transDefaultProps.shouldUnescape is the global form of the removed shouldUnescape switch: Trans reads it from the instance's react options on every render and the value never changes the output. In development with debug: true it logs DEPRECATED_OPTION. ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 28 checks passed and 33 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) with release 18.0.3: 2 of 2, [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 18.0.3: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 18.0.4: 2 of 2).

## REACT-I18NEXT-006

The second argument of withTranslation() is read for options.keyPrefix and options.withRef only, and WithTranslationProps declares i18n and useSuspense as props instead; any other option key is silently dropped by the HOC. ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/withTranslation.js#L5-L9))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) with release 18.0.3: 1 of 1, [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 18.0.3: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 18.0.4: 1 of 1).

## REACT-I18NEXT-007

useTranslation compares the nsMode option with the literal 'fallback' only: every other value (the documented default is 'default') makes the hook pass just the first namespace to getFixedT, so a misspelled value silently switches the lookup off. ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,813 checks passed and 6 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 983 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([SamTV12345/PodFetch](https://github.com/SamTV12345/PodFetch/tree/52b1e5574c04e28c6fc89ada4bfdb3f2f3628d73) with release 18.0.3: 1 of 1, [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 18.0.3: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 18.0.4: 1 of 1).

Every finding with its verdict is listed in [react-i18next.csv](react-i18next.csv).

[All rules](../rules.md)
