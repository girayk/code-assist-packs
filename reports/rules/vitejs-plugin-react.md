# Rules for @vitejs/plugin-react

This page shows the evidence for each of the 7 rules for `@vitejs/plugin-react`. The rules were reviewed for release 6.3.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`VITE-REACT-001`](#vite-react-001) | Warning | Catches known mistakes, decides in real code | 132 | 0 | 0 | 0 | 0 | 5 of 5 |
| [`VITE-REACT-002`](#vite-react-002) | Warning | Confirmed in real code | 570 | 10 | 2 | 0 | 0 | 5 of 5 |
| [`VITE-REACT-003`](#vite-react-003) | Warning | Catches known mistakes, decides in real code | 572 | 10 | 0 | 0 | 0 | 10 of 10 |
| [`VITE-REACT-004`](#vite-react-004) | Warning | Catches known mistakes, decides in real code | 572 | 10 | 0 | 0 | 0 | 5 of 5 |
| [`VITE-REACT-005`](#vite-react-005) | Warning | Confirmed in real code | 367 | 10 | 1 | 0 | 0 | 4 of 4 |
| [`VITE-REACT-006`](#vite-react-006) | Warning | Catches known mistakes, decides in real code | 550 | 9 | 0 | 0 | 0 | 5 of 5 |
| [`VITE-REACT-007`](#vite-react-007) | Warning | Catches known mistakes, decides in real code | 2 | 10 | 0 | 0 | 0 | 5 of 5 |

## VITE-REACT-001

The consumer Node.js engine declaration must overlap the range supported by @vitejs/plugin-react. ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 132 checks passed and 0 stayed open. The rule reached a decision in 119 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 5 of 5 caught ([BAECHAN/link-sphere-admin](https://github.com/BAECHAN/link-sphere-admin/tree/f6ea55e46d883d801b6b5a36b20c45b9c95f3e52) with release 6.4.0: 1 of 1, [mosab3482/wasla](https://github.com/mosab3482/wasla/tree/4ea2b985e1672fef825f03e6c2da3736a4a98337) with release 6.4.0: 1 of 1, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.3.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 6.0.5: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 6.3.1: 1 of 1).

## VITE-REACT-002

`babel` was removed from the react() options in @vitejs/plugin-react 6.0.0: babel is no longer a dependency and every transform now runs through Oxc, so the key is never read. ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119))

- **Verdict:** Confirmed in real code.
- **Real code:** 570 checks passed and 10 stayed open. The rule reached a decision in 296 repositories.
- **Findings:** 2 right.
- **New projects:** 62 decisions, no findings.
- **Known mistakes:** 5 of 5 caught ([BAECHAN/link-sphere-admin](https://github.com/BAECHAN/link-sphere-admin/tree/f6ea55e46d883d801b6b5a36b20c45b9c95f3e52) with release 6.4.0: 1 of 1, [mosab3482/wasla](https://github.com/mosab3482/wasla/tree/4ea2b985e1672fef825f03e6c2da3736a4a98337) with release 6.4.0: 1 of 1, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.3.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 6.0.5: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 6.3.1: 1 of 1).

## VITE-REACT-003

`fastRefresh` and `jsxPure` were removed in @vitejs/plugin-react 4.0.0 and are still absent from the 6.x `Options` interface; neither key is read by the plugin. ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 572 checks passed and 10 stayed open. The rule reached a decision in 296 repositories.
- **New projects:** 62 decisions, no findings.
- **Known mistakes:** 10 of 10 caught ([BAECHAN/link-sphere-admin](https://github.com/BAECHAN/link-sphere-admin/tree/f6ea55e46d883d801b6b5a36b20c45b9c95f3e52) with release 6.4.0: 2 of 2, [mosab3482/wasla](https://github.com/mosab3482/wasla/tree/4ea2b985e1672fef825f03e6c2da3736a4a98337) with release 6.4.0: 2 of 2, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.3.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 6.0.5: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 6.3.1: 2 of 2).

## VITE-REACT-004

`disableOxcRecommendation` was removed in @vitejs/plugin-react 5.0.0-beta.0 together with the `@vitejs/plugin-react-oxc` recommendation; the 6.x plugin never reads it. ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 572 checks passed and 10 stayed open. The rule reached a decision in 296 repositories.
- **New projects:** 62 decisions, no findings.
- **Known mistakes:** 5 of 5 caught ([BAECHAN/link-sphere-admin](https://github.com/BAECHAN/link-sphere-admin/tree/f6ea55e46d883d801b6b5a36b20c45b9c95f3e52) with release 6.4.0: 1 of 1, [mosab3482/wasla](https://github.com/mosab3482/wasla/tree/4ea2b985e1672fef825f03e6c2da3736a4a98337) with release 6.4.0: 1 of 1, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.3.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 6.0.5: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 6.3.1: 1 of 1).

## VITE-REACT-005

`compiler.logDiagnostics` is deprecated since 6.1.2: the plugin strips the key and maps it onto oxc-transform-react's `reportDiagnostics`, so the option only exists for backwards compatibility. ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45))

- **Verdict:** Confirmed in real code.
- **Applies from** release 6.1.2 on.
- **Real code:** 367 checks passed and 10 stayed open. The rule reached a decision in 191 repositories.
- **Findings:** 1 right.
- **New projects:** 42 decisions, no findings.
- **Known mistakes:** 4 of 4 caught ([BAECHAN/link-sphere-admin](https://github.com/BAECHAN/link-sphere-admin/tree/f6ea55e46d883d801b6b5a36b20c45b9c95f3e52) with release 6.4.0: 1 of 1, [mosab3482/wasla](https://github.com/mosab3482/wasla/tree/4ea2b985e1672fef825f03e6c2da3736a4a98337) with release 6.4.0: 1 of 1, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.3.0: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 6.3.1: 1 of 1).
- **Not counted:** 1 try, because the rule starts with release 6.1.2.

## VITE-REACT-006

`compiler` needs the optional peer `oxc-transform-react`: the config hook fails with "React Compiler requires the optional `oxc-transform-react` package. Install it in your project before enabling `react({ compiler: true })`." and this project declares no `oxc-transform-react`. ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 550 checks passed and 9 stayed open. The rule reached a decision in 286 repositories.
- **New projects:** 62 decisions, no findings.
- **Known mistakes:** 5 of 5 caught ([BAECHAN/link-sphere-admin](https://github.com/BAECHAN/link-sphere-admin/tree/f6ea55e46d883d801b6b5a36b20c45b9c95f3e52) with release 6.4.0: 1 of 1, [mosab3482/wasla](https://github.com/mosab3482/wasla/tree/4ea2b985e1672fef825f03e6c2da3736a4a98337) with release 6.4.0: 1 of 1, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.3.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 6.0.5: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 6.3.1: 1 of 1).

## VITE-REACT-007

With `jsxRuntime: 'classic'` the config hook returns `{ oxc: { jsx: { runtime: 'classic', refresh } } }` and never forwards `importSource`, so `jsxImportSource` does not change the JSX output; it still changes which `jsx-runtime` modules the plugin adds to `optimizeDeps.include`. ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 10 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 5 of 5 caught ([BAECHAN/link-sphere-admin](https://github.com/BAECHAN/link-sphere-admin/tree/f6ea55e46d883d801b6b5a36b20c45b9c95f3e52) with release 6.4.0: 1 of 1, [mosab3482/wasla](https://github.com/mosab3482/wasla/tree/4ea2b985e1672fef825f03e6c2da3736a4a98337) with release 6.4.0: 1 of 1, [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) with release 6.3.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 6.0.5: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 6.3.1: 1 of 1).

Every finding with its verdict is listed in [vitejs-plugin-react.csv](vitejs-plugin-react.csv).

[All rules](../rules.md)
