# Rules for i18next

This page shows the evidence for each of the 14 rules for `i18next`. The rules were reviewed for release 27.2.12. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 13 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`I18NEXT-001`](#i18next-001) | Error | Catches known mistakes, decides in real code | 68 | 5 | 0 | 0 | 0 | 12 of 12 |
| [`I18NEXT-002`](#i18next-002) | Error | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`I18NEXT-003`](#i18next-003) | Error | Catches known mistakes, decides in real code | 36 | 11 | 0 | 0 | 0 | 12 of 12 |
| [`I18NEXT-004`](#i18next-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`I18NEXT-006`](#i18next-006) | Warning | Catches known mistakes, decides in real code | 37 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`I18NEXT-007`](#i18next-007) | Warning | Catches known mistakes, decides in real code | 83 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`I18NEXT-009`](#i18next-009) | Warning | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`I18NEXT-010`](#i18next-010) | Warning | Catches known mistakes, decides in real code | 4 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`I18NEXT-011`](#i18next-011) | Warning | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`I18NEXT-012`](#i18next-012) | Warning | Catches known mistakes, decides in real code | 46 | 37 | 0 | 0 | 0 | 18 of 18 |
| [`I18NEXT-013`](#i18next-013) | Warning | Catches known mistakes, decides in real code | 46 | 37 | 0 | 0 | 0 | 24 of 24 |
| [`I18NEXT-014`](#i18next-014) | Warning | Catches known mistakes, decides in real code | 46 | 37 | 0 | 0 | 0 | 6 of 6 |
| [`I18NEXT-015`](#i18next-015) | Warning | Catches known mistakes, decides in real code | 112 | 0 | 0 | 0 | 0 | 27 of 27 |
| [`I18NEXT-016`](#i18next-016) | Error | Catches known mistakes, decides in real code | 14 | 5 | 0 | 0 | 0 | 12 of 12 |

## I18NEXT-001

i18next.use() requires a module object with a type. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 68 checks passed and 5 stayed open. The rule reached a decision in 51 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 4 of 4, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 4 of 4, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 4 of 4).

## I18NEXT-002

addResource() requires language, namespace and key as separate strings. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L13-L19))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 4 of 4, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 4 of 4, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 4 of 4).

## I18NEXT-003

addResourceBundle() requires language and namespace as separate strings. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 36 checks passed and 11 stayed open. The rule reached a decision in 9 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 4 of 4, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 4 of 4, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 4 of 4).

## I18NEXT-004

addResources() requires language and namespace as separate strings. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L95-L96))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 4 of 4, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 4 of 4, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 4 of 4).

## I18NEXT-006

The consumer Node.js engine declaration must overlap the range supported by i18next. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 37 checks passed and 0 stayed open. The rule reached a decision in 33 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 1 of 1, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 1 of 1).

## I18NEXT-007

i18next.init() returns a promise that settles once the resources are loaded; a bare call discards it. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **Corrected:** with v2026.12.24, 4 findings were wrong. Now it is 0.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 3 of 3, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 3 of 3, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 3 of 3).

## I18NEXT-009

i18next.loadNamespaces() returns a promise that settles when the namespaces are loaded. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L666-L687))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 2 of 2, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 2 of 2).

## I18NEXT-010

i18next.loadLanguages() returns a promise that settles when the added languages are loaded. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L689-L722))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 2 of 2, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 2 of 2).

## I18NEXT-011

i18next.reloadResources() returns a promise that settles when the bundles are re-read. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L338-L367))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 2 of 2, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 2 of 2).

## I18NEXT-012

compatibilityJSON, initImmediate and showSupportNotice are removed from i18next 27; passing them is silently ignored. ([source](https://www.i18next.com/misc/migration-guide.md))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 46 checks passed and 37 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 18 of 18 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 6 of 6, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 6 of 6, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 6 of 6).

## I18NEXT-013

interpolation.prefixEscaped/suffixEscaped/nestingPrefixEscaped/nestingSuffixEscaped were removed in i18next 27 and are ignored. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 46 checks passed and 37 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 24 of 24 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 8 of 8, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 8 of 8, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 8 of 8).

## I18NEXT-014

init() always installs the Formatter and overwrites options.interpolation.format; a format function passed to init never runs. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 46 checks passed and 37 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 2 of 2, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 2 of 2).

## I18NEXT-015

An instance from createInstance() has the same promise-returning init(), changeLanguage(), loadNamespaces(), loadLanguages() and reloadResources(); a bare call discards the promise. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 112 checks passed and 0 stayed open. The rule reached a decision in 28 repositories.
- **Corrected:** with v2026.12.24, 3 findings were wrong. Now it is 0.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 27 of 27 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 9 of 9, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 9 of 9, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 9 of 9).

## I18NEXT-016

i18next.on(event, listener) splits the event name with events.split(' '), so a missing or non-string event throws a TypeError. ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 14 checks passed and 5 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([binwiederhier/ntfy](https://github.com/binwiederhier/ntfy/tree/052c966959cb0706943aed8359a0e627c2535d3e) with release 27.2.12: 4 of 4, [coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 27.2.7: 4 of 4, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 27.2.15: 4 of 4).

[All rules](../rules.md)
