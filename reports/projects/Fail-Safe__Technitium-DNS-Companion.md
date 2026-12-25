# Fail-Safe/Technitium-DNS-Companion

The scan reported 41 errors. The review confirmed all of them.

| | |
|---|---|
| Project | [Fail-Safe/Technitium-DNS-Companion](https://github.com/Fail-Safe/Technitium-DNS-Companion) |
| Commit | [`dc982d4`](https://github.com/Fail-Safe/Technitium-DNS-Companion/tree/dc982d42daf46dda597baf2b7ab6096f82b3c24c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 325 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,902 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 41 | Code Assist found that the code breaks the rule |
| Passed | 1,772 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 73 | The rule does not concern this place or the installed version |
| **Total** | **1,902** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Fail-Safe__Technitium-DNS-Companion.csv](Fail-Safe__Technitium-DNS-Companion.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:38](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L38) |
| Review | Confirmed by a script |

```ts
bench('10 items', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 2. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:43](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L43) |
| Review | Confirmed by a script |

```ts
bench('100 items', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 3. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:48](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L48) |
| Review | Confirmed by a script |

```ts
bench('1,000 items', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 4. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:53](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L53) |
| Review | Confirmed by a script |

```ts
bench('10,000 items', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 5. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:60](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L60) |
| Review | Confirmed by a script |

```ts
bench('100 items (reversed)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 6. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:66](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L66) |
| Review | Confirmed by a script |

```ts
bench('1,000 items (reversed)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 7. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:74](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L74) |
| Review | Confirmed by a script |

```ts
bench('1,000 items (early difference)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 8. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:81](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L81) |
| Review | Confirmed by a script |

```ts
bench('1,000 items (late difference)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 9. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:90](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L90) |
| Review | Confirmed by a script |

```ts
bench('5 URLs (small group)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 10. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:95](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L95) |
| Review | Confirmed by a script |

```ts
bench('25 URLs (medium group)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 11. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:100](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L100) |
| Review | Confirmed by a script |

```ts
bench('100 URLs (large group)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 12. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:107](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L107) |
| Review | Confirmed by a script |

```ts
bench('Node1 vs Node2 sync check (50 groups × 20 domains)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 13. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/array-comparison.bench.ts:121](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/array-comparison.bench.ts#L121) |
| Review | Confirmed by a script |

```ts
bench('Badge calculation (10 groups with URL lists)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 14. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:16](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L16) |
| Review | Confirmed by a script |

```ts
bench('10 characters', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 15. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:21](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L21) |
| Review | Confirmed by a script |

```ts
bench('50 characters', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 16. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:26](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L26) |
| Review | Confirmed by a script |

```ts
bench('100 characters', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 17. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:31](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L31) |
| Review | Confirmed by a script |

```ts
bench('200 characters', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 18. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:38](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L38) |
| Review | Confirmed by a script |

```ts
bench('10 chars (1 char different)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 19. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:42](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L42) |
| Review | Confirmed by a script |

```ts
bench('50 chars (1 char different)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 20. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:49](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L49) |
| Review | Confirmed by a script |

```ts
bench('50 chars (typo at start)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 21. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:58](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L58) |
| Review | Confirmed by a script |

```ts
bench('Completely different (20 chars)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 22. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:65](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L65) |
| Review | Confirmed by a script |

```ts
bench('Completely different (50 chars)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 23. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:74](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L74) |
| Review | Confirmed by a script |

```ts
bench('CDN number change (cdn1 → cdn2)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 24. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:78](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L78) |
| Review | Confirmed by a script |

```ts
bench('Regex modification (added prefix)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 25. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:85](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L85) |
| Review | Confirmed by a script |

```ts
bench('Minor typo fix', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 26. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:89](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L89) |
| Review | Confirmed by a script |

```ts
bench('Subdomain added', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 27. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:93](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L93) |
| Review | Confirmed by a script |

```ts
bench('Different domains (not similar)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 28. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:99](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L99) |
| Review | Confirmed by a script |

```ts
bench('Check 100 domains for modifications', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 29. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:108](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L108) |
| Review | Confirmed by a script |

```ts
bench('Detect modifications in 50-item diff', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 30. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/levenshtein.bench.ts:125](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/levenshtein.bench.ts#L125) |
| Review | Confirmed by a script |

```ts
bench('Purple badge calculation (10 modified domains)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 31. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:129](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L129) |
| Review | Confirmed by a script |

```ts
bench('5 groups (small setup)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 32. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:134](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L134) |
| Review | Confirmed by a script |

```ts
bench('25 groups (typical setup)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 33. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:139](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L139) |
| Review | Confirmed by a script |

```ts
bench('50 groups (large setup)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 34. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:144](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L144) |
| Review | Confirmed by a script |

```ts
bench('100 groups (extreme setup)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 35. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:151](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L151) |
| Review | Confirmed by a script |

```ts
bench('25 groups (5 different)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 36. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:161](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L161) |
| Review | Confirmed by a script |

```ts
bench('50 groups (10 different)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 37. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:171](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L171) |
| Review | Confirmed by a script |

```ts
bench('50 groups (all different)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 38. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:183](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L183) |
| Review | Confirmed by a script |

```ts
bench('Production scenario (30 groups, mostly in sync)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 39. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:200](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L200) |
| Review | Confirmed by a script |

```ts
bench('Heavy usage (50 groups, 1000 domains each)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 40. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:208](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L208) |
| Review | Confirmed by a script |

```ts
bench('Empty configurations', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

### 41. Error: `VITEST-005`

| | |
|---|---|
| Rule | `VITEST-005` ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270)) |
| Severity | Error |
| Library | `vitest` 5.1.2 |
| Location | [apps/frontend/src/test/performance/sync-calculation.bench.ts:219](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/test/performance/sync-calculation.bench.ts#L219) |
| Review | Confirmed by a script |

```ts
bench('One empty, one full (25 groups)', () => {
```

**Problem.** bench is no longer a top-level import from vitest in v5; it is a test-context fixture.

**Fix.** Destructure bench from the test context inside a regular test() and await bench(...).run().

**Evidence.** The published package of the installed version has no export `bench`, so the benchmark file fails.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [apps/backend/src/technitium/technitium.service.ts:3137](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.service.ts#L3137) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 2 | `AXIOS-005` | [apps/backend/src/technitium/technitium.service.ts:6492](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.service.ts#L6492) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 3 | `AXIOS-006` | [apps/backend/src/auth/auth.service.ts:356](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/auth/auth.service.ts#L356) | A condition decides whether axios#default.get runs |
| 4 | `AXIOS-008` | [apps/backend/src/technitium/technitium.service.ts:3137](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.service.ts#L3137) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 5 | `AXIOS-008` | [apps/backend/src/technitium/technitium.service.ts:6492](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.service.ts#L6492) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 6 | `AXIOS-009` | [apps/backend/src/auth/auth.service.ts:356](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/auth/auth.service.ts#L356) | A condition decides whether axios#default.get runs |
| 7 | `AXIOS-011` | [apps/backend/src/technitium/technitium.service.ts:3137](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.service.ts#L3137) | Cannot verify axios#default.request validateStatus |
| 8 | `AXIOS-011` | [apps/backend/src/technitium/technitium.service.ts:6492](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.service.ts#L6492) | Cannot verify axios#default.request validateStatus |
| 9 | `AXIOS-012` | [apps/backend/src/auth/auth.service.ts:356](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/auth/auth.service.ts#L356) | A condition decides whether axios#default.get runs |
| 10 | `NEST-ASYNC-CONTEXT-001` | [apps/backend/src/auth/auth-request-context.ts:16](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/auth/auth-request-context.ts#L16) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 11 | `NEST-INT-001` | [apps/backend/src/technitium/technitium.controller.ts:108](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.controller.ts#L108) | Unresolved callable member intercept |
| 12 | `NEST-INT-001` | [apps/backend/src/technitium/technitium.controller.ts:115](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.controller.ts#L115) | Unresolved callable member intercept |
| 13 | `NEST-INT-001` | [apps/backend/src/technitium/technitium.controller.ts:122](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.controller.ts#L122) | Unresolved callable member intercept |
| 14 | `NEST-INT-001` | [apps/backend/src/technitium/technitium.controller.ts:171](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/technitium.controller.ts#L171) | Unresolved callable member intercept |
| 15 | `NODEMAILER-009` | [apps/backend/src/technitium/log-alerts-email.service.ts:415](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/backend/src/technitium/log-alerts-email.service.ts#L415) | Cannot verify nodemailer#default.createTransport secure |
| 16 | `REACT-005` | [apps/frontend/src/context/useAuth.ts:20](https://github.com/Fail-Safe/Technitium-DNS-Companion/blob/dc982d42daf46dda597baf2b7ab6096f82b3c24c/apps/frontend/src/context/useAuth.ts#L20) | Unresolved argument of react#useContext |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 913 | 1 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 429 | 0 | 67 |
| `@testing-library/user-event` | 14.6.15 | 0 | 220 | 0 | 0 |
| `vitest` | 5.1.2 | 41 | 77 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 93 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 9 | 9 | 2 |
| `@nestjs/testing` | 12.7.2 | 0 | 8 | 0 | 0 |
| `@nestjs/core` | 12.7.2 | 0 | 2 | 5 | 0 |
| `nodemailer` | 10.6.7 | 0 | 3 | 1 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `rxjs` | 7.8.2 | 0 | 6 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 3 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **41** | **1,772** | **16** | **73** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 5 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 2 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 2 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 2 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 4 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 8 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 10 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 114 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 149 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 628 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 22 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 35 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 23 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 11 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 67 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 27 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 67 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 27 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 67 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 27 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 81 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 39 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 67 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 27 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 15 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 14 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 46 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 25 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 17 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 4 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 17 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 19 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 19 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 17 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 25 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 10 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 35 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 18 | 0 | 0 |
| [`VITEST-005`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) | 41 | 0 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cache-manager`, `cookie-parser`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@iarna/toml`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@testing-library/jest-dom`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript/native`, `@vitest/coverage-v8`, `@vitest/ui`, `baseline-browser-mapping`, `cache-manager`, `cross-env`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `jest`, `jsdom`, `jsonc-parser`, `prettier`, `react-router-dom`, `react-tooltip`, `react-window`, `reflect-metadata`, `rollup-plugin-visualizer`, `selfsigned`, `sharp`, `source-map-support`, `tldts`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `vite-plugin-pwa`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Fail-Safe/Technitium-DNS-Companion.git
cd Technitium-DNS-Companion
git checkout dc982d42daf46dda597baf2b7ab6096f82b3c24c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
