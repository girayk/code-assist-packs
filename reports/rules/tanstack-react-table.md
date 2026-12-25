# Rules for @tanstack/react-table

This page shows the evidence for each of the 13 rules for `@tanstack/react-table`. The rules were reviewed for release 9.3.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 9 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TQ-TABLE-001`](#tq-table-001) | Warning | Catches known mistakes, decides in real code | 176 | 6 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-TABLE-002`](#tq-table-002) | Warning | Catches known mistakes, decides in real code | 1 | 181 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-TABLE-003`](#tq-table-003) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-TABLE-004`](#tq-table-004) | Warning | Catches known mistakes, decides in real code | 4 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-TABLE-005`](#tq-table-005) | Error | Confirmed in real code | 0 | 0 | 1 | 0 | 0 | 6 of 6 |
| [`TQ-TABLE-006`](#tq-table-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 30 of 30 |
| [`TQ-TABLE-007`](#tq-table-007) | Warning | Catches known mistakes, decides in real code | 31 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-TABLE-008`](#tq-table-008) | Warning | Catches known mistakes, decides in real code | 97 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-TABLE-009`](#tq-table-009) | Warning | Catches known mistakes, decides in real code | 165 | 17 | 0 | 0 | 0 | 30 of 30 |
| [`TQ-TABLE-010`](#tq-table-010) | Warning | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-TABLE-011`](#tq-table-011) | Warning | Catches known mistakes, decides in real code | 150 | 32 | 0 | 0 | 0 | 12 of 12 |
| [`TQ-TABLE-012`](#tq-table-012) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TQ-TABLE-013`](#tq-table-013) | Error | Catches known mistakes, decides in real code | 182 | 0 | 0 | 0 | 0 | 6 of 6 |

## TQ-TABLE-001

useTable requires a table options object. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 176 checks passed and 6 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 1 of 1, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 1 of 1, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 1 of 1).

## TQ-TABLE-002

V9 tables must declare their features explicitly. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 181 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 1 of 1, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 1 of 1, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 1 of 1).

## TQ-TABLE-003

tableOptions expects a table options object. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableOptions.ts#L109-L111))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 1 of 1, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 1 of 1, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 1 of 1).

## TQ-TABLE-004

createTableHook requires one options object. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/createTableHook.tsx#L704-L723))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 3 of 3 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 1 of 1, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 1 of 1, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 1 of 1).

## TQ-TABLE-005

useReactTable was renamed to useTable in v9. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Findings:** 1 right.
- **Known mistakes:** 6 of 6 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 2 of 2, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 2 of 2, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 2 of 2).

## TQ-TABLE-006

The v8 get*RowModel factories left the main entry in v9; row models are registered on tableFeatures. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 30 of 30 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 10 of 10, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 10 of 10, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 10 of 10).

## TQ-TABLE-007

The consumer Node.js engine declaration must overlap the range supported by TanStack Table. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 31 checks passed and 0 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 1 of 1, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 1 of 1, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 1 of 1).

## TQ-TABLE-008

tableFeatures() takes one features object and returns it unchanged; every feature module, row-model slot and fn registry is read from that object. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 97 checks passed and 0 stayed open. The rule reached a decision in 57 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 1 of 1, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 1 of 1, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 1 of 1).

## TQ-TABLE-009

useTable options no longer accept the v8 get*RowModel getters (they became tableFeatures slots) or the removed onStateChange callback, so they are ignored when passed. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 165 checks passed and 17 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 30 of 30 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 10 of 10, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 10 of 10, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 10 of 10).

## TQ-TABLE-010

useLegacyTable() destructures its single options object, so a v8-style options object is required. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useLegacyTable.ts#L405-L421))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 1 of 1, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 1 of 1, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 1 of 1).

## TQ-TABLE-011

getRowId, getSubRows, getRowCanExpand and getIsRowExpanded are callback options; the table calls them directly, so a string or object value throws at row construction. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 150 checks passed and 32 stayed open. The rule reached a decision in 39 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 4 of 4, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 4 of 4, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 4 of 4).

## TQ-TABLE-012

The main @tanstack/react-table entry exports no legacy API; useLegacyTable and legacyCreateColumnHelper live only in the @tanstack/react-table/legacy entry. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L69-L81))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 3 of 3, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 3 of 3, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 3 of 3).

## TQ-TABLE-013

useTable() calls its second argument as a state selector, so a value that is not a function throws a TypeError. ([source](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 182 checks passed and 0 stayed open. The rule reached a decision in 55 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([synzen/MonitoRSS](https://github.com/synzen/MonitoRSS/tree/f1ab658307d15e2a30dd8cfcbe6eb7d873f333f0) with release 9.3.1: 2 of 2, [textbee/textbee](https://github.com/textbee/textbee/tree/06532148a9015647da3894fc830fda6f8d42d8be) with release 9.3.1: 2 of 2, [jo-chemla/awesome-ADE](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) with release 9.3.1: 2 of 2).

Every finding with its verdict is listed in [tanstack-react-table.csv](tanstack-react-table.csv).

[All rules](../rules.md)
