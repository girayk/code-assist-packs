# JWhite212/medication-tracker

The scan reported 2 warnings. The review could not say for certain whether they are right.

| | |
|---|---|
| Project | [JWhite212/medication-tracker](https://github.com/JWhite212/medication-tracker) |
| Commit | [`f89d9a2`](https://github.com/JWhite212/medication-tracker/tree/f89d9a2b445478d07677cd05810660d6c983e611) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 528 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,666 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 1,284 | The code follows the rule |
| Open | 100 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 280 | The rule does not concern this place or the installed version |
| **Total** | **1,666** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JWhite212__medication-tracker.csv](JWhite212__medication-tracker.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 2 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Unclear |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 76 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| **Total** | **100** | |

<details>
<summary>All 100 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-018` | [scripts/seed-demo.ts:250](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/scripts/seed-demo.ts#L250) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 2 | `DRIZZLE-018` | [scripts/seed-demo.ts:291](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/scripts/seed-demo.ts#L291) | Unresolved argument of drizzle-orm/neon-http#drizzle |
| 3 | `SVELTE-005` | [tests/unit/medication-form-controls-ssr.test.ts:285](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-form-controls-ssr.test.ts#L285) | Cannot verify svelte/server#render csp.nonce |
| 4 | `SVELTE-005` | [tests/unit/medication-form-controls-ssr.test.ts:291](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-form-controls-ssr.test.ts#L291) | Cannot verify svelte/server#render csp.nonce |
| 5 | `SVELTE-005` | [tests/unit/stock-pause-ui-ssr.test.ts:144](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/stock-pause-ui-ssr.test.ts#L144) | Cannot verify svelte/server#render csp.nonce |
| 6 | `SVELTE-006` | [tests/unit/accessible-pickers-focus.svelte.test.ts:57](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/accessible-pickers-focus.svelte.test.ts#L57) | Cannot verify svelte#mount target, anchor, renderer |
| 7 | `SVELTE-006` | [tests/unit/accessible-pickers-focus.svelte.test.ts:92](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/accessible-pickers-focus.svelte.test.ts#L92) | Cannot verify svelte#mount target, anchor, renderer |
| 8 | `SVELTE-006` | [tests/unit/accessible-pickers-focus.svelte.test.ts:141](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/accessible-pickers-focus.svelte.test.ts#L141) | Cannot verify svelte#mount target, anchor, renderer |
| 9 | `SVELTE-006` | [tests/unit/app-layout-accent-tokens.test.ts:64](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/app-layout-accent-tokens.test.ts#L64) | Cannot verify svelte#mount target, anchor, renderer |
| 10 | `SVELTE-006` | [tests/unit/app-layout-dose-writes.test.ts:74](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/app-layout-dose-writes.test.ts#L74) | Cannot verify svelte#mount target, anchor, renderer |
| 11 | `SVELTE-006` | [tests/unit/app-shell-scroll.test.ts:70](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/app-shell-scroll.test.ts#L70) | Cannot verify svelte#mount target, anchor, renderer |
| 12 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:23](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L23) | Cannot verify svelte#mount target, anchor, renderer |
| 13 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:46](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L46) | Cannot verify svelte#mount target, anchor, renderer |
| 14 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:61](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L61) | Cannot verify svelte#mount target, anchor, renderer |
| 15 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:85](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L85) | Cannot verify svelte#mount target, anchor, renderer |
| 16 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:97](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L97) | Cannot verify svelte#mount target, anchor, renderer |
| 17 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:111](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L111) | Cannot verify svelte#mount target, anchor, renderer |
| 18 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:131](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L131) | Cannot verify svelte#mount target, anchor, renderer |
| 19 | `SVELTE-006` | [tests/unit/button-mount.svelte.test.ts:159](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L159) | Cannot verify svelte#mount target, anchor, renderer |
| 20 | `SVELTE-006` | [tests/unit/dashboard-edit-mode.svelte.test.ts:225](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-edit-mode.svelte.test.ts#L225) | Cannot verify svelte#mount target, anchor, renderer |
| 21 | `SVELTE-006` | [tests/unit/dashboard-edit-mode.svelte.test.ts:408](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-edit-mode.svelte.test.ts#L408) | Cannot verify svelte#mount target, anchor, renderer |
| 22 | `SVELTE-006` | [tests/unit/dashboard-remove-focus.svelte.test.ts:186](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-remove-focus.svelte.test.ts#L186) | Cannot verify svelte#mount target, anchor, renderer |
| 23 | `SVELTE-006` | [tests/unit/dashboard-remove-undo.test.ts:146](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-remove-undo.test.ts#L146) | Cannot verify svelte#mount target, anchor, renderer |
| 24 | `SVELTE-006` | [tests/unit/dashboard-remove-undo.test.ts:234](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-remove-undo.test.ts#L234) | Cannot verify svelte#mount target, anchor, renderer |
| 25 | `SVELTE-006` | [tests/unit/destructive-confirm.svelte.test.ts:76](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/destructive-confirm.svelte.test.ts#L76) | Cannot verify svelte#mount target, anchor, renderer |
| 26 | `SVELTE-006` | [tests/unit/destructive-pages-mount.svelte.test.ts:83](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/destructive-pages-mount.svelte.test.ts#L83) | Cannot verify svelte#mount target, anchor, renderer |
| 27 | `SVELTE-006` | [tests/unit/done-list-undo.test.ts:126](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/done-list-undo.test.ts#L126) | Cannot verify svelte#mount target, anchor, renderer |
| 28 | `SVELTE-006` | [tests/unit/dose-edit-form-lock.test.ts:131](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dose-edit-form-lock.test.ts#L131) | Cannot verify svelte#mount target, anchor, renderer |
| 29 | `SVELTE-006` | [tests/unit/dose-edit-form-lock.test.ts:146](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dose-edit-form-lock.test.ts#L146) | Cannot verify svelte#mount target, anchor, renderer |
| 30 | `SVELTE-006` | [tests/unit/dose-write.svelte.test.ts:144](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dose-write.svelte.test.ts#L144) | Cannot verify svelte#mount target, anchor, renderer |
| 31 | `SVELTE-006` | [tests/unit/due-card-focus.test.ts:102](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/due-card-focus.test.ts#L102) | Cannot verify svelte#mount target, anchor, renderer |
| 32 | `SVELTE-006` | [tests/unit/edit-toolbar-scroll-reserve.svelte.test.ts:88](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/edit-toolbar-scroll-reserve.svelte.test.ts#L88) | Cannot verify svelte#mount target, anchor, renderer |
| 33 | `SVELTE-006` | [tests/unit/form-a11y-focus-and-names.svelte.test.ts:57](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/form-a11y-focus-and-names.svelte.test.ts#L57) | Cannot verify svelte#mount target, anchor, renderer |
| 34 | `SVELTE-006` | [tests/unit/form-a11y-focus-and-names.svelte.test.ts:141](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/form-a11y-focus-and-names.svelte.test.ts#L141) | Cannot verify svelte#mount target, anchor, renderer |
| 35 | `SVELTE-006` | [tests/unit/form-errors-enhance-callbacks.test.ts:154](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/form-errors-enhance-callbacks.test.ts#L154) | Cannot verify svelte#mount target, anchor, renderer |
| 36 | `SVELTE-006` | [tests/unit/form-errors-enhance-callbacks.test.ts:347](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/form-errors-enhance-callbacks.test.ts#L347) | Cannot verify svelte#mount target, anchor, renderer |
| 37 | `SVELTE-006` | [tests/unit/helpers/dose-action-form-harness.ts:37](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/helpers/dose-action-form-harness.ts#L37) | Cannot verify svelte#mount target, anchor, renderer |
| 38 | `SVELTE-006` | [tests/unit/later-list-toggle.svelte.test.ts:29](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/later-list-toggle.svelte.test.ts#L29) | Cannot verify svelte#mount target, anchor, renderer |
| 39 | `SVELTE-006` | [tests/unit/later-list-toggle.svelte.test.ts:107](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/later-list-toggle.svelte.test.ts#L107) | Cannot verify svelte#mount target, anchor, renderer |
| 40 | `SVELTE-006` | [tests/unit/later-list-toggle.svelte.test.ts:146](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/later-list-toggle.svelte.test.ts#L146) | Cannot verify svelte#mount target, anchor, renderer |
| 41 | `SVELTE-006` | [tests/unit/later-list-toggle.svelte.test.ts:178](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/later-list-toggle.svelte.test.ts#L178) | Cannot verify svelte#mount target, anchor, renderer |
| 42 | `SVELTE-006` | [tests/unit/later-list-toggle.svelte.test.ts:213](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/later-list-toggle.svelte.test.ts#L213) | Cannot verify svelte#mount target, anchor, renderer |
| 43 | `SVELTE-006` | [tests/unit/log-page-mount.svelte.test.ts:190](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/log-page-mount.svelte.test.ts#L190) | Cannot verify svelte#mount target, anchor, renderer |
| 44 | `SVELTE-006` | [tests/unit/medication-card-focus.svelte.test.ts:127](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-card-focus.svelte.test.ts#L127) | Cannot verify svelte#mount target, anchor, renderer |
| 45 | `SVELTE-006` | [tests/unit/medication-card-targets-dom.test.ts:131](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-card-targets-dom.test.ts#L131) | Cannot verify svelte#mount target, anchor, renderer |
| 46 | `SVELTE-006` | [tests/unit/medication-card-targets-dom.test.ts:243](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-card-targets-dom.test.ts#L243) | Cannot verify svelte#mount target, anchor, renderer |
| 47 | `SVELTE-006` | [tests/unit/medication-filter-clear-focus.test.ts:24](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-filter-clear-focus.test.ts#L24) | Cannot verify svelte#mount target, anchor, renderer |
| 48 | `SVELTE-006` | [tests/unit/medication-filter-select.test.ts:33](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-filter-select.test.ts#L33) | Cannot verify svelte#mount target, anchor, renderer |
| 49 | `SVELTE-006` | [tests/unit/medication-notification-fields.svelte.test.ts:44](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-notification-fields.svelte.test.ts#L44) | Cannot verify svelte#mount target, anchor, renderer |
| 50 | `SVELTE-006` | [tests/unit/medications-reorder-lock.test.ts:97](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medications-reorder-lock.test.ts#L97) | Cannot verify svelte#mount target, anchor, renderer |
| 51 | `SVELTE-006` | [tests/unit/mobile-nav-focus.test.ts:91](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/mobile-nav-focus.test.ts#L91) | Cannot verify svelte#mount target, anchor, renderer |
| 52 | `SVELTE-006` | [tests/unit/modal-return-focus.svelte.test.ts:64](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/modal-return-focus.svelte.test.ts#L64) | Cannot verify svelte#mount target, anchor, renderer |
| 53 | `SVELTE-006` | [tests/unit/notifications-push-state.svelte.test.ts:96](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/notifications-push-state.svelte.test.ts#L96) | Cannot verify svelte#mount target, anchor, renderer |
| 54 | `SVELTE-006` | [tests/unit/onboarding-welcome-focus.svelte.test.ts:25](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/onboarding-welcome-focus.svelte.test.ts#L25) | Cannot verify svelte#mount target, anchor, renderer |
| 55 | `SVELTE-006` | [tests/unit/onboarding-welcome.svelte.test.ts:13](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/onboarding-welcome.svelte.test.ts#L13) | Cannot verify svelte#mount target, anchor, renderer |
| 56 | `SVELTE-006` | [tests/unit/quick-log-bar.test.ts:80](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/quick-log-bar.test.ts#L80) | Cannot verify svelte#mount target, anchor, renderer |
| 57 | `SVELTE-006` | [tests/unit/quick-log-target.test.ts:90](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/quick-log-target.test.ts#L90) | Cannot verify svelte#mount target, anchor, renderer |
| 58 | `SVELTE-006` | [tests/unit/quick-log-target.test.ts:134](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/quick-log-target.test.ts#L134) | Cannot verify svelte#mount target, anchor, renderer |
| 59 | `SVELTE-006` | [tests/unit/quick-log-target.test.ts:244](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/quick-log-target.test.ts#L244) | Cannot verify svelte#mount target, anchor, renderer |
| 60 | `SVELTE-006` | [tests/unit/settings-dashboard-mount.svelte.test.ts:106](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/settings-dashboard-mount.svelte.test.ts#L106) | Cannot verify svelte#mount target, anchor, renderer |
| 61 | `SVELTE-006` | [tests/unit/settings-pages-mount.svelte.test.ts:96](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/settings-pages-mount.svelte.test.ts#L96) | Cannot verify svelte#mount target, anchor, renderer |
| 62 | `SVELTE-006` | [tests/unit/timeline-entry-delete.test.ts:207](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/timeline-entry-delete.test.ts#L207) | Cannot verify svelte#mount target, anchor, renderer |
| 63 | `SVELTE-006` | [tests/unit/timeline-entry-delete.test.ts:223](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/timeline-entry-delete.test.ts#L223) | Cannot verify svelte#mount target, anchor, renderer |
| 64 | `SVELTE-006` | [tests/unit/toast-clears-edit-toolbar.svelte.test.ts:116](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/toast-clears-edit-toolbar.svelte.test.ts#L116) | Cannot verify svelte#mount target, anchor, renderer |
| 65 | `SVELTE-006` | [tests/unit/toast-clears-edit-toolbar.svelte.test.ts:124](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/toast-clears-edit-toolbar.svelte.test.ts#L124) | Cannot verify svelte#mount target, anchor, renderer |
| 66 | `SVELTE-006` | [tests/unit/toast-undo.svelte.test.ts:91](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/toast-undo.svelte.test.ts#L91) | Cannot verify svelte#mount target, anchor, renderer |
| 67 | `SVELTE-006` | [tests/unit/toast-undo.svelte.test.ts:457](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/toast-undo.svelte.test.ts#L457) | Cannot verify svelte#mount target, anchor, renderer |
| 68 | `SVELTE-006` | [tests/unit/walkthrough-marks.svelte.test.ts:28](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/walkthrough-marks.svelte.test.ts#L28) | Cannot verify svelte#mount target, anchor, renderer |
| 69 | `SVELTE-006` | [tests/unit/walkthrough-marks.svelte.test.ts:51](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/walkthrough-marks.svelte.test.ts#L51) | Cannot verify svelte#mount target, anchor, renderer |
| 70 | `SVELTE-006` | [tests/unit/walkthrough-stage.svelte.test.ts:123](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/walkthrough-stage.svelte.test.ts#L123) | Cannot verify svelte#mount target, anchor, renderer |
| 71 | `SVELTE-006` | [tests/unit/walkthrough-stage.svelte.test.ts:195](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/walkthrough-stage.svelte.test.ts#L195) | Cannot verify svelte#mount target, anchor, renderer |
| 72 | `SVELTE-006` | [tests/unit/walkthrough-video.svelte.test.ts:74](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/walkthrough-video.svelte.test.ts#L74) | Cannot verify svelte#mount target, anchor, renderer |
| 73 | `SVELTE-008` | [tests/unit/app-layout-accent-tokens.test.ts:54](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/app-layout-accent-tokens.test.ts#L54) | A condition decides whether svelte#unmount runs |
| 74 | `SVELTE-008` | [tests/unit/app-shell-scroll.test.ts:59](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/app-shell-scroll.test.ts#L59) | A condition decides whether svelte#unmount runs |
| 75 | `SVELTE-008` | [tests/unit/button-mount.svelte.test.ts:15](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/button-mount.svelte.test.ts#L15) | A condition decides whether svelte#unmount runs |
| 76 | `SVELTE-008` | [tests/unit/dashboard-edit-mode.svelte.test.ts:266](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-edit-mode.svelte.test.ts#L266) | A condition decides whether svelte#unmount runs |
| 77 | `SVELTE-008` | [tests/unit/dashboard-remove-focus.svelte.test.ts:196](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-remove-focus.svelte.test.ts#L196) | A condition decides whether svelte#unmount runs |
| 78 | `SVELTE-008` | [tests/unit/dashboard-remove-undo.test.ts:155](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-remove-undo.test.ts#L155) | A condition decides whether svelte#unmount runs |
| 79 | `SVELTE-008` | [tests/unit/dashboard-remove-undo.test.ts:233](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/dashboard-remove-undo.test.ts#L233) | A condition decides whether svelte#unmount runs |
| 80 | `SVELTE-008` | [tests/unit/destructive-confirm.svelte.test.ts:64](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/destructive-confirm.svelte.test.ts#L64) | A condition decides whether svelte#unmount runs |
| 81 | `SVELTE-008` | [tests/unit/destructive-pages-mount.svelte.test.ts:75](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/destructive-pages-mount.svelte.test.ts#L75) | A condition decides whether svelte#unmount runs |
| 82 | `SVELTE-008` | [tests/unit/done-list-undo.test.ts:119](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/done-list-undo.test.ts#L119) | A condition decides whether svelte#unmount runs |
| 83 | `SVELTE-008` | [tests/unit/due-card-focus.test.ts:120](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/due-card-focus.test.ts#L120) | A condition decides whether svelte#unmount runs |
| 84 | `SVELTE-008` | [tests/unit/form-errors-enhance-callbacks.test.ts:85](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/form-errors-enhance-callbacks.test.ts#L85) | A condition decides whether svelte#unmount runs |
| 85 | `SVELTE-008` | [tests/unit/log-page-mount.svelte.test.ts:241](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/log-page-mount.svelte.test.ts#L241) | A condition decides whether svelte#unmount runs |
| 86 | `SVELTE-008` | [tests/unit/medication-card-focus.svelte.test.ts:106](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-card-focus.svelte.test.ts#L106) | A condition decides whether svelte#unmount runs |
| 87 | `SVELTE-008` | [tests/unit/medication-card-targets-dom.test.ts:122](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-card-targets-dom.test.ts#L122) | A condition decides whether svelte#unmount runs |
| 88 | `SVELTE-008` | [tests/unit/medication-notification-fields.svelte.test.ts:36](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medication-notification-fields.svelte.test.ts#L36) | A condition decides whether svelte#unmount runs |
| 89 | `SVELTE-008` | [tests/unit/medications-reorder-lock.test.ts:102](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/medications-reorder-lock.test.ts#L102) | A condition decides whether svelte#unmount runs |
| 90 | `SVELTE-008` | [tests/unit/mobile-nav-focus.test.ts:183](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/mobile-nav-focus.test.ts#L183) | A condition decides whether svelte#unmount runs |
| 91 | `SVELTE-008` | [tests/unit/modal-return-focus.svelte.test.ts:29](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/modal-return-focus.svelte.test.ts#L29) | A condition decides whether svelte#unmount runs |
| 92 | `SVELTE-008` | [tests/unit/notifications-push-state.svelte.test.ts:126](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/notifications-push-state.svelte.test.ts#L126) | A condition decides whether svelte#unmount runs |
| 93 | `SVELTE-008` | [tests/unit/settings-dashboard-mount.svelte.test.ts:135](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/settings-dashboard-mount.svelte.test.ts#L135) | A condition decides whether svelte#unmount runs |
| 94 | `SVELTE-008` | [tests/unit/settings-pages-mount.svelte.test.ts:105](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/settings-pages-mount.svelte.test.ts#L105) | A condition decides whether svelte#unmount runs |
| 95 | `SVELTE-008` | [tests/unit/walkthrough-marks.svelte.test.ts:15](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/walkthrough-marks.svelte.test.ts#L15) | A condition decides whether svelte#unmount runs |
| 96 | `ZOD-027` | [tests/unit/appearance-schema.test.ts:70](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/appearance-schema.test.ts#L70) | Unresolved argument of zod#z.object |
| 97 | `ZOD-027` | [tests/unit/appearance-schema.test.ts:95](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/appearance-schema.test.ts#L95) | Unresolved argument of zod#z.object |
| 98 | `ZOD-027` | [tests/unit/appearance-schema.test.ts:119](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/appearance-schema.test.ts#L119) | Unresolved argument of zod#z.object |
| 99 | `ZOD-027` | [tests/unit/appearance-schema.test.ts:120](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/appearance-schema.test.ts#L120) | Unresolved argument of zod#z.object |
| 100 | `ZOD-027` | [tests/unit/appearance-schema.test.ts:157](https://github.com/JWhite212/medication-tracker/blob/f89d9a2b445478d07677cd05810660d6c983e611/tests/unit/appearance-schema.test.ts#L157) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 917 | 0 | 0 |
| `svelte` | 5.61.0 | 0 | 51 | 93 | 125 |
| `zod` | 4.6.7 | 0 | 248 | 5 | 0 |
| `@sveltejs/kit` | 2.70.4 | 0 | 0 | 0 | 154 |
| `drizzle-orm` | 0.45.4 | 2 | 56 | 2 | 0 |
| `playwright` | 1.66.0 | 0 | 6 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 4 | 0 | 0 |
| `jose` | 6.3.1 | 0 | 2 | 0 | 1 |
| `resend` | 6.44.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **1,284** | **100** | **280** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 18 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 2 | 0 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 27 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 10 | 2 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 3 | 0 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 15 | 3 | 125 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 67 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 36 | 23 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 0 | 80 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 26 |
| [`SVELTEKIT-005`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/vite/index.js#L83-L87) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 9 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 13 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 23 |
| [`SVELTEKIT-012`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2717-L2722) | 0 | 0 | 0 | 2 |
| [`TAILWIND-001`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838) | 0 | 1 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 1 | 0 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 40 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 297 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 40 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 471 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 69 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 56 | 5 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 38 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 130 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.4 (rules cover 3.x).
- **No matching code.** The rules for `resend`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@electric-sql/pglite`, `@eslint/js`, `@lucia-auth/adapter-drizzle`, `@neondatabase/serverless`, `@node-rs/argon2`, `@oslojs/crypto`, `@oslojs/encoding`, `@oslojs/otp`, `@paralleldrive/cuid2`, `@playwright/test`, `@sveltejs/adapter-vercel`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/pdfkit`, `@types/qrcode`, `@types/web-push`, `@typescript-eslint/parser`, `@vercel/analytics`, `@vercel/speed-insights`, `@vitest/coverage-v8`, `arctic`, `axe-core`, `drizzle-kit`, `eslint`, `eslint-plugin-svelte`, `globals`, `husky`, `jsdom`, `lint-staged`, `lucia`, `pdfkit`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `qrcode`, `sharp`, `svelte-check`, `svelte-eslint-parser`, `tsx`, `typescript`, `typescript-eslint`, `web-push`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JWhite212/medication-tracker.git
cd medication-tracker
git checkout f89d9a2b445478d07677cd05810660d6c983e611
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
