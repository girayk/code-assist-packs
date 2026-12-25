# Rules for @sveltejs/kit

This page shows the evidence for each of the 14 rules for `@sveltejs/kit`. The rules were reviewed for release 3.5.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 7 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`SVELTEKIT-001`](#sveltekit-001) | Warning | Catches known mistakes, decides in real code | 11 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SVELTEKIT-002`](#sveltekit-002) | Error | Catches known mistakes, decides in real code | 179 | 109 | 0 | 0 | 0 | 12 of 12 |
| [`SVELTEKIT-003`](#sveltekit-003) | Error | Catches known mistakes, decides in real code | 179 | 72 | 0 | 0 | 0 | 12 of 12 |
| [`SVELTEKIT-004`](#sveltekit-004) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SVELTEKIT-005`](#sveltekit-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`SVELTEKIT-006`](#sveltekit-006) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SVELTEKIT-007`](#sveltekit-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`SVELTEKIT-008`](#sveltekit-008) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SVELTEKIT-009`](#sveltekit-009) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`SVELTEKIT-010`](#sveltekit-010) | Warning | Confirmed in real code | 0 | 0 | 125 | 0 | 0 | 12 of 12 |
| [`SVELTEKIT-011`](#sveltekit-011) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`SVELTEKIT-012`](#sveltekit-012) | Warning | Confirmed in real code | 0 | 0 | 1 | 0 | 0 | 3 of 3 |
| [`SVELTEKIT-013`](#sveltekit-013) | Warning | Catches known mistakes, decides in real code | 24 | 9 | 0 | 0 | 0 | 6 of 6 |
| [`SVELTEKIT-014`](#sveltekit-014) | Warning | Catches known mistakes, decides in real code | 24 | 9 | 0 | 0 | 0 | 6 of 6 |

## SVELTEKIT-001

The consumer Node.js engine declaration must overlap the range supported by @sveltejs/kit 3. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 1 of 1, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 1 of 1).

## SVELTEKIT-002

error(status) throws invalid_error_status on the server unless the status is a number between 400 and 599 ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 179 checks passed and 109 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 4 of 4, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 4 of 4, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 4 of 4).

## SVELTEKIT-003

redirect(status, location) throws invalid_redirect_status on the server unless the status is a number between 300 and 308 ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 179 checks passed and 72 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 4 of 4, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 4 of 4, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 4 of 4).

## SVELTEKIT-004

$app/stores was removed in SvelteKit 3; its exports are stubs that throw app_stores_removed when they are called or subscribed to. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/stores.js#L1-L20))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 1 of 1, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 1 of 1).

## SVELTEKIT-005

$service-worker was removed in SvelteKit 3 and importing it fails the build with module_removed_service_worker. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/vite/index.js#L83-L87))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 2 of 2, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 2 of 2).

## SVELTEKIT-006

The default $lib alias was removed in SvelteKit 3 (importing it fails with module_removed_lib unless the project re-adds $lib with the deprecated alias option). ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/vite/index.js#L78-L82))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 1 of 1, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 1 of 1).

## SVELTEKIT-007

@sveltejs/kit/node/polyfills was removed in SvelteKit 3; the package exports map no longer exposes that subpath. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L150-L195))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 3 of 3, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 3 of 3).

## SVELTEKIT-008

$app/environment is deprecated in SvelteKit 3 in favour of $app/env and warns in development builds. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 1 of 1, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 1 of 1).

## SVELTEKIT-009

The $env/* modules are deprecated in SvelteKit 3 in favour of $app/env/private and $app/env/public and warn in development builds. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 4 of 4, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 4 of 4, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 4 of 4).

## SVELTEKIT-010

json() and text() are deprecated in SvelteKit 3. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **Findings:** 125 right.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 4 of 4, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 4 of 4, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 4 of 4).

## SVELTEKIT-011

pushState() and replaceState() are deprecated in SvelteKit 3 and warn in development builds. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2858-L2886))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 2 of 2, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 2 of 2).

## SVELTEKIT-012

invalidateAll() is deprecated in SvelteKit 3 because it resets page.state; refreshAll() does not. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2717-L2722))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Findings:** 1 right.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 1 of 1, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 1 of 1).

## SVELTEKIT-013

The goto options keepFocus and noScroll were replaced by reset: false and throw goto_options_removed in development builds. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 24 checks passed and 9 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 2 of 2, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 2 of 2).

## SVELTEKIT-014

The goto options replaceState and invalidateAll were renamed to replace and refreshAll and warn in development builds. ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 24 checks passed and 9 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 3.5.3: 2 of 2, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 3.1.1: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 3.5.2: 2 of 2).

Every finding with its verdict is listed in [sveltekit.csv](sveltekit.csv).

[All rules](../rules.md)
