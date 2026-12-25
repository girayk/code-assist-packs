# Rules for svelte

This page shows the evidence for each of the 8 rules for `svelte`. The rules were reviewed for release 5.61.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 3 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`SVELTE-001`](#svelte-001) | Warning | Catches known mistakes, decides in real code | 44 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SVELTE-002`](#svelte-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`SVELTE-003`](#svelte-003) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`SVELTE-004`](#svelte-004) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`SVELTE-005`](#svelte-005) | Error | Catches known mistakes, decides in real code | 20 | 6 | 0 | 0 | 0 | 12 of 12 |
| [`SVELTE-006`](#svelte-006) | Warning | Catches known mistakes, no decision in real code | 0 | 574 | 0 | 0 | 0 | 18 of 18 |
| [`SVELTE-007`](#svelte-007) | Warning | Catches known mistakes, no decision in real code | 0 | 17 | 0 | 0 | 0 | 6 of 6 |
| [`SVELTE-008`](#svelte-008) | Warning | Catches known mistakes, decides in real code | 275 | 95 | 0 | 0 | 0 | 6 of 6 |

## SVELTE-001

The consumer Node.js engine declaration must overlap the range supported by svelte 5. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 44 checks passed and 0 stayed open. The rule reached a decision in 38 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 1 of 1, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 1 of 1).

## SVELTE-002

Svelte 5 removed the walk re-export from svelte/compiler; the remaining export always throws. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/compiler/index.js#L227-L234))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 4 of 4, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 4 of 4, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 4 of 4).

## SVELTE-003

createEventDispatcher is deprecated since Svelte 5; components should accept callback props instead. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/CHANGELOG.md#L5938-L5938))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 2 of 2, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 2 of 2).

## SVELTE-004

beforeUpdate and afterUpdate are deprecated in Svelte 5 and work only in legacy mode; in a runes-mode component importing them by name is the compile error runes_mode_invalid_import, and a call through a namespace import or a helper module throws lifecycle_legacy_only. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/index-client.js#L196-L233))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 4 of 4, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 4 of 4, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 4 of 4).

## SVELTE-005

render() throws invalid_csp when csp.hash and csp.nonce are both truthy. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 20 checks passed and 6 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 4 of 4, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 4 of 4, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 4 of 4).

## SVELTE-006

mount(component, options) needs a target (Document, Element or ShadowRoot); without target, anchor and renderer it throws a TypeError. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 574 stayed open. The rule reached no decision.
- **Known mistakes:** 18 of 18 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 6 of 6, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 6 of 6, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 6 of 6).

## SVELTE-007

hydrate(component, options) reads options.target to locate the server-rendered markup; without it hydrate throws a TypeError. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L102-L104))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 17 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 2 of 2, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 2 of 2).

## SVELTE-008

unmount(component) needs the component instance returned by mount() or hydrate(); anything else logs the lifecycle_double_unmount warning and removes nothing. ([source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 275 checks passed and 95 stayed open. The rule reached a decision in 16 repositories.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 5.61.1: 2 of 2, [icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 5.57.3: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 5.60.2: 2 of 2).

[All rules](../rules.md)
