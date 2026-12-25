# Rules for better-auth

This page shows the evidence for each of the 7 rules for `better-auth`. The rules were reviewed for release 1.7.31. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 3 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`BETTER-AUTH-001`](#better-auth-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`BETTER-AUTH-002`](#better-auth-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`BETTER-AUTH-003`](#better-auth-003) | Error | Catches known mistakes, decides in real code | 301 | 18 | 0 | 0 | 0 | 16 of 16 |
| [`BETTER-AUTH-004`](#better-auth-004) | Warning | Catches known mistakes, decides in real code | 147 | 172 | 0 | 0 | 0 | 8 of 8 |
| [`BETTER-AUTH-005`](#better-auth-005) | Error | Catches known mistakes, decides in real code | 1 | 57 | 0 | 0 | 0 | 12 of 12 |
| [`BETTER-AUTH-006`](#better-auth-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`BETTER-AUTH-007`](#better-auth-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 16 of 16 |

## BETTER-AUTH-001

The in-core oidcProvider plugin was removed from better-auth/plugins in 1.7 (absent from src/plugins/index.ts); it must be replaced with oauthProvider from @better-auth/oauth-provider. ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L471-L473))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Applies from** release 1.7.0 on.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Corrected:** with v2026.12.24, 1 finding was wrong. Now it is 0.
- **Known mistakes:** 6 of 6 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 1.7.31: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.7.31: 2 of 2, [ijsKoud/tokensmith-web](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) with release 1.7.30: 2 of 2).
- **Not counted:** 2 tries, because the rule starts with release 1.7.0.

## BETTER-AUTH-002

The in-core mcp plugin moved from better-auth to @better-auth/mcp in 1.7 (absent from src/plugins/index.ts). ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L479-L481))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Applies from** release 1.7.0 on.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Corrected:** with v2026.12.24, 4 findings were wrong. Now it is 0.
- **Known mistakes:** 6 of 6 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 1.7.31: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.7.31: 2 of 2, [ijsKoud/tokensmith-web](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) with release 1.7.30: 2 of 2).
- **Not counted:** 2 tries, because the rule starts with release 1.7.0.

## BETTER-AUTH-003

betterAuth(options) needs an options object: with no argument, undefined or null it throws a TypeError as soon as it is called. ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 301 checks passed and 18 stayed open. The rule reached a decision in 133 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 16 of 16 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 1.7.31: 4 of 4, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.7.31: 4 of 4, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.2.7: 4 of 4, [ijsKoud/tokensmith-web](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) with release 1.7.30: 4 of 4).

## BETTER-AUTH-004

The built-in DEFAULT_SECRET literal ('better-auth-secret-12345678901234567890') throws 'You are using the default secret' when NODE_ENV is production. In every other environment the app runs with this public secret, and anyone can forge its cookies. ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 147 checks passed and 172 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 8 of 8 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 1.7.31: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.7.31: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.2.7: 2 of 2, [ijsKoud/tokensmith-web](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) with release 1.7.30: 2 of 2).

## BETTER-AUTH-005

When provided, options.secrets must be a non-empty array; an empty array throws '`secrets` array must contain at least one entry.'. ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 57 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 1.7.31: 3 of 3, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.7.31: 3 of 3, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.2.7: 3 of 3, [ijsKoud/tokensmith-web](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) with release 1.7.30: 3 of 3).

## BETTER-AUTH-006

genericOAuthClient() was removed from better-auth/client/plugins in 1.7 (absent from src/client/plugins/index.ts); use the standard social client APIs instead. ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Applies from** release 1.7.0 on.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Corrected:** with v2026.12.24, 5 findings were wrong. Now it is 0.
- **Known mistakes:** 6 of 6 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 1.7.31: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.7.31: 2 of 2, [ijsKoud/tokensmith-web](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) with release 1.7.30: 2 of 2).
- **Not counted:** 2 tries, because the rule starts with release 1.7.0.

## BETTER-AUTH-007

getIp was renamed to getIP in better-auth 1.7. Both names belong to better-auth/api. ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L675-L679))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 16 of 16 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 1.7.31: 4 of 4, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.7.31: 4 of 4, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.2.7: 4 of 4, [ijsKoud/tokensmith-web](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) with release 1.7.30: 4 of 4).

[All rules](../rules.md)
