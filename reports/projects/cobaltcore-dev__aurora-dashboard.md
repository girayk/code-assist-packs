# cobaltcore-dev/aurora-dashboard

The scan reported 46 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [cobaltcore-dev/aurora-dashboard](https://github.com/cobaltcore-dev/aurora-dashboard) |
| Commit | [`f4d06c6`](https://github.com/cobaltcore-dev/aurora-dashboard/tree/f4d06c6944420aa3074cc190fda3f6921f45ff1c) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 1,041 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 21,628 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 46 | Code Assist found that the code breaks the rule |
| Passed | 18,422 | The code follows the rule |
| Open | 475 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,685 | The rule does not concern this place or the installed version |
| **Total** | **21,628** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cobaltcore-dev__aurora-dashboard.csv.gz](cobaltcore-dev__aurora-dashboard.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 46 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.29.0 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 46 places</summary>

- [packages/aurora/src/client/routes/\_auth/projects/$projectId/authorization/key-manager/containers/-components/CreateContainerModal.tsx:121](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/authorization/key-manager/containers/-components/CreateContainerModal.tsx#L121)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/authorization/key-manager/orders/-components/CreateOrderModal.tsx:124](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/authorization/key-manager/orders/-components/CreateOrderModal.tsx#L124)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/authorization/key-manager/orders/-components/CreateOrderModal.tsx:125](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/authorization/key-manager/orders/-components/CreateOrderModal.tsx#L125)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/authorization/key-manager/secrets/-components/CreateSecretModal.tsx:111](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/authorization/key-manager/secrets/-components/CreateSecretModal.tsx#L111)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/authorization/key-manager/secrets/-components/CreateSecretModal.tsx:112](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/authorization/key-manager/secrets/-components/CreateSecretModal.tsx#L112)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/authorization/key-manager/secrets/-components/CreateSecretModal.tsx:113](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/authorization/key-manager/secrets/-components/CreateSecretModal.tsx#L113)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/compute/flavors/-components/DeleteFlavorModal.tsx:93](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/compute/flavors/-components/DeleteFlavorModal.tsx#L93)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/compute/images/-components/DeleteImageModal.tsx:68](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/compute/images/-components/DeleteImageModal.tsx#L68)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/compute/images/-components/DeleteImagesModal.tsx:71](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/compute/images/-components/DeleteImagesModal.tsx#L71)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/floatingips/-components/-modals/AllocateFloatingIpModal.tsx:133](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/floatingips/-components/-modals/AllocateFloatingIpModal.tsx#L133)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/floatingips/-components/-modals/AllocateFloatingIpModal.tsx:134](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/floatingips/-components/-modals/AllocateFloatingIpModal.tsx#L134)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/floatingips/-components/-modals/AllocateFloatingIpModal.tsx:136](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/floatingips/-components/-modals/AllocateFloatingIpModal.tsx#L136)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/floatingips/-components/-modals/AssociateFloatingIpModal.tsx:67](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/floatingips/-components/-modals/AssociateFloatingIpModal.tsx#L67)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/floatingips/-components/-modals/DetachFloatingIpModal.tsx:61](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/floatingips/-components/-modals/DetachFloatingIpModal.tsx#L61)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/floatingips/-components/-modals/EditFloatingIpModal.tsx:68](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/floatingips/-components/-modals/EditFloatingIpModal.tsx#L68)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/floatingips/-components/-modals/ReleaseFloatingIpModal.tsx:55](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/floatingips/-components/-modals/ReleaseFloatingIpModal.tsx#L55)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/AddRuleModal/AddRuleModal.tsx:134](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/AddRuleModal/AddRuleModal.tsx#L134)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/AddRuleModal/AddRuleModal.tsx:135](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/AddRuleModal/AddRuleModal.tsx#L135)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/AddRuleModal/sections/PortRangeSection.tsx:17](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/AddRuleModal/sections/PortRangeSection.tsx#L17)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/AddRuleModal/sections/RemoteSourceSection.tsx:32](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/AddRuleModal/sections/RemoteSourceSection.tsx#L32)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/AddRuleModal/sections/RuleTypeSection.tsx:22](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/AddRuleModal/sections/RuleTypeSection.tsx#L22)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/AddRuleModal/validation/fieldErrors.ts:28](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/AddRuleModal/validation/fieldErrors.ts#L28)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/DeleteRBACPolicyDialog.tsx:63](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/DeleteRBACPolicyDialog.tsx#L63)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/$securityGroupId/-modals/DeleteRuleDialog.tsx:57](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/%24securityGroupId/-modals/DeleteRuleDialog.tsx#L57)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/network/securitygroups/-components/-modals/DeleteSecurityGroupDialog.tsx:54](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/network/securitygroups/-components/-modals/DeleteSecurityGroupDialog.tsx#L54)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/BucketPolicyModal.tsx:229](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/BucketPolicyModal.tsx#L229)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/BucketPolicyModal.tsx:230](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/BucketPolicyModal.tsx#L230)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/BucketPolicyModal.tsx:231](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/BucketPolicyModal.tsx#L231)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/CorsRuleForm.tsx:43](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/CorsRuleForm.tsx#L43)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/CorsRuleForm.tsx:44](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/CorsRuleForm.tsx#L44)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/EmptyBucketsModal.tsx:85](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/EmptyBucketsModal.tsx#L85)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:149](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L149)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:150](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L150)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:151](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L151)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:152](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L152)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:153](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L153)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:154](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L154)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:155](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L155)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:156](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L156)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx:157](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Buckets/LifecycleRuleForm.tsx#L157)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Ceph/Objects/DeleteObjectModal.tsx:77](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Ceph/Objects/DeleteObjectModal.tsx#L77)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Swift/Containers/DeleteContainerModal.tsx:51](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Swift/Containers/DeleteContainerModal.tsx#L51)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Swift/Containers/EmptyContainerModal.tsx:61](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Swift/Containers/EmptyContainerModal.tsx#L61)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Swift/Containers/EmptyContainersModal.tsx:94](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Swift/Containers/EmptyContainersModal.tsx#L94)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Swift/Objects/DeleteObjectModal.tsx:69](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Swift/Objects/DeleteObjectModal.tsx#L69)
- [packages/aurora/src/client/routes/\_auth/projects/$projectId/storage/-components/Swift/Objects/DeleteObjectsModal.tsx:82](https://github.com/cobaltcore-dev/aurora-dashboard/blob/f4d06c6944420aa3074cc190fda3f6921f45ff1c/packages/aurora/src/client/routes/_auth/projects/%24projectId/storage/-components/Swift/Objects/DeleteObjectsModal.tsx#L82)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 475 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **475** | |

To see all 475 open checks, filter [cobaltcore-dev__aurora-dashboard.csv.gz](cobaltcore-dev__aurora-dashboard.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.1 | 0 | 8,684 | 27 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 5,326 | 0 | 1,388 |
| `zod` | 4.6.7 | 0 | 2,072 | 2 | 0 |
| `@trpc/server` | 11.16.0 | 0 | 1,577 | 267 | 1 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 1,264 |
| `react` | 19.2.8 | 0 | 459 | 0 | 0 |
| `@tanstack/react-router` | 1.168.22 | 0 | 177 | 64 | 0 |
| `@tanstack/react-form` | 1.29.0 | 46 | 71 | 9 | 0 |
| `fastify` | 5.12.6 | 0 | 18 | 41 | 30 |
| `@aws-sdk/client-s3` | 3.1100.0 | 0 | 2 | 51 | 2 |
| `@tanstack/react-query` | 5.99.0 | 0 | 34 | 13 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 1 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **46** | **18,422** | **475** | **2,685** |

<details>
<summary>Results by rule (111 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 37 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 14 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 1 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 0 | 0 | 1 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 12 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 3 | 14 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 16 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 3 | 14 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 17 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 9 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 8 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 21 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 143 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 41 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 232 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 567 | 0 | 677 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 169 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,244 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 169 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 677 | 0 | 567 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 25 | 0 | 144 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 795 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 263 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,244 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 169 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,968 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,286 | 13 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 432 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 42 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 47 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 15 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 113 | 1 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 432 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 47 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 15 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1,231 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1,231 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 432 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 1,328 | 13 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 2 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 62 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 34 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 34 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 46 | 0 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 3 | 9 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 11 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 16 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 16 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 16 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 5 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 34 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 11 | 22 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 5 | 2 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 16 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 26 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 56 | 1 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 1 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 508 | 106 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 511 | 103 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 556 | 58 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 48 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 528 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 67 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 602 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 17 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 38 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 35 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 339 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 101 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 179 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,369 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 70 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@changesets/cli`, `@cloudoperators/juno-ui-components`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@fastify/cookie`, `@fastify/csrf-protection`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/static`, `@fastify/vite`, `@headlessui/react`, `@lingui/cli`, `@lingui/core`, `@lingui/format-po`, `@lingui/react`, `@lingui/swc-plugin`, `@lingui/vite-plugin`, `@playwright/test`, `@tailwindcss/vite`, `@tanstack/intent`, `@tanstack/react-devtools`, `@tanstack/react-virtual`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@trpc/client`, `@trpc/react-query`, `@types/eslint__js`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react-swc`, `class-variance-authority`, `clsx`, `commitizen`, `concurrently`, `conventional-changelog-conventionalcommits`, `cz-customizable`, `dotenv`, `eslint`, `eslint-plugin-lingui`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fastify-plugin`, `focus-trap-react`, `globals`, `husky`, `jsdom`, `node-fetch`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `react-error-boundary`, `react-icons`, `tailwind-merge`, `tsc-alias`, `tsconfig-paths`, `tsup`, `tsx`, `turbo`, `typescript`, `typescript-eslint`, `undici`, `vite-plugin-dts`, `vite-plugin-static-copy`, `vite-plugin-svgr`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cobaltcore-dev/aurora-dashboard.git
cd aurora-dashboard
git checkout f4d06c6944420aa3074cc190fda3f6921f45ff1c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
