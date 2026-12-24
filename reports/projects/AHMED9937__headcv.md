# AHMED9937/headcv

The scan reported 55 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [AHMED9937/headcv](https://github.com/AHMED9937/headcv), "HeadCV is a free and open-source resume builder that simplifies the process of creating, updating, and sharing your resume." |
| Commit | [`a9d168b`](https://github.com/AHMED9937/headcv/tree/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 902 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,840 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 55 | Code Assist found that the code breaks the rule |
| Passed | 1,427 | The code follows the rule |
| Open | 256 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 102 | The rule does not concern this place or the installed version |
| **Total** | **1,840** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AHMED9937__headcv.csv](AHMED9937__headcv.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 54 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.32.0 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The first 50 of 54 places</summary>

- [apps/web/src/dialogs/auth/enable-two-factor.tsx:112](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/auth/enable-two-factor.tsx#L112)
- [apps/web/src/dialogs/auth/enable-two-factor.tsx:113](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/auth/enable-two-factor.tsx#L113)
- [apps/web/src/dialogs/auth/enable-two-factor.tsx:114](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/auth/enable-two-factor.tsx#L114)
- [apps/web/src/dialogs/auth/enable-two-factor.tsx:115](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/auth/enable-two-factor.tsx#L115)
- [apps/web/src/dialogs/resume/index.tsx:84](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L84)
- [apps/web/src/dialogs/resume/index.tsx:214](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L214)
- [apps/web/src/dialogs/resume/index.tsx:287](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L287)
- [apps/web/src/dialogs/resume/sections/award.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/award.tsx#L58)
- [apps/web/src/dialogs/resume/sections/award.tsx:110](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/award.tsx#L110)
- [apps/web/src/dialogs/resume/sections/award.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/award.tsx#L149)
- [apps/web/src/dialogs/resume/sections/certification.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/certification.tsx#L57)
- [apps/web/src/dialogs/resume/sections/certification.tsx:109](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/certification.tsx#L109)
- [apps/web/src/dialogs/resume/sections/certification.tsx:148](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/certification.tsx#L148)
- [apps/web/src/dialogs/resume/sections/cover-letter.tsx:53](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/cover-letter.tsx#L53)
- [apps/web/src/dialogs/resume/sections/cover-letter.tsx:110](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/cover-letter.tsx#L110)
- [apps/web/src/dialogs/resume/sections/custom.tsx:85](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/custom.tsx#L85)
- [apps/web/src/dialogs/resume/sections/custom.tsx:139](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/custom.tsx#L139)
- [apps/web/src/dialogs/resume/sections/education.tsx:66](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/education.tsx#L66)
- [apps/web/src/dialogs/resume/sections/education.tsx:120](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/education.tsx#L120)
- [apps/web/src/dialogs/resume/sections/education.tsx:159](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/education.tsx#L159)
- [apps/web/src/dialogs/resume/sections/experience.tsx:77](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/experience.tsx#L77)
- [apps/web/src/dialogs/resume/sections/experience.tsx:135](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/experience.tsx#L135)
- [apps/web/src/dialogs/resume/sections/experience.tsx:174](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/experience.tsx#L174)
- [apps/web/src/dialogs/resume/sections/experience.tsx:175](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/experience.tsx#L175)
- [apps/web/src/dialogs/resume/sections/interest.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/interest.tsx#L58)
- [apps/web/src/dialogs/resume/sections/interest.tsx:110](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/interest.tsx#L110)
- [apps/web/src/dialogs/resume/sections/interest.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/interest.tsx#L149)
- [apps/web/src/dialogs/resume/sections/language.tsx:53](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/language.tsx#L53)
- [apps/web/src/dialogs/resume/sections/language.tsx:105](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/language.tsx#L105)
- [apps/web/src/dialogs/resume/sections/project.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/project.tsx#L62)
- [apps/web/src/dialogs/resume/sections/project.tsx:116](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/project.tsx#L116)
- [apps/web/src/dialogs/resume/sections/project.tsx:155](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/project.tsx#L155)
- [apps/web/src/dialogs/resume/sections/publication.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/publication.tsx#L57)
- [apps/web/src/dialogs/resume/sections/publication.tsx:109](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/publication.tsx#L109)
- [apps/web/src/dialogs/resume/sections/publication.tsx:148](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/publication.tsx#L148)
- [apps/web/src/dialogs/resume/sections/reference.tsx:56](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/reference.tsx#L56)
- [apps/web/src/dialogs/resume/sections/reference.tsx:108](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/reference.tsx#L108)
- [apps/web/src/dialogs/resume/sections/reference.tsx:147](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/reference.tsx#L147)
- [apps/web/src/dialogs/resume/sections/skill.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/skill.tsx#L62)
- [apps/web/src/dialogs/resume/sections/skill.tsx:114](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/skill.tsx#L114)
- [apps/web/src/dialogs/resume/sections/skill.tsx:153](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/skill.tsx#L153)
- [apps/web/src/dialogs/resume/sections/summary-item.tsx:55](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/summary-item.tsx#L55)
- [apps/web/src/dialogs/resume/sections/summary-item.tsx:115](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/summary-item.tsx#L115)
- [apps/web/src/dialogs/resume/sections/volunteer.tsx:63](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/volunteer.tsx#L63)
- [apps/web/src/dialogs/resume/sections/volunteer.tsx:117](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/volunteer.tsx#L117)
- [apps/web/src/dialogs/resume/sections/volunteer.tsx:156](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/sections/volunteer.tsx#L156)
- [apps/web/src/features/settings/pages/profile.tsx:100](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/pages/profile.tsx#L100)
- [apps/web/src/hooks/use-form-blocker.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/hooks/use-form-blocker.tsx#L57)
- [apps/web/src/hooks/use-form-blocker.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/hooks/use-form-blocker.tsx#L58)
- [apps/web/src/libs/use-inline-resume-form-auto-sync.test.tsx:68](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/libs/use-inline-resume-form-auto-sync.test.tsx#L68)

The list of checks contains all of them.

</details>

### 2. Warning: `BETTER-AUTH-006`, 1 place

| | |
|---|---|
| Rule | `BETTER-AUTH-006` ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `better-auth` 1.6.11 |
| Review | Not reviewed |

**Problem.** genericOAuthClient() was removed from better-auth/client/plugins in 1.7 (absent from src/client/plugins/index.ts); use the standard social client APIs instead.

**Fix.** Remove genericOAuthClient() from your client plugins and call signIn.social({ provider }) / linkSocial().

<details>
<summary>The place</summary>

- [apps/web/src/libs/auth/client.ts:32](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/libs/auth/client.ts#L32)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 256 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **256** | |

<details>
<summary>All 256 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/api/src/features/storage/service.ts:262](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L262) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 2 | `AWS-S3-004` | [packages/api/src/features/storage/service.ts:270](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L270) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [packages/api/src/features/storage/service.ts:284](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L284) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [packages/api/src/features/storage/service.ts:309](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L309) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [packages/api/src/features/storage/service.ts:319](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L319) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [packages/api/src/features/storage/service.ts:322](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L322) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 7 | `AWS-S3-005` | [packages/api/src/features/storage/service.ts:270](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L270) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `AWS-S3-005` | [packages/api/src/features/storage/service.ts:284](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L284) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `AWS-S3-005` | [packages/api/src/features/storage/service.ts:309](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/api/src/features/storage/service.ts#L309) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 10 | `REACT-002` | [packages/pdf/src/templates/shared/rich-text.tsx:36](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/pdf/src/templates/shared/rich-text.tsx#L36) | Unresolved argument of react#cloneElement |
| 11 | `REACT-013` | [packages/ui/src/hooks/use-media-query.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/packages/ui/src/hooks/use-media-query.tsx#L17) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-DOM-001` | [apps/web/src/main.tsx:59](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/main.tsx#L59) | Unresolved argument of react-dom/client#default.createRoot |
| 13 | `TQ-FORM-006` | [apps/web/src/libs/tanstack-form.tsx:120](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/libs/tanstack-form.tsx#L120) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 14 | `TQ-QUERY-001` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Unresolved argument of @tanstack/react-query#useQuery |
| 15 | `TQ-QUERY-001` | [apps/web/src/dialogs/resume/import.tsx:61](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L61) | Unresolved argument of @tanstack/react-query#useMutation |
| 16 | `TQ-QUERY-001` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Unresolved argument of @tanstack/react-query#useQuery |
| 17 | `TQ-QUERY-001` | [apps/web/src/dialogs/resume/index.tsx:59](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L59) | Unresolved argument of @tanstack/react-query#useMutation |
| 18 | `TQ-QUERY-001` | [apps/web/src/dialogs/resume/index.tsx:178](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L178) | Unresolved argument of @tanstack/react-query#useMutation |
| 19 | `TQ-QUERY-001` | [apps/web/src/dialogs/resume/index.tsx:259](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L259) | Unresolved argument of @tanstack/react-query#useMutation |
| 20 | `TQ-QUERY-001` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Unresolved argument of @tanstack/react-query#useQuery |
| 21 | `TQ-QUERY-001` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Unresolved argument of @tanstack/react-query#useQuery |
| 22 | `TQ-QUERY-001` | [apps/web/src/features/auth/pages/resume-password.tsx:30](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/resume-password.tsx#L30) | Unresolved argument of @tanstack/react-query#useMutation |
| 23 | `TQ-QUERY-001` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Unresolved argument of @tanstack/react-query#useQuery |
| 24 | `TQ-QUERY-001` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:90](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L90) | Unresolved argument of @tanstack/react-query#useMutation |
| 25 | `TQ-QUERY-001` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Unresolved argument of @tanstack/react-query#useQuery |
| 26 | `TQ-QUERY-001` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Unresolved argument of @tanstack/react-query#useQuery |
| 27 | `TQ-QUERY-001` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Unresolved argument of @tanstack/react-query#useQuery |
| 28 | `TQ-QUERY-001` | [apps/web/src/features/resume/builder/ai-assistant.tsx:179](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L179) | Unresolved argument of @tanstack/react-query#useMutation |
| 29 | `TQ-QUERY-001` | [apps/web/src/features/resume/builder/ai-assistant.tsx:200](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L200) | Unresolved argument of @tanstack/react-query#useMutation |
| 30 | `TQ-QUERY-001` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Unresolved argument of @tanstack/react-query#useQuery |
| 31 | `TQ-QUERY-001` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Unresolved argument of @tanstack/react-query#useQuery |
| 32 | `TQ-QUERY-001` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Unresolved argument of @tanstack/react-query#useQuery |
| 33 | `TQ-QUERY-001` | [apps/web/src/features/settings/pages/danger-zone.tsx:24](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/pages/danger-zone.tsx#L24) | Unresolved argument of @tanstack/react-query#useMutation |
| 34 | `TQ-QUERY-001` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:59](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L59) | Unresolved argument of @tanstack/react-query#useMutation |
| 35 | `TQ-QUERY-001` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L60) | Unresolved argument of @tanstack/react-query#useMutation |
| 36 | `TQ-QUERY-001` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Unresolved argument of @tanstack/react-query#useQuery |
| 37 | `TQ-QUERY-001` | [apps/web/src/routes/agent/-components/thread-workspace.tsx:416](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-workspace.tsx#L416) | Unresolved argument of @tanstack/react-query#useMutation |
| 38 | `TQ-QUERY-001` | [apps/web/src/routes/agent/-components/thread-workspace.tsx:417](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-workspace.tsx#L417) | Unresolved argument of @tanstack/react-query#useMutation |
| 39 | `TQ-QUERY-001` | [apps/web/src/routes/agent/-components/thread-workspace.tsx:418](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-workspace.tsx#L418) | Unresolved argument of @tanstack/react-query#useMutation |
| 40 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-components/header.tsx:306](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-components/header.tsx#L306) | Unresolved argument of @tanstack/react-query#useMutation |
| 41 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-components/header.tsx:307](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-components/header.tsx#L307) | Unresolved argument of @tanstack/react-query#useMutation |
| 42 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-sidebar/left/sections/picture.tsx:76](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/left/sections/picture.tsx#L76) | Unresolved argument of @tanstack/react-query#useMutation |
| 43 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-sidebar/left/sections/picture.tsx:79](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/left/sections/picture.tsx#L79) | Unresolved argument of @tanstack/react-query#useMutation |
| 44 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Unresolved argument of @tanstack/react-query#useQuery |
| 45 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/sharing.tsx:28](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/sharing.tsx#L28) | Unresolved argument of @tanstack/react-query#useMutation |
| 46 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/sharing.tsx:29](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/sharing.tsx#L29) | Unresolved argument of @tanstack/react-query#useMutation |
| 47 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/sharing.tsx:30](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/sharing.tsx#L30) | Unresolved argument of @tanstack/react-query#useMutation |
| 48 | `TQ-QUERY-001` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Unresolved argument of @tanstack/react-query#useQuery |
| 49 | `TQ-QUERY-001` | [apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx#L42) | Unresolved argument of @tanstack/react-query#useMutation |
| 50 | `TQ-QUERY-001` | [apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx:43](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx#L43) | Unresolved argument of @tanstack/react-query#useMutation |
| 51 | `TQ-QUERY-001` | [apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx#L42) | Unresolved argument of @tanstack/react-query#useMutation |
| 52 | `TQ-QUERY-001` | [apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx:43](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx#L43) | Unresolved argument of @tanstack/react-query#useMutation |
| 53 | `TQ-QUERY-001` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Unresolved argument of @tanstack/react-query#useQuery |
| 54 | `TQ-QUERY-001` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Unresolved argument of @tanstack/react-query#useQuery |
| 55 | `TQ-QUERY-001` | [apps/web/src/routes/templates/index.tsx:109](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/templates/index.tsx#L109) | Unresolved argument of @tanstack/react-query#useMutation |
| 56 | `TQ-QUERY-001` | [apps/web/src/routes/templates/index.tsx:110](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/templates/index.tsx#L110) | Unresolved argument of @tanstack/react-query#useMutation |
| 57 | `TQ-QUERY-002` | [apps/web/src/features/resume/ats/ats-ai.test.tsx:98](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.test.tsx#L98) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 58 | `TQ-QUERY-002` | [apps/web/src/routes/\_\_root.tsx:107](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/__root.tsx#L107) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 59 | `TQ-QUERY-003` | [apps/web/src/routes/builder/$resumeId/route.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/route.tsx#L57) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 60 | `TQ-QUERY-006` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 61 | `TQ-QUERY-006` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 62 | `TQ-QUERY-006` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 63 | `TQ-QUERY-006` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 64 | `TQ-QUERY-006` | [apps/web/src/features/billing/use-subscription.ts:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 65 | `TQ-QUERY-006` | [apps/web/src/features/billing/use-subscription.ts:38](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 66 | `TQ-QUERY-006` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 67 | `TQ-QUERY-006` | [apps/web/src/features/resume/ats/ats-ai.ts:64](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L64) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 68 | `TQ-QUERY-006` | [apps/web/src/features/resume/ats/ats-ai.ts:65](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L65) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 69 | `TQ-QUERY-006` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 70 | `TQ-QUERY-006` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 71 | `TQ-QUERY-006` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 72 | `TQ-QUERY-006` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 73 | `TQ-QUERY-006` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 74 | `TQ-QUERY-006` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 75 | `TQ-QUERY-006` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 76 | `TQ-QUERY-006` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 77 | `TQ-QUERY-006` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 78 | `TQ-QUERY-006` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 79 | `TQ-QUERY-006` | [apps/web/src/routes/builder/$resumeId/route.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/route.tsx#L57) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 80 | `TQ-QUERY-006` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:69](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L69) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 81 | `TQ-QUERY-006` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 82 | `TQ-QUERY-006` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 83 | `TQ-QUERY-012` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-012` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 85 | `TQ-QUERY-012` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 86 | `TQ-QUERY-012` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 87 | `TQ-QUERY-012` | [apps/web/src/features/billing/use-subscription.ts:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 88 | `TQ-QUERY-012` | [apps/web/src/features/billing/use-subscription.ts:38](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 89 | `TQ-QUERY-012` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 90 | `TQ-QUERY-012` | [apps/web/src/features/resume/ats/ats-ai.ts:64](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L64) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [apps/web/src/features/resume/ats/ats-ai.ts:65](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L65) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [apps/web/src/features/resume/ats/ats-context.tsx:63](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-context.tsx#L63) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Cannot verify @tanstack/react-query#useQuery enabled |
| 94 | `TQ-QUERY-012` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Cannot verify @tanstack/react-query#useQuery enabled |
| 96 | `TQ-QUERY-012` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Cannot verify @tanstack/react-query#useQuery enabled |
| 97 | `TQ-QUERY-012` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 98 | `TQ-QUERY-012` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Cannot verify @tanstack/react-query#useQuery enabled |
| 99 | `TQ-QUERY-012` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Cannot verify @tanstack/react-query#useQuery enabled |
| 100 | `TQ-QUERY-012` | [apps/web/src/routes/builder/$resumeId/-sidebar/left/sections/picture.tsx:67](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/left/sections/picture.tsx#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-012` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-012` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 104 | `TQ-QUERY-012` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:37](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 105 | `TQ-QUERY-012` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:69](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L69) | Cannot verify @tanstack/react-query#useQuery enabled |
| 106 | `TQ-QUERY-012` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-012` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 108 | `TQ-QUERY-013` | [apps/web/src/features/resume/builder/ai-assistant.test.tsx:181](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.test.tsx#L181) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 109 | `TQ-QUERY-013` | [apps/web/src/routes/checkout/success.test.tsx:35](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/checkout/success.test.tsx#L35) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 110 | `TQ-QUERY-014` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 111 | `TQ-QUERY-014` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 112 | `TQ-QUERY-014` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 113 | `TQ-QUERY-014` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 114 | `TQ-QUERY-014` | [apps/web/src/features/billing/use-subscription.ts:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L22) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 115 | `TQ-QUERY-014` | [apps/web/src/features/billing/use-subscription.ts:38](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L38) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 116 | `TQ-QUERY-014` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 117 | `TQ-QUERY-014` | [apps/web/src/features/resume/ats/ats-ai.ts:64](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L64) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 118 | `TQ-QUERY-014` | [apps/web/src/features/resume/ats/ats-ai.ts:65](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L65) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 119 | `TQ-QUERY-014` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 120 | `TQ-QUERY-014` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 121 | `TQ-QUERY-014` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 122 | `TQ-QUERY-014` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 123 | `TQ-QUERY-014` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 124 | `TQ-QUERY-014` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 125 | `TQ-QUERY-014` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 126 | `TQ-QUERY-014` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 127 | `TQ-QUERY-014` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L58) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 128 | `TQ-QUERY-014` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 129 | `TQ-QUERY-014` | [apps/web/src/routes/builder/$resumeId/route.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/route.tsx#L57) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 130 | `TQ-QUERY-014` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:69](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L69) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 131 | `TQ-QUERY-014` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 132 | `TQ-QUERY-014` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 133 | `TQ-QUERY-015` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 134 | `TQ-QUERY-015` | [apps/web/src/dialogs/resume/import.tsx:61](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L61) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 135 | `TQ-QUERY-015` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 136 | `TQ-QUERY-015` | [apps/web/src/dialogs/resume/index.tsx:59](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L59) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 137 | `TQ-QUERY-015` | [apps/web/src/dialogs/resume/index.tsx:178](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L178) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 138 | `TQ-QUERY-015` | [apps/web/src/dialogs/resume/index.tsx:259](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/index.tsx#L259) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 139 | `TQ-QUERY-015` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 140 | `TQ-QUERY-015` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 141 | `TQ-QUERY-015` | [apps/web/src/features/auth/pages/resume-password.tsx:30](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/resume-password.tsx#L30) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 142 | `TQ-QUERY-015` | [apps/web/src/features/billing/use-subscription.ts:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L22) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 143 | `TQ-QUERY-015` | [apps/web/src/features/billing/use-subscription.ts:38](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L38) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 144 | `TQ-QUERY-015` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 145 | `TQ-QUERY-015` | [apps/web/src/features/resume/ats/ats-ai.ts:64](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L64) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 146 | `TQ-QUERY-015` | [apps/web/src/features/resume/ats/ats-ai.ts:65](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L65) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 147 | `TQ-QUERY-015` | [apps/web/src/features/resume/ats/ats-ai.ts:70](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L70) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 148 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:90](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L90) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 149 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 150 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 151 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 152 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/ai-assistant.tsx:179](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L179) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 153 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/ai-assistant.tsx:200](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L200) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 154 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 155 | `TQ-QUERY-015` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:66](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L66) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 156 | `TQ-QUERY-015` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 157 | `TQ-QUERY-015` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 158 | `TQ-QUERY-015` | [apps/web/src/features/settings/pages/danger-zone.tsx:24](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/pages/danger-zone.tsx#L24) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 159 | `TQ-QUERY-015` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:59](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L59) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 160 | `TQ-QUERY-015` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L60) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 161 | `TQ-QUERY-015` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 162 | `TQ-QUERY-015` | [apps/web/src/routes/agent/-components/thread-workspace.tsx:416](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-workspace.tsx#L416) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 163 | `TQ-QUERY-015` | [apps/web/src/routes/agent/-components/thread-workspace.tsx:417](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-workspace.tsx#L417) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 164 | `TQ-QUERY-015` | [apps/web/src/routes/agent/-components/thread-workspace.tsx:418](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-workspace.tsx#L418) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 165 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-components/header.tsx:306](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-components/header.tsx#L306) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 166 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-components/header.tsx:307](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-components/header.tsx#L307) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 167 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/left/sections/picture.tsx:76](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/left/sections/picture.tsx#L76) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 168 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/left/sections/picture.tsx:79](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/left/sections/picture.tsx#L79) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 169 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 170 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L58) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 171 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:63](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L63) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 172 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/sharing.tsx:28](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/sharing.tsx#L28) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 173 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/sharing.tsx:29](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/sharing.tsx#L29) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 174 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/sharing.tsx:30](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/sharing.tsx#L30) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 175 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 176 | `TQ-QUERY-015` | [apps/web/src/routes/builder/$resumeId/route.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/route.tsx#L57) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 177 | `TQ-QUERY-015` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:69](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L69) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 178 | `TQ-QUERY-015` | [apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx#L42) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 179 | `TQ-QUERY-015` | [apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx:43](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/context-menu.tsx#L43) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 180 | `TQ-QUERY-015` | [apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx#L42) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 181 | `TQ-QUERY-015` | [apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx:43](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/menus/dropdown-menu.tsx#L43) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 182 | `TQ-QUERY-015` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 183 | `TQ-QUERY-015` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 184 | `TQ-QUERY-015` | [apps/web/src/routes/templates/index.tsx:109](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/templates/index.tsx#L109) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 185 | `TQ-QUERY-015` | [apps/web/src/routes/templates/index.tsx:110](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/templates/index.tsx#L110) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 186 | `TQ-QUERY-016` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 187 | `TQ-QUERY-016` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 188 | `TQ-QUERY-016` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 189 | `TQ-QUERY-016` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 190 | `TQ-QUERY-016` | [apps/web/src/features/billing/use-subscription.ts:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L22) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 191 | `TQ-QUERY-016` | [apps/web/src/features/billing/use-subscription.ts:38](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L38) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 192 | `TQ-QUERY-016` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 193 | `TQ-QUERY-016` | [apps/web/src/features/resume/ats/ats-ai.ts:64](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L64) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 194 | `TQ-QUERY-016` | [apps/web/src/features/resume/ats/ats-ai.ts:65](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L65) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 195 | `TQ-QUERY-016` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 196 | `TQ-QUERY-016` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 197 | `TQ-QUERY-016` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 198 | `TQ-QUERY-016` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 199 | `TQ-QUERY-016` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 200 | `TQ-QUERY-016` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 201 | `TQ-QUERY-016` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 202 | `TQ-QUERY-016` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 203 | `TQ-QUERY-016` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L58) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 204 | `TQ-QUERY-016` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 205 | `TQ-QUERY-016` | [apps/web/src/routes/builder/$resumeId/route.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/route.tsx#L57) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 206 | `TQ-QUERY-016` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:69](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L69) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 207 | `TQ-QUERY-016` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 208 | `TQ-QUERY-016` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 209 | `TQ-QUERY-017` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 210 | `TQ-QUERY-017` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 211 | `TQ-QUERY-017` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 212 | `TQ-QUERY-017` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 213 | `TQ-QUERY-017` | [apps/web/src/features/billing/use-subscription.ts:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L22) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 214 | `TQ-QUERY-017` | [apps/web/src/features/billing/use-subscription.ts:38](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L38) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 215 | `TQ-QUERY-017` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 216 | `TQ-QUERY-017` | [apps/web/src/features/resume/ats/ats-ai.ts:64](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L64) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 217 | `TQ-QUERY-017` | [apps/web/src/features/resume/ats/ats-ai.ts:65](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L65) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 218 | `TQ-QUERY-017` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 219 | `TQ-QUERY-017` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 220 | `TQ-QUERY-017` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 221 | `TQ-QUERY-017` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 222 | `TQ-QUERY-017` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 223 | `TQ-QUERY-017` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 224 | `TQ-QUERY-017` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 225 | `TQ-QUERY-017` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 226 | `TQ-QUERY-017` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L58) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 227 | `TQ-QUERY-017` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 228 | `TQ-QUERY-017` | [apps/web/src/routes/builder/$resumeId/route.tsx:57](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/route.tsx#L57) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 229 | `TQ-QUERY-017` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:69](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L69) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 230 | `TQ-QUERY-017` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 231 | `TQ-QUERY-017` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 232 | `TQ-QUERY-019` | [apps/web/src/components/input/github-stars-button.tsx:9](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/components/input/github-stars-button.tsx#L9) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 233 | `TQ-QUERY-019` | [apps/web/src/dialogs/resume/import.tsx:62](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/dialogs/resume/import.tsx#L62) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 234 | `TQ-QUERY-019` | [apps/web/src/features/auth/components/social-auth.tsx:39](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/components/social-auth.tsx#L39) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 235 | `TQ-QUERY-019` | [apps/web/src/features/auth/pages/login.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/auth/pages/login.tsx#L41) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 236 | `TQ-QUERY-019` | [apps/web/src/features/billing/use-subscription.ts:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L22) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 237 | `TQ-QUERY-019` | [apps/web/src/features/billing/use-subscription.ts:38](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/billing/use-subscription.ts#L38) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 238 | `TQ-QUERY-019` | [apps/web/src/features/command-palette/pages/resumes.tsx:22](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/command-palette/pages/resumes.tsx#L22) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 239 | `TQ-QUERY-019` | [apps/web/src/features/resume/ats/ats-ai.ts:64](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L64) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 240 | `TQ-QUERY-019` | [apps/web/src/features/resume/ats/ats-ai.ts:65](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/ats/ats-ai.ts#L65) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 241 | `TQ-QUERY-019` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:91](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L91) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 242 | `TQ-QUERY-019` | [apps/web/src/features/resume/builder/ai-assistant-panel.tsx:149](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant-panel.tsx#L149) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 243 | `TQ-QUERY-019` | [apps/web/src/features/resume/builder/ai-assistant.tsx:129](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/ai-assistant.tsx#L129) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 244 | `TQ-QUERY-019` | [apps/web/src/features/resume/builder/field-ai-actions.tsx:60](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/builder/field-ai-actions.tsx#L60) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 245 | `TQ-QUERY-019` | [apps/web/src/features/resume/public/public-resume.tsx:17](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/resume/public/public-resume.tsx#L17) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 246 | `TQ-QUERY-019` | [apps/web/src/features/settings/authentication/components/hooks.tsx:171](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/features/settings/authentication/components/hooks.tsx#L171) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 247 | `TQ-QUERY-019` | [apps/web/src/routes/agent/-components/thread-sidebar.tsx:207](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/agent/-components/thread-sidebar.tsx#L207) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 248 | `TQ-QUERY-019` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:54](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L54) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 249 | `TQ-QUERY-019` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/resume-analysis.tsx:58](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/resume-analysis.tsx#L58) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 250 | `TQ-QUERY-019` | [apps/web/src/routes/builder/$resumeId/-sidebar/right/sections/statistics.tsx:13](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/builder/%24resumeId/-sidebar/right/sections/statistics.tsx#L13) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 251 | `TQ-QUERY-019` | [apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx:69](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/-components/cards/resume-thumbnail.tsx#L69) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 252 | `TQ-QUERY-019` | [apps/web/src/routes/dashboard/resumes/index.tsx:41](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L41) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 253 | `TQ-QUERY-019` | [apps/web/src/routes/dashboard/resumes/index.tsx:42](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/dashboard/resumes/index.tsx#L42) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 254 | `TQ-ROUTER-004` | [apps/web/src/router.tsx:18](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/router.tsx#L18) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 255 | `TQ-ROUTER-005` | [apps/web/src/main.tsx:52](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/main.tsx#L52) | Cannot verify @tanstack/react-router#RouterProvider router |
| 256 | `TQ-ROUTER-008` | [apps/web/src/routes/$username/$slug.tsx:61](https://github.com/AHMED9937/headcv/blob/a9d168b3e65b5c18f1e8685d341fc74e6ced98d6/apps/web/src/routes/%24username/%24slug.tsx#L61) | Unresolved argument of @tanstack/react-router#redirect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 741 | 0 | 0 |
| `react` | 19.2.6 | 0 | 503 | 2 | 0 |
| `@tanstack/react-query` | 5.100.14 | 0 | 89 | 240 | 0 |
| `@tanstack/react-router` | 1.170.8 | 0 | 76 | 3 | 0 |
| `@tanstack/react-form` | 1.32.0 | 54 | 2 | 1 | 0 |
| `vitest` | 4.1.7 | 0 | 0 | 0 | 37 |
| `drizzle-orm` | 1.0.0-rc.3 | 0 | 0 | 0 | 27 |
| `ai` | 6.0.276 | 0 | 0 | 0 | 21 |
| `@aws-sdk/client-s3` | 3.1053.0 | 0 | 3 | 9 | 1 |
| `nodemailer` | 8.0.8 | 0 | 0 | 0 | 7 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 5 | 0 | 1 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 6 |
| `pg` | 8.21.0 | 0 | 2 | 0 | 2 |
| `zustand` | 5.0.13 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 2 | 1 | 0 |
| `better-auth` | 1.6.11 | 1 | 0 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `hono` | 4.12.23 | 0 | 0 | 0 | 0 |
| `jose` | 6.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.14 | 0 | 0 | 0 | 0 |
| **Total** | | **55** | **1,427** | **256** | **102** |

<details>
<summary>Results by rule (92 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 8 |
| [`AI-SDK-007`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/agent/agent.ts#L206-L218) | 0 | 0 | 0 | 1 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 5 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 7 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 3 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-006`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219) | 1 | 0 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 23 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 3 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 12 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 6 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 75 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 92 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 286 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 54 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 16 | 43 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 23 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 25 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 15 | 2 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 23 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 53 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 23 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 23 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 22 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 15 | 1 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-013`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/lazyRouteComponent.tsx#L16-L35) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-015`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/stripSearchParamsFunction.md#L8-L14) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 42 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 10 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 7 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 5 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 25 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 195 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 28 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 80 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 430 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.276 (rules cover 7.x), `drizzle-orm` 1.0.0-rc.3 (rules cover 0.x), `hono` 4.12.23 (rules cover 5.x), `ioredis` 5.11.1 (rules cover 6.x), `nodemailer` 8.0.8 (rules cover 10.x), `vitest` 4.1.7 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `@testing-library/user-event`, `jose`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `better-auth`, so their rules did not run.
- **No rule pack.** 125 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/react`, `@babel/core`, `@base-ui/react`, `@better-auth/api-key`, `@better-auth/drizzle-adapter`, `@better-auth/infra`, `@better-auth/oauth-provider`, `@better-auth/passkey`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@fontsource-variable/inter`, `@fontsource-variable/playfair-display`, `@fontsource/noto-sans-arabic`, `@hono/node-server`, `@lingui/babel-plugin-lingui-macro`, `@lingui/cli`, `@lingui/core`, `@lingui/format-po`, `@lingui/react`, `@lingui/vite-plugin`, `@modelcontextprotocol/sdk`, `@napi-rs/canvas`, `@orpc/client`, `@orpc/experimental-ratelimit`, `@orpc/json-schema`, `@orpc/openapi`, `@orpc/server`, `@orpc/tanstack-query`, `@orpc/zod`, `@phosphor-icons/react`, `@phosphor-icons/web`, `@react-email/ui`, `@react-pdf/renderer`, `@react-pdf/types`, `@rolldown/plugin-babel`, `@sindresorhus/slugify`, `@t3-oss/env-core`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/react-hotkeys`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@tiptap/extension-color`, `@tiptap/extension-highlight`, `@tiptap/extension-table`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/babel__core`, `@types/bcrypt`, `@types/js-cookie`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `@typescript/native-preview`, `@uiw/color-convert`, `@uiw/react-color-colorful`, `@vercel/functions`, `@vitest/coverage-v8`, `babel-plugin-macros`, `babel-plugin-react-compiler`, `bcrypt`, `cjk-regex`, `class-variance-authority`, `clsx`, `cmdk`, `deepmerge-ts`, `dodopayments`, `dompurify`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `es-toolkit`, `esbuild`, `fast-diff`, `fast-json-patch`, `fuse.js`, `happy-dom`, `immer`, `js-cookie`, `jsonrepair`, `knip`, `lefthook`, `motion`, `next-themes`, `node-html-parser`, `npm-check-updates`, `ollama-ai-provider-v2`, `pdfjs-dist`, `phosphor-icons-react-pdf`, `postcss`, `qrcode.react`, `react-easy-crop`, `react-email`, `react-markdown`, `react-pdf-html`, `react-resizable-panels`, `react-window`, `resumable-stream`, `sharp`, `sonner`, `tailwind-merge`, `ts-pattern`, `tsdown`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `unique-names-generator`, `usehooks-ts`, `uuid`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AHMED9937/headcv.git
cd headcv
git checkout a9d168b3e65b5c18f1e8685d341fc74e6ced98d6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
