# Plovatto/SparkChat

The scan reported no problems. 29 of the 3,501 checks stayed open.

| | |
|---|---|
| Project | [Plovatto/SparkChat](https://github.com/Plovatto/SparkChat) |
| Commit | [`a737fb0`](https://github.com/Plovatto/SparkChat/tree/a737fb0367218b331082419d8e329361d44353c8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,003 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,501 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,154 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 318 | The rule does not concern this place or the installed version |
| **Total** | **3,501** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Plovatto__SparkChat.csv.gz](Plovatto__SparkChat.csv.gz).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/lib/format/date.ts:61](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/lib/format/date.ts#L61) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-009` | [src/lib/format/date.ts:56](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/lib/format/date.ts#L56) | Unresolved argument of date-fns#parseISO |
| 3 | `REACT-005` | [src/features/chat/hooks/useJumpToMessage.ts:12](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/chat/hooks/useJumpToMessage.ts#L12) | Unresolved argument of react#useContext |
| 4 | `REACT-013` | [src/features/calls/CallProvider.tsx:146](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/CallProvider.tsx#L146) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [src/features/calls/group/use-group-call-api.ts:28](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/group/use-group-call-api.ts#L28) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [src/features/calls/group/use-group-call-api.ts:29](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/group/use-group-call-api.ts#L29) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-013` | [src/features/calls/lib/call-settings.ts:190](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/lib/call-settings.ts#L190) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-013` | [src/features/calls/lib/call-settings.ts:267](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/lib/call-settings.ts#L267) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [src/features/chat/hooks/useContactTrust.ts:14](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/chat/hooks/useContactTrust.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [src/features/chat/hooks/useContactTrust.ts:15](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/chat/hooks/useContactTrust.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-013` | [src/features/gifs/hooks/useGifGallery.ts:15](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/gifs/hooks/useGifGallery.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [src/features/key-transparency/components/KeyTransparencyBanner.tsx:15](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/key-transparency/components/KeyTransparencyBanner.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-014` | [src/features/calls/CallProvider.tsx:146](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/CallProvider.tsx#L146) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-014` | [src/features/calls/group/use-group-call-api.ts:28](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/group/use-group-call-api.ts#L28) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-014` | [src/features/calls/group/use-group-call-api.ts:29](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/group/use-group-call-api.ts#L29) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-014` | [src/features/calls/lib/call-settings.ts:190](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/lib/call-settings.ts#L190) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-014` | [src/features/calls/lib/call-settings.ts:267](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/lib/call-settings.ts#L267) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-014` | [src/features/chat/components/ContactKeyBanner.tsx:50](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/chat/components/ContactKeyBanner.tsx#L50) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-014` | [src/features/chat/hooks/useContactTrust.ts:14](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/chat/hooks/useContactTrust.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-014` | [src/features/gifs/hooks/useGifGallery.ts:15](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/gifs/hooks/useGifGallery.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-014` | [src/features/key-transparency/components/KeyTransparencyBanner.tsx:15](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/key-transparency/components/KeyTransparencyBanner.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-DOM-001` | [src/features/landing/entry-client.tsx:37](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/landing/entry-client.tsx#L37) | A condition decides whether react-dom/client#createRoot runs |
| 23 | `REACT-DOM-002` | [src/features/landing/entry-client.tsx:35](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/landing/entry-client.tsx#L35) | A condition decides whether react-dom/client#hydrateRoot runs |
| 24 | `REACT-DOM-003` | [src/components/common/ColorPicker.tsx:303](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/components/common/ColorPicker.tsx#L303) | A condition decides whether react-dom#createPortal runs |
| 25 | `REACT-DOM-003` | [src/components/common/Dropdown.tsx:225](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/components/common/Dropdown.tsx#L225) | A condition decides whether react-dom#createPortal runs |
| 26 | `REACT-DOM-003` | [src/features/calls/components/IncomingCallModal.tsx:144](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/calls/components/IncomingCallModal.tsx#L144) | A condition decides whether react-dom#createPortal runs |
| 27 | `REACT-DOM-003` | [src/features/emoji/components/EmojiPickerPopover.tsx:214](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/emoji/components/EmojiPickerPopover.tsx#L214) | A condition decides whether react-dom#createPortal runs |
| 28 | `REACT-I18NEXT-001` | [src/features/landing/entry-client.tsx:27](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/landing/entry-client.tsx#L27) | Cannot verify react-i18next#I18nextProvider i18n |
| 29 | `REACT-I18NEXT-001` | [src/features/landing/entry-server.tsx:25](https://github.com/Plovatto/SparkChat/blob/a737fb0367218b331082419d8e329361d44353c8/src/features/landing/entry-server.tsx#L25) | Cannot verify react-i18next#I18nextProvider i18n |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,126 | 0 | 317 |
| `react` | 19.3.1 | 0 | 958 | 19 | 0 |
| `vitest` | 5.1.2 | 0 | 882 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 162 | 2 | 0 |
| `react-dom` | 19.3.1 | 0 | 16 | 6 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 1 | 2 | 0 |
| `i18next` | 27.2.12 | 0 | 2 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **3,154** | **29** | **318** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 6 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 13 | 9 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 13 | 9 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 300 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 55 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 550 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 15 | 4 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 2 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 161 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 258 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 93 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 258 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 93 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 258 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 34 | 0 | 59 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 11 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 27 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 258 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 93 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 77 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 293 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 74 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 346 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 91 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@jitsi/rnnoise-wasm`, `@lhci/cli`, `@mkljczk/bergamot-translator`, `@testing-library/dom`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `bootstrap`, `dependency-cruiser`, `emojibase-data`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fake-indexeddb`, `fast-check`, `frimousse`, `jscpd`, `jsdom`, `knip`, `libsodium-wrappers-sumo`, `pdfjs-dist`, `postcss`, `qrcode`, `react-bootstrap`, `react-easy-crop`, `react-icons`, `socket.io-client`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Plovatto/SparkChat.git
cd SparkChat
git checkout a737fb0367218b331082419d8e329361d44353c8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
