# Codeinwp/woocommerce-product-addon

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [Codeinwp/woocommerce-product-addon](https://github.com/Codeinwp/woocommerce-product-addon), "PPOM for WooCommerce" |
| Commit | [`a8ed7d0`](https://github.com/Codeinwp/woocommerce-product-addon/tree/a8ed7d08a5e4dc3c3bbfd8eb2323e348a027f22a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 257 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Codeinwp__woocommerce-product-addon.csv](Codeinwp__woocommerce-product-addon.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 1 place

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.32.0 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The place</summary>

- [packages/admin/field-modal/src/hooks/useFieldRowFormAdapter.ts:76](https://github.com/Codeinwp/woocommerce-product-addon/blob/a8ed7d08a5e4dc3c3bbfd8eb2323e348a027f22a/packages/admin/field-modal/src/hooks/useFieldRowFormAdapter.ts#L76)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-FORM-006` | [packages/admin/field-modal/src/form/ppomForm.ts:14](https://github.com/Codeinwp/woocommerce-product-addon/blob/a8ed7d08a5e4dc3c3bbfd8eb2323e348a027f22a/packages/admin/field-modal/src/form/ppomForm.ts#L14) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-form` | 1.32.0 | 1 | 2 | 1 | 0 |
| **Total** | | **1** | **2** | **1** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 1 | 0 | 0 | 0 |

</details>

## Not covered

- **Compiled files.** 4 bundled or binary files were left out.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chakra-ui/react`, `@emotion/react`, `@emotion/styled`, `@playwright/test`, `@semantic-release/changelog`, `@semantic-release/exec`, `@semantic-release/git`, `@types/react`, `@types/react-dom`, `@wordpress/api-fetch`, `@wordpress/data`, `@wordpress/dom-ready`, `@wordpress/e2e-test-utils-playwright`, `@wordpress/element`, `@wordpress/env`, `@wordpress/eslint-plugin`, `@wordpress/i18n`, `@wordpress/scripts`, `conventional-changelog-simple-preset`, `framer-motion`, `grunt`, `grunt-version`, `grunt-wp-i18n`, `grunt-wp-readme-to-markdown`, `load-project-config`, `next-themes`, `npm-run-all`, `react-icons`, `replace-in-file`, `semantic-release`, `semantic-release-slack-bot`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Codeinwp/woocommerce-product-addon.git
cd woocommerce-product-addon
git checkout a8ed7d08a5e4dc3c3bbfd8eb2323e348a027f22a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
