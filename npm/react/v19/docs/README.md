# react

Checks element and Hook arguments, Hook dependency list shapes, and the removed createFactory export. Hook and wrapper diagnostics appear as advisories when the runtime evidence is a development warning or varies by execution environment.

The [evidence review](evidence.md) records the verified release, runtime evidence, and remaining work.

## Best practices

59 `bestPractices` entries document the React 19 idioms an agent must follow. `core` entries render inline in the guide; each remaining topic renders as its own topic guide. The engine-independent contract inventory (50 rows plus the deferred engine-gap table) lives in [sdk-contracts.md](sdk-contracts.md).

| Topic | Entries | Range |
| --- | --- | --- |
| core | 7 | REACT-BP-001 – REACT-BP-007 |
| state-and-immutability | 7 | REACT-BP-008 – REACT-BP-014 |
| effects-and-lifecycle | 7 | REACT-BP-015 – REACT-BP-021 |
| rendering-and-keys | 6 | REACT-BP-022 – REACT-BP-027 |
| actions-and-forms | 7 | REACT-BP-028 – REACT-BP-034 |
| server-components | 6 | REACT-BP-035 – REACT-BP-040 |
| refs-and-dom | 6 | REACT-BP-041 – REACT-BP-046 |
| errors-and-suspense | 6 | REACT-BP-047 – REACT-BP-052 |
| react19-upgrades | 7 | REACT-BP-053 – REACT-BP-059 |
| **Total** | **59** | REACT-BP-001 – REACT-BP-059 |

### Added rules

| ID | Requirement |
| --- | --- |
| REACT-021 | `hydrateRoot` requires the server-rendered children as its second argument. |
| REACT-022 | `useEffectEvent` requires a supplied callback function. |
