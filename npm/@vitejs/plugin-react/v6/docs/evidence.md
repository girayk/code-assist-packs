# Release evidence for 6.3.1

The [npm release metadata](https://registry.npmjs.org/@vitejs/plugin-react/6.3.1) records `gitHead` `03aa88262b1f54e180b08880221e61fd2c8b2a82`, and the tag [`plugin-react@6.3.1`](https://github.com/vitejs/vite-plugin-react/tree/plugin-react@6.3.1) resolves to the same commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| VITE-REACT-001 | Manifest | The release manifest declares Node.js `^20.19.0 || >=22.12.0`. [Source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79). |

### Scope and examples

The package is configured in a Vite config. `react()` accepts no argument and an options object. `condition` stands for an unknown boolean.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Node range | `18.x` | `^20.19.0 || >=22.12.0` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `react(null)` | The factory reads option fields from its argument and throws for `null`, while `undefined` is valid. The engine cannot distinguish a nullable optional argument from an omitted one. |
| `react({ compiler: true })` without `oxc-transform-react` | The failure depends on an optional peer dependency being installed, not on the shape of the argument. |
| Plugin array result | The factory returns a list of Vite plugins; the engine does not model returned composite values or their ordering. |
| Removed option fields | Options such as `babel` from older majors are gone from the interface, but the engine cannot reject unknown option fields. |
