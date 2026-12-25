# lossofgenerality/ccn-tv

The scan reported 100 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [lossofgenerality/ccn-tv](https://github.com/lossofgenerality/ccn-tv), "PeerTube, an ActivityPub-federated video streaming platform using P2P directly in your web browser." |
| Commit | [`ef8d831`](https://github.com/lossofgenerality/ccn-tv/tree/ef8d831262fc3c227a2922d2a723c0959192cd2d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,808 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 183 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 100 | Code Assist found that the code breaks the rule |
| Passed | 67 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **183** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lossofgenerality__ccn-tv.csv](lossofgenerality__ccn-tv.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 100 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 99, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The first 50 of 100 places</summary>

- [client/src/app/+about/about-instance/about-instance.resolver.ts:7](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Babout/about-instance/about-instance.resolver.ts#L7)
- [client/src/app/+accounts/account-video-channels/account-video-channels.component.ts:7](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Baccounts/account-video-channels/account-video-channels.component.ts#L7)
- [client/src/app/+accounts/accounts.component.ts:27](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Baccounts/accounts.component.ts#L27)
- [client/src/app/+admin/config/pages/admin-config-general.component.ts:31](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/config/pages/admin-config-general.component.ts#L31)
- [client/src/app/+admin/moderation/registration-list/admin-registration.service.ts:8](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/moderation/registration-list/admin-registration.service.ts#L8)
- [client/src/app/+admin/moderation/registration-list/process-registration-modal.component.ts:13](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/moderation/registration-list/process-registration-modal.component.ts#L13)
- [client/src/app/+admin/moderation/video-block-list/video-block-list.component.ts:17](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/moderation/video-block-list/video-block-list.component.ts#L17)
- [client/src/app/+admin/overview/videos/video-admin.service.ts:9](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/overview/videos/video-admin.service.ts#L9)
- [client/src/app/+admin/plugins/plugin-search/plugin-search.component.ts:9](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/plugins/plugin-search/plugin-search.component.ts#L9)
- [client/src/app/+admin/plugins/plugin-show-installed/plugin-show-installed.component.ts:10](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/plugins/plugin-show-installed/plugin-show-installed.component.ts#L10)
- [client/src/app/+admin/system/debug/debug.service.ts:2](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/system/debug/debug.service.ts#L2)
- [client/src/app/+admin/system/jobs/job.service.ts:7](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/system/jobs/job.service.ts#L7)
- [client/src/app/+admin/system/logs/logs.service.ts:5](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Badmin/system/logs/logs.service.ts#L5)
- [client/src/app/+my-account/my-account-import-export/user-import-export.service.ts:7](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bmy-account/my-account-import-export/user-import-export.service.ts#L7)
- [client/src/app/+my-account/my-account-settings/my-account-change-email/my-account-change-email.component.ts:12](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bmy-account/my-account-settings/my-account-change-email/my-account-change-email.component.ts#L12)
- [client/src/app/+my-account/my-account-settings/my-account-change-password/my-account-change-password.component.ts:13](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bmy-account/my-account-settings/my-account-change-password/my-account-change-password.component.ts#L13)
- [client/src/app/+my-library/+my-video-channels/video-channel-create.component.ts:7](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bmy-library/%2Bmy-video-channels/video-channel-create.component.ts#L7)
- [client/src/app/+my-library/my-history/my-history.component.ts:20](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bmy-library/my-history/my-history.component.ts#L20)
- [client/src/app/+my-library/my-video-playlists/my-video-playlist-update.component.ts:21](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bmy-library/my-video-playlists/my-video-playlist-update.component.ts#L21)
- [client/src/app/+my-library/my-videos/my-videos.component.ts:20](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bmy-library/my-videos/my-videos.component.ts#L20)
- [client/src/app/+search/shared/abstract-lazy-load.resolver.ts:2](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bsearch/shared/abstract-lazy-load.resolver.ts#L2)
- [client/src/app/+signup/+register/steps/register-step-channel.component.ts:9](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bsignup/%2Bregister/steps/register-step-channel.component.ts#L9)
- [client/src/app/+signup/+register/steps/register-step-user.component.ts:16](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bsignup/%2Bregister/steps/register-step-user.component.ts#L16)
- [client/src/app/+signup/shared/signup.service.ts:1](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bsignup/shared/signup.service.ts#L1)
- [client/src/app/+video-channels/video-channels.component.ts:17](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideo-channels/video-channels.component.ts#L17)
- [client/src/app/+video-list/overview/overview.service.ts:9](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideo-list/overview/overview.service.ts#L9)
- [client/src/app/+video-list/video-user-subscriptions.component.ts:10](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideo-list/video-user-subscriptions.component.ts#L10)
- [client/src/app/+video-watch/shared/recommendations/video-recommendation.service.ts:10](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideo-watch/shared/recommendations/video-recommendation.service.ts#L10)
- [client/src/app/+videos-publish-manage/+video-manage/video-manage.resolver.ts:28](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideos-publish-manage/%2Bvideo-manage/video-manage.resolver.ts#L28)
- [client/src/app/+videos-publish-manage/+video-publish/import/video-import-url.component.ts:19](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideos-publish-manage/%2Bvideo-publish/import/video-import-url.component.ts#L19)
- [client/src/app/+videos-publish-manage/+video-publish/video-publish.resolver.ts:6](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideos-publish-manage/%2Bvideo-publish/video-publish.resolver.ts#L6)
- [client/src/app/+videos-publish-manage/shared-manage/main-info/video-main-info.component.ts:51](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/%2Bvideos-publish-manage/shared-manage/main-info/video-main-info.component.ts#L51)
- [client/src/app/app.component.ts:34](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/app.component.ts#L34)
- [client/src/app/core/auth/auth.service.ts:9](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/auth/auth.service.ts#L9)
- [client/src/app/core/menu/menu.service.ts:4](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/menu/menu.service.ts#L4)
- [client/src/app/core/plugins/hooks.service.ts:2](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/plugins/hooks.service.ts#L2)
- [client/src/app/core/plugins/plugin.service.ts:31](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/plugins/plugin.service.ts#L31)
- [client/src/app/core/routing/peertube-router.service.ts:3](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/routing/peertube-router.service.ts#L3)
- [client/src/app/core/routing/preload-selected-modules-list.ts:2](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/routing/preload-selected-modules-list.ts#L2)
- [client/src/app/core/scoped-tokens/scoped-tokens.service.ts:1](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/scoped-tokens/scoped-tokens.service.ts#L1)
- [client/src/app/core/server/server.service.ts:19](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/server/server.service.ts#L19)
- [client/src/app/core/users/user.service.ts:14](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/users/user.service.ts#L14)
- [client/src/app/core/wrappers/storage.service.ts:2](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/core/wrappers/storage.service.ts#L2)
- [client/src/app/header/notification-dropdown.component.ts:12](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/header/notification-dropdown.component.ts#L12)
- [client/src/app/header/search-typeahead.component.ts:10](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/header/search-typeahead.component.ts#L10)
- [client/src/app/helpers/rxjs.ts:3](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/helpers/rxjs.ts#L3)
- [client/src/app/menu/menu.component.ts:11](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/menu/menu.component.ts#L11)
- [client/src/app/menu/quick-settings-modal.component.ts:10](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/menu/quick-settings-modal.component.ts#L10)
- [client/src/app/shared/shared-admin/admin-config.service.ts:10](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/shared/shared-admin/admin-config.service.ts#L10)
- [client/src/app/shared/shared-admin/plugin-api.service.ts:1](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/shared/shared-admin/plugin-api.service.ts#L1)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PINO-003` | [apps/peertube-runner/src/shared/logger.ts:4](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/apps/peertube-runner/src/shared/logger.ts#L4) | Cannot verify pino#pino transport |
| 2 | `RXJS-006` | [client/src/app/shared/shared-custom-markup/dynamic-element.service.ts:37](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/shared/shared-custom-markup/dynamic-element.service.ts#L37) | A condition decides whether rxjs#firstValueFrom runs |
| 3 | `RXJS-008` | [client/src/app/shared/shared-main/http/auth-interceptor.service.ts:46](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/shared/shared-main/http/auth-interceptor.service.ts#L46) | A condition decides whether rxjs#throwError runs |
| 4 | `RXJS-008` | [client/src/app/shared/shared-main/video-caption/video-caption.service.ts:123](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/shared/shared-main/video-caption/video-caption.service.ts#L123) | A condition decides whether rxjs#throwError runs |
| 5 | `RXJS-008` | [client/src/app/shared/shared-main/video/video.service.ts:430](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/client/src/app/shared/shared-main/video/video.service.ts#L430) | A condition decides whether rxjs#throwError runs |
| 6 | `SUPERTEST-001` | [packages/server-commands/src/requests/requests.ts:133](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/packages/server-commands/src/requests/requests.ts#L133) | A condition decides whether supertest#default runs |
| 7 | `SUPERTEST-001` | [packages/server-commands/src/requests/requests.ts:134](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/packages/server-commands/src/requests/requests.ts#L134) | A condition decides whether supertest#default runs |
| 8 | `SUPERTEST-007` | [packages/server-commands/src/requests/requests.ts:133](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/packages/server-commands/src/requests/requests.ts#L133) | A condition decides whether supertest#default runs |
| 9 | `SUPERTEST-007` | [packages/server-commands/src/requests/requests.ts:134](https://github.com/lossofgenerality/ccn-tv/blob/ef8d831262fc3c227a2922d2a723c0959192cd2d/packages/server-commands/src/requests/requests.ts#L134) | A condition decides whether supertest#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 100 | 22 | 4 | 0 |
| `supertest` | 7.2.2 | 0 | 32 | 4 | 0 |
| `pino` | 10.3.1 | 0 | 3 | 1 | 3 |
| `@aws-sdk/client-s3` | 3.1131.0 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.3.6 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 1 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 1 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 1 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 1 | 0 | 0 |
| `multer` | 2.4.0 | 0 | 1 | 0 | 0 |
| `nodemailer` | 9.1.1 | 0 | 0 | 0 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **100** | **67** | **9** | **7** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 10 | 1 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 11 | 3 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 100 | 0 | 0 | 0 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 6 | 2 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 18 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 6 | 2 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `helmet` 8.3.0 (rules cover 9.x), `i18next` 26.4.2 (rules cover 27.x), `nodemailer` 9.1.1 (rules cover 10.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 11 bundled or binary files were left out.
- **No rule pack.** 233 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/localize`, `@angular/platform-browser`, `@angular/router`, `@angular/service-worker`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@commander-js/extra-typings`, `@img/sharp-wasm32`, `@logtape/adaptor-winston`, `@misskey-dev/node-http-message-signatures`, `@ng-bootstrap/ng-bootstrap`, `@ngx-loading-bar/core`, `@ngx-loading-bar/http-client`, `@ngx-loading-bar/router`, `@node-oauth/oauth2-server`, `@opentelemetry/api`, `@opentelemetry/exporter-jaeger`, `@opentelemetry/exporter-prometheus`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-dns`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-fs`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-ioredis`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@peertube/bittorrent-tracker-server`, `@peertube/feed`, `@peertube/maildev`, `@peertube/xliffmerge`, `@plussub/srt-vtt-parser`, `@popperjs/core`, `@primeuix/themes`, `@smithy/node-http-handler`, `@stylistic/eslint-plugin`, `@types/archiver`, `@types/bcrypt`, `@types/bencode`, `@types/bluebird`, `@types/body-parser`, `@types/bytes`, `@types/chai`, `@types/chai-json-schema`, `@types/chai-xml`, `@types/content-disposition`, `@types/core-js`, `@types/create-torrent`, `@types/debug`, `@types/express`, `@types/express-serve-static-core`, `@types/fluent-ffmpeg`, `@types/follow-redirects`, `@types/fs-extra`, `@types/jschannel`, `@types/jsonld`, `@types/jsonwebtoken`, `@types/linkify-it`, `@types/linkifyjs`, `@types/lodash-es`, `@types/magnet-uri`, `@types/maildev`, `@types/memoizee`, `@types/mocha`, `@types/morgan`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/parse-torrent`, `@types/prompts`, `@types/pug`, `@types/qrcode`, `@types/sha.js`, `@types/superagent`, `@types/supertest`, `@types/validator`, `@types/webtorrent`, `@types/ws`, `@types/yauzl`, `@typescript/typescript6`, `@uploadx/core`, `@vitejs/devtools`, `@wdio/browserstack-service`, `@wdio/cli`, `@wdio/globals`, `@wdio/local-runner`, `@wdio/mocha-framework`, `@wdio/shared-store-service`, `@wdio/spec-reporter`, `a-native-example`, `ajv`, `angular-eslint`, `angularx-qrcode`, `application-config`, `archiver`, `async-mutex`, `autocannon`, `bcrypt`, `bencode`, `bluebird`, `bootstrap`, `buffer`, `bytes`, `chai`, `chai-json-schema`, `chai-xml`, `chart.js`, `chartjs-plugin-zoom`, `cli-table3`, `color-bits`, `commander`, `concurrently`, `config`, `content-disposition`, `core-js`, `create-torrent`, `debug`, `deep-object-diff`, `depcheck`, `dompurify`, `email-templates`, `env-paths`, `eslint`, `eslint-config-love`, `eslint-plugin-eslint-comments`, `execa`, `expect-webdriverio`, `express-rate-limit`, `express-validator`, `fast-xml-parser`, `fast-xml-validator`, `flat`, `fluent-ffmpeg`, `follow-redirects`, `fs-extra`, `got`, `got-ssrf`, `handlebars`, `hls.js`, `http-problem-details`, `i18next-cli`, `i18next-icu`, `intl-messageformat`, `ip-anonymize`, `ipaddr.js`, `iso-639-3`, `js-yaml`, `jschannel`, `jsonld`, `jszip`, `linkify-html`, `linkify-it`, `linkifyjs`, `lodash-es`, `lru-cache`, `magnet-uri`, `maildev`, `markdown-it`, `markdown-it-emoji`, `maxmind`, `memoizee`, `mocha`, `morgan`, `net-ipc`, `netrc-parser`, `ngx-uploadx`, `node-html-parser`, `node-media-server`, `opentelemetry-instrumentation-sequelize`, `otpauth`, `oxlint`, `oxlint-tsgolint`, `p-queue`, `p2p-media-loader-core`, `p2p-media-loader-hlsjs`, `parse-torrent`, `password-generator`, `pino-pretty`, `piscina`, `pixelmatch`, `primeng`, `prompts`, `proxy`, `proxy-addr`, `pug`, `reflect-metadata`, `rollup`, `rollup-plugin-dts`, `sanitize-html`, `sass-embedded`, `sequelize-typescript`, `sha.js`, `sharp`, `short-uuid`, `sitemap`, `smol-toml`, `socket.io-client`, `sql-formatter`, `srt-to-vtt`, `stylelint`, `stylelint-config-sass-guidelines`, `stylelint-order`, `swagger-cli`, `tinykeys`, `ts-node`, `tsc-alias`, `tsc-watch`, `tsdown`, `tslib`, `tsx`, `type-fest`, `typescript`, `ua-parser-js`, `uuid`, `validator`, `video.js`, `vite-plugin-checker`, `vite-plugin-node-polyfills`, `winston`, `ws`, `yauzl`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lossofgenerality/ccn-tv.git
cd ccn-tv
git checkout ef8d831262fc3c227a2922d2a723c0959192cd2d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
