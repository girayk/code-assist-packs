# pterodactyl/panel

The scan reported 68 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [pterodactyl/panel](https://github.com/pterodactyl/panel) |
| Commit | [`b75bb88`](https://github.com/pterodactyl/panel/tree/b75bb8801781ba9264b097ddc36a43dcde378e90) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 822 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,277 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 68 | Code Assist found that the code breaks the rule |
| Passed | 3,506 | The code follows the rule |
| Open | 983 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 720 | The rule does not concern this place or the installed version |
| **Total** | **5,277** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pterodactyl__panel.csv.gz](pterodactyl__panel.csv.gz).

## Findings

### 1. Warning: `TQ-FORM-014`, 51 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.0 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The first 50 of 51 places</summary>

- [resources/scripts/components/admin/api/CreateApiKeyButton.tsx:70](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/api/CreateApiKeyButton.tsx#L70)
- [resources/scripts/components/admin/databases/CreateDatabaseHostForm.tsx:38](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/databases/CreateDatabaseHostForm.tsx#L38)
- [resources/scripts/components/admin/databases/DatabaseHostDetailContainer.tsx:63](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/databases/DatabaseHostDetailContainer.tsx#L63)
- [resources/scripts/components/admin/databases/DatabaseHostTable.tsx:39](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/databases/DatabaseHostTable.tsx#L39)
- [resources/scripts/components/admin/eggs/CreateEggVariableButton.tsx:50](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/eggs/CreateEggVariableButton.tsx#L50)
- [resources/scripts/components/admin/eggs/DeleteEggButton.tsx:36](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/eggs/DeleteEggButton.tsx#L36)
- [resources/scripts/components/admin/eggs/EggScriptTab.tsx:58](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/eggs/EggScriptTab.tsx#L58)
- [resources/scripts/components/admin/extensions/ExtensionFormFields.tsx:54](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/extensions/ExtensionFormFields.tsx#L54)
- [resources/scripts/components/admin/locations/CreateLocationButton.tsx:33](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/locations/CreateLocationButton.tsx#L33)
- [resources/scripts/components/admin/locations/LocationTable.tsx:33](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/locations/LocationTable.tsx#L33)
- [resources/scripts/components/admin/mounts/MountDetailContainer.tsx:394](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/mounts/MountDetailContainer.tsx#L394)
- [resources/scripts/components/admin/mounts/MountTable.tsx:32](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/mounts/MountTable.tsx#L32)
- [resources/scripts/components/admin/nodes/NodeTable.tsx:61](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/nodes/NodeTable.tsx#L61)
- [resources/scripts/components/admin/nodes/NodeTagsTab.tsx:62](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/nodes/NodeTagsTab.tsx#L62)
- [resources/scripts/components/admin/nodes/NodeTagsTab.tsx:63](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/nodes/NodeTagsTab.tsx#L63)
- [resources/scripts/components/admin/servers/CreateServerDatabaseButton.tsx:59](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/CreateServerDatabaseButton.tsx#L59)
- [resources/scripts/components/admin/servers/CreateServerForm.tsx:184](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/CreateServerForm.tsx#L184)
- [resources/scripts/components/admin/servers/CreateServerForm.tsx:407](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/CreateServerForm.tsx#L407)
- [resources/scripts/components/admin/servers/CreateServerForm.tsx:445](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/CreateServerForm.tsx#L445)
- [resources/scripts/components/admin/servers/CreateServerForm.tsx:532](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/CreateServerForm.tsx#L532)
- [resources/scripts/components/admin/servers/CreateServerForm.tsx:695](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/CreateServerForm.tsx#L695)
- [resources/scripts/components/admin/servers/CreateServerForm.tsx:696](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/CreateServerForm.tsx#L696)
- [resources/scripts/components/admin/servers/ServerBuildTab.tsx:133](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerBuildTab.tsx#L133)
- [resources/scripts/components/admin/servers/ServerDatabaseRow.tsx:91](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerDatabaseRow.tsx#L91)
- [resources/scripts/components/admin/servers/ServerDeleteTab.tsx:54](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerDeleteTab.tsx#L54)
- [resources/scripts/components/admin/servers/ServerDetailsTab.tsx:107](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerDetailsTab.tsx#L107)
- [resources/scripts/components/admin/servers/ServerStartupTab.tsx:123](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerStartupTab.tsx#L123)
- [resources/scripts/components/admin/servers/ServerStartupTab.tsx:124](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerStartupTab.tsx#L124)
- [resources/scripts/components/admin/servers/ServerStartupTab.tsx:254](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerStartupTab.tsx#L254)
- [resources/scripts/components/admin/servers/ServerStartupTab.tsx:255](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerStartupTab.tsx#L255)
- [resources/scripts/components/admin/servers/ServerTable.tsx:50](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/ServerTable.tsx#L50)
- [resources/scripts/components/admin/servers/TransferServerModal.tsx:115](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/TransferServerModal.tsx#L115)
- [resources/scripts/components/admin/servers/TransferServerModal.tsx:116](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/servers/TransferServerModal.tsx#L116)
- [resources/scripts/components/admin/tags/TagFormDialog.tsx:102](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/tags/TagFormDialog.tsx#L102)
- [resources/scripts/components/admin/users/UserTable.tsx:40](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/components/admin/users/UserTable.tsx#L40)
- [resources/scripts/views/account/keys.ts:86](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/keys.ts#L86)
- [resources/scripts/views/account/keys.ts:87](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/keys.ts#L87)
- [resources/scripts/views/account/keys.ts:136](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/keys.ts#L136)
- [resources/scripts/views/account/keys.ts:137](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/keys.ts#L137)
- [resources/scripts/views/account/overview.ts:95](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/overview.ts#L95)
- [resources/scripts/views/account/overview.ts:96](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/overview.ts#L96)
- [resources/scripts/views/account/overview.ts:141](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/overview.ts#L141)
- [resources/scripts/views/account/overview.ts:142](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/account/overview.ts#L142)
- [resources/scripts/views/auth/login.ts:56](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/auth/login.ts#L56)
- [resources/scripts/views/auth/login.ts:57](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/auth/login.ts#L57)
- [resources/scripts/views/auth/login.ts:106](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/auth/login.ts#L106)
- [resources/scripts/views/auth/login.ts:107](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/auth/login.ts#L107)
- [resources/scripts/views/auth/password.ts:41](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/auth/password.ts#L41)
- [resources/scripts/views/auth/password.ts:42](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/auth/password.ts#L42)
- [resources/scripts/views/auth/password.ts:101](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/views/auth/password.ts#L101)

The list of checks contains all of them.

</details>

### 2. Warning: `TQ-QUERY-008`, 17 places

| | |
|---|---|
| Rule | `TQ-QUERY-008` ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377)) |
| Severity | Warning |
| Library | `@tanstack/react-query` 5.101.0 |
| Review | Not reviewed |

**Problem.** @tanstack/react-query#infiniteQueryOptions requires getNextPageParam.

**Fix.** Supply a callback that returns the next page parameter or null or undefined at the end.

<details>
<summary>All 17 places</summary>

- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:121](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L121)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:628](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L628)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:978](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L978)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:1480](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L1480)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:1704](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L1704)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:1884](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L1884)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:2042](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L2042)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:2568](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L2568)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:2706](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L2706)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:2996](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L2996)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:3134](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L3134)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:3186](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L3186)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:3512](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L3512)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:4372](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L4372)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:4636](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L4636)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:4936](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L4936)
- [resources/scripts/api/generated/@tanstack/react-query.gen.ts:5824](https://github.com/pterodactyl/panel/blob/b75bb8801781ba9264b097ddc36a43dcde378e90/resources/scripts/api/generated/%40tanstack/react-query.gen.ts#L5824)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 983 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **983** | |

To see all 983 open checks, filter [pterodactyl__panel.csv.gz](pterodactyl__panel.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.101.0 | 17 | 894 | 900 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 1,204 | 0 | 227 |
| `@tanstack/react-router` | 1.170.17 | 0 | 566 | 51 | 0 |
| `react` | 19.3.0 | 0 | 501 | 11 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 426 |
| `@testing-library/user-event` | 14.6.1 | 0 | 274 | 0 | 0 |
| `@tanstack/react-form` | 1.33.0 | 51 | 52 | 17 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 56 |
| `axios` | 1.20.0 | 0 | 7 | 3 | 2 |
| `react-i18next` | 16.6.6 | 0 | 0 | 0 | 5 |
| `i18next` | 25.10.10 | 0 | 0 | 0 | 4 |
| `react-dom` | 19.3.0 | 0 | 3 | 1 | 0 |
| `zustand` | 5.0.14 | 0 | 4 | 0 | 0 |
| `vite` | 8.0.16 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **68** | **3,506** | **983** | **720** |

<details>
<summary>Results by rule (118 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 9 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 16 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 10 | 4 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 11 | 3 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 60 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 124 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 251 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 2 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 191 | 0 | 27 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 57 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 218 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 57 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 27 | 0 | 191 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 48 | 0 | 9 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 145 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 180 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 218 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 57 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 68 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 37 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 12 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 7 | 0 | 0 |
| [`TLUE-017`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55) | 0 | 1 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 2 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 4 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 12 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 7 | 0 | 0 |
| [`TLUE-026`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 26 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 26 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 12 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 39 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 2 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 11 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 8 | 0 | 0 |
| [`TQ-FORM-002`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useField.tsx#L167-L175) | 0 | 16 | 0 | 0 |
| [`TQ-FORM-003`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FieldApi.ts#L738-L741) | 0 | 0 | 16 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 8 | 0 | 0 |
| [`TQ-FORM-012`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/types.ts#L13-L15) | 0 | 16 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 51 | 0 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 176 | 37 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 22 | 10 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 4 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 125 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 206 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 17 | 0 | 0 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 79 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 35 | 4 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 123 | 87 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 214 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 123 | 87 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 123 | 87 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 122 | 83 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 104 | 6 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 110 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 110 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 22 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 15 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 1 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 22 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 110 | 0 | 0 |
| [`TQ-ROUTER-013`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/lazyRouteComponent.tsx#L16-L35) | 0 | 2 | 1 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 22 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 46 | 2 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 22 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 14 | 3 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 27 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 28 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 63 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 205 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 29 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 96 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 32 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `i18next` 25.10.10 (rules cover 27.x), `react-i18next` 16.6.6 (rules cover 18.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `@tanstack/react-query`, `@tanstack/react-router`, `axios`, `react`, `react-dom`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-cpp`, `@codemirror/lang-css`, `@codemirror/lang-go`, `@codemirror/lang-html`, `@codemirror/lang-java`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-php`, `@codemirror/lang-python`, `@codemirror/lang-rust`, `@codemirror/lang-sass`, `@codemirror/lang-sql`, `@codemirror/lang-vue`, `@codemirror/lang-xml`, `@codemirror/lang-yaml`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@floating-ui/react`, `@google-recaptcha/react`, `@hey-api/openapi-ts`, `@lezer/highlight`, `@oxlint/plugins`, `@stylistic/eslint-plugin`, `@tailwindcss/forms`, `@tailwindcss/postcss`, `@tanstack/form-core`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react-swc`, `boring-avatars`, `class-variance-authority`, `clsx`, `codemirror`, `concurrently`, `dayjs`, `ghostty-web`, `i18next-http-backend`, `i18next-multiload-backend-adapter`, `jsdom`, `lucide-react`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `pathe`, `postcss`, `qrcode.react`, `react-fast-compare`, `recharts`, `sonner`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pterodactyl/panel.git
cd panel
git checkout b75bb8801781ba9264b097ddc36a43dcde378e90
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
