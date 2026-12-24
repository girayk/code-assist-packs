# Hackdex-App/hackdex-website

The scan reported 23 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Hackdex-App/hackdex-website](https://github.com/Hackdex-App/hackdex-website) |
| Commit | [`22364b1`](https://github.com/Hackdex-App/hackdex-website/tree/22364b1ea0309338ea57568220730c5db862aabc) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 229 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,728 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 23 | Code Assist found that the code breaks the rule |
| Passed | 666 | The code follows the rule |
| Open | 74 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 965 | The rule does not concern this place or the installed version |
| **Total** | **1,728** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Hackdex-App__hackdex-website.csv](Hackdex-App__hackdex-website.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEXT-REVALIDATE-001`, 23 places

| | |
|---|---|
| Rule | `NEXT-REVALIDATE-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45)) |
| Severity | Warning |
| Library | `next` 15.5.28 |
| Review | Not reviewed |

**Problem.** revalidateTag requires a cacheLife profile as its second argument in Next.js 16; the single-argument form is deprecated and produces a TypeScript error.

**Fix.** Pass a profile, for example revalidateTag('posts', 'max'), or call updateTag(tag) inside a Server Action when the write must be visible immediately.

<details>
<summary>All 23 places</summary>

- [src/app/api/refresh/\[slug\]/route.ts:18](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/refresh/%5Bslug%5D/route.ts#L18)
- [src/app/api/refresh/\[slug\]/route.ts:19](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/refresh/%5Bslug%5D/route.ts#L19)
- [src/app/api/refresh/route.ts:24](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/refresh/route.ts#L24)
- [src/app/api/tags/refresh/route.ts:18](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/tags/refresh/route.ts#L18)
- [src/app/discover/revalidate.ts:4](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/discover/revalidate.ts#L4)
- [src/app/hack/\[slug\]/actions.ts:430](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/actions.ts#L430)
- [src/app/hack/\[slug\]/actions.ts:530](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/actions.ts#L530)
- [src/app/hack/\[slug\]/actions.ts:577](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/actions.ts#L577)
- [src/app/hack/\[slug\]/actions.ts:646](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/actions.ts#L646)
- [src/app/hack/\[slug\]/actions.ts:725](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/actions.ts#L725)
- [src/app/hack/\[slug\]/actions.ts:827](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/actions.ts#L827)
- [src/app/hack/\[slug\]/actions.ts:902](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/actions.ts#L902)
- [src/app/hack/actions.ts:183](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L183)
- [src/app/hack/actions.ts:275](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L275)
- [src/app/hack/actions.ts:417](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L417)
- [src/app/hack/actions.ts:418](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L418)
- [src/app/hack/actions.ts:517](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L517)
- [src/app/hack/actions.ts:527](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L527)
- [src/app/hack/actions.ts:637](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L637)
- [src/app/hack/actions.ts:638](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L638)
- [src/app/submit/actions.ts:187](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/submit/actions.ts#L187)
- [src/app/submit/actions.ts:321](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/submit/actions.ts#L321)
- [src/app/submit/actions.ts:394](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/submit/actions.ts#L394)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 33 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 27 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **74** | |

<details>
<summary>All 74 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/account/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/account/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/dashboard/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/approve/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/approve/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/changelog/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/changelog/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/edit/layout.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/edit/layout.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/edit/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/edit/patch/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/edit/patch/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/session/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/session/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/stats/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/stats/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/versions/layout.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/versions/layout.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/hack/\[slug\]/versions/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/versions/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/login/forgot/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/login/forgot/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/login/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/login/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/submit/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/submit/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-HANDLER-001` | [src/app/api/discord/interactions/route.ts:301](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/discord/interactions/route.ts#L301) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/discord/register/route.ts:9](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/discord/register/route.ts#L9) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/discover/refresh/route.ts:6](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/discover/refresh/route.ts#L6) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [src/app/api/download/\[slug\]/\[ext\]/route.ts:4](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/download/%5Bslug%5D/%5Bext%5D/route.ts#L4) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:4](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/health/route.ts#L4) | Unresolved result for GET |
| 22 | `NEXT-HANDLER-001` | [src/app/api/notice/route.ts:35](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/notice/route.ts#L35) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/patches/\[id\]/download/route.ts:4](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/patches/%5Bid%5D/download/route.ts#L4) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/refresh/\[slug\]/route.ts:6](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/refresh/%5Bslug%5D/route.ts#L6) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/refresh/route.ts:12](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/refresh/route.ts#L12) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/resend/inbound/route.ts:59](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/resend/inbound/route.ts#L59) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/tags/refresh/route.ts:7](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/tags/refresh/route.ts#L7) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [src/app/auth/confirm/route.ts:6](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/auth/confirm/route.ts#L6) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/auth/signout/route.ts:5](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/auth/signout/route.ts#L5) | Unresolved result flow for POST |
| 30 | `NEXT-IMAGE-001` | [src/components/Account/Avatar.tsx:139](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Account/Avatar.tsx#L139) | Cannot verify next/image#default width, height |
| 31 | `NEXT-IMAGE-001` | [src/components/Hack/HackDetailView.tsx:445](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Hack/HackDetailView.tsx#L445) | Cannot verify next/image#default width, height |
| 32 | `NEXT-LINK-001` | [src/components/Dashboard/HackList.tsx:182](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Dashboard/HackList.tsx#L182) | Cannot verify next/link#default href, as |
| 33 | `NEXT-LINK-001` | [src/components/Footer.tsx:64](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Footer.tsx#L64) | Cannot verify next/link#default href, as |
| 34 | `NEXT-LINK-001` | [src/components/Footer.tsx:77](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Footer.tsx#L77) | Cannot verify next/link#default href, as |
| 35 | `NEXT-LINK-001` | [src/components/FooterAccountLinks.tsx:21](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/FooterAccountLinks.tsx#L21) | Cannot verify next/link#default href, as |
| 36 | `NEXT-LINK-001` | [src/components/Header.tsx:22](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Header.tsx#L22) | Cannot verify next/link#default href, as |
| 37 | `NEXT-LINK-001` | [src/components/Home/Shelf.tsx:54](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Home/Shelf.tsx#L54) | Cannot verify next/link#default href, as |
| 38 | `NEXT-LINK-001` | [src/components/MobileMenu.tsx:71](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/MobileMenu.tsx#L71) | Cannot verify next/link#default href, as |
| 39 | `NEXT-LINK-001` | [src/components/MobileTabs.tsx:24](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/MobileTabs.tsx#L24) | Cannot verify next/link#default href, as |
| 40 | `NEXT-LINK-001` | [src/components/Submit/SubmitAuthOverlay.tsx:62](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Submit/SubmitAuthOverlay.tsx#L62) | Cannot verify next/link#default href, as |
| 41 | `NEXT-LINK-001` | [src/components/Submit/SubmitAuthOverlay.tsx:70](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Submit/SubmitAuthOverlay.tsx#L70) | Cannot verify next/link#default href, as |
| 42 | `NEXT-RENDER-001` | [src/app/hack/\[slug\]/page.tsx:13](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/page.tsx#L13) | Unresolved return for generateStaticParams |
| 43 | `NEXT-REVALIDATE-001` | [src/app/hack/actions.ts:396](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L396) | Unresolved argument of next/cache#revalidateTag |
| 44 | `NEXT-REVALIDATE-001` | [src/app/hack/actions.ts:644](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/actions.ts#L644) | Unresolved argument of next/cache#revalidateTag |
| 45 | `NEXT-RSC-001` | [src/app/account/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/account/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [src/app/dashboard/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/approve/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/approve/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/changelog/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/changelog/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/edit/layout.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/edit/layout.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/edit/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/edit/patch/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/edit/patch/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/session/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/session/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/stats/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/stats/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/versions/layout.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/versions/layout.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [src/app/hack/\[slug\]/versions/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/hack/%5Bslug%5D/versions/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [src/app/login/forgot/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/login/forgot/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [src/app/login/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/login/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [src/app/submit/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/submit/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-SCRIPT-001` | [src/app/dashboard/page.tsx:1](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/dashboard/page.tsx#L1) | Unsupported view flow |
| 62 | `REACT-DOM-003` | [src/components/Hack/PatchModule.tsx:408](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Hack/PatchModule.tsx#L408) | Unresolved argument of react-dom#createPortal |
| 63 | `REACT-DOM-003` | [src/components/Hack/PatchModule.tsx:438](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/Hack/PatchModule.tsx#L438) | Unresolved argument of react-dom#createPortal |
| 64 | `REACT-DOM-003` | [src/components/MobileMenu.tsx:109](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/components/MobileMenu.tsx#L109) | Unresolved argument of react-dom#createPortal |
| 65 | `RESEND-004` | [scripts/send-announcement.mts:247](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/scripts/send-announcement.mts#L247) | Unresolved argument of resend#Resend |
| 66 | `RESEND-004` | [src/app/api/resend/inbound/route.ts:81](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/resend/inbound/route.ts#L81) | Unresolved argument of resend#Resend |
| 67 | `RESEND-004` | [src/utils/email.ts:15](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/utils/email.ts#L15) | Unresolved argument of resend#Resend |
| 68 | `RESEND-004` | [src/utils/hack-review.ts:144](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/utils/hack-review.ts#L144) | Unresolved argument of resend#Resend |
| 69 | `RESEND-005` | [scripts/send-announcement.mts:250](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/scripts/send-announcement.mts#L250) | Cannot verify resend#Resend idempotencyKey |
| 70 | `RESEND-006` | [src/app/api/resend/inbound/route.ts:84](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/app/api/resend/inbound/route.ts#L84) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |
| 71 | `SUPABASE-002` | [scripts/send-announcement.mts:229](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/scripts/send-announcement.mts#L229) | Unresolved argument of @supabase/supabase-js#createClient |
| 72 | `SUPABASE-002` | [src/utils/supabase/server.ts:36](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/utils/supabase/server.ts#L36) | Unresolved argument of @supabase/supabase-js#createClient |
| 73 | `SUPABASE-003` | [scripts/send-announcement.mts:229](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/scripts/send-announcement.mts#L229) | Unresolved argument of @supabase/supabase-js#createClient |
| 74 | `SUPABASE-003` | [src/utils/supabase/server.ts:36](https://github.com/Hackdex-App/hackdex-website/blob/22364b1ea0309338ea57568220730c5db862aabc/src/utils/supabase/server.ts#L36) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.28 | 23 | 283 | 61 | 965 |
| `react` | 19.1.2 | 0 | 359 | 0 | 0 |
| `resend` | 6.22.0 | 0 | 10 | 6 | 0 |
| `@supabase/supabase-js` | 2.74.0 | 0 | 11 | 4 | 0 |
| `react-dom` | 19.1.2 | 0 | 3 | 3 | 0 |
| `tailwindcss` | 4.1.17 | 0 | 0 | 0 | 0 |
| **Total** | | **23** | **666** | **74** | **965** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 42 | 0 | 380 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 38 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 422 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 56 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 12 | 16 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 17 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 13 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 3 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 4 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 68 | 10 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 28 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 23 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 73 | 16 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 41 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 111 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 40 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 194 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 3 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 7 | 4 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 1 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 3 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 3 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@headlessui/react`, `@opennextjs/cloudflare`, `@supabase/ssr`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/canvas-confetti`, `@types/mjml`, `@types/mjml-core`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/serialize-javascript`, `@vercel/analytics`, `@vercel/edge-config`, `aws4fetch`, `canvas-confetti`, `chart.js`, `discord-api-types`, `discord-interactions`, `embla-carousel-react`, `js-sha1`, `mdast-util-to-hast`, `minio`, `mjml`, `next-turnstile`, `patch-package`, `raw-loader`, `react-chartjs-2`, `react-icons`, `react-markdown`, `rehype-slug`, `remark-custom-header-id`, `remark-gfm`, `rom-patcher-js`, `schema-dts`, `serialize-javascript`, `sonner`, `typescript`, `unist-util-visit`, `uuid`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Hackdex-App/hackdex-website.git
cd hackdex-website
git checkout 22364b1ea0309338ea57568220730c5db862aabc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
