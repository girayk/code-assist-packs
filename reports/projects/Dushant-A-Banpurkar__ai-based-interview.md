# Dushant-A-Banpurkar/ai-based-interview

The scan reported no problems. 78 of the 537 checks stayed open.

| | |
|---|---|
| Project | [Dushant-A-Banpurkar/ai-based-interview](https://github.com/Dushant-A-Banpurkar/ai-based-interview) |
| Commit | [`f70caa9`](https://github.com/Dushant-A-Banpurkar/ai-based-interview/tree/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 537 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 228 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 231 | The rule does not concern this place or the installed version |
| **Total** | **537** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Dushant-A-Banpurkar__ai-based-interview.csv](Dushant-A-Banpurkar__ai-based-interview.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 68 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **78** | |

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [backend/src/queues/interview.queue.ts:34](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/interview.queue.ts#L34) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `EXPRESS-005` | [backend/src/main.ts:82](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/main.ts#L82) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-007` | [backend/src/main.ts:74](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/main.ts#L74) | Unresolved argument of express#default |
| 4 | `EXPRESS-022` | [backend/src/routes/interview.routes.ts:7](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/routes/interview.routes.ts#L7) | Unresolved argument of express#Router |
| 5 | `IOREDIS-009` | [backend/src/queues/interview.queue.ts:6](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/interview.queue.ts#L6) | Cannot verify ioredis#default protocol |
| 6 | `IOREDIS-009` | [backend/src/queues/meyda.queue.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/meyda.queue.ts#L17) | Cannot verify ioredis#default protocol |
| 7 | `IOREDIS-009` | [backend/src/socket/interview.handler.ts:29](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L29) | Cannot verify ioredis#default protocol |
| 8 | `IOREDIS-009` | [backend/src/workers/interview.worker.ts:11](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L11) | Cannot verify ioredis#default protocol |
| 9 | `IOREDIS-009` | [backend/src/workers/interview.worker.ts:14](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L14) | Cannot verify ioredis#default protocol |
| 10 | `IOREDIS-009` | [backend/src/workers/openai.interview.woker.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L17) | Cannot verify ioredis#default protocol |
| 11 | `IOREDIS-009` | [backend/src/workers/openai.interview.woker.ts:20](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L20) | Cannot verify ioredis#default protocol |
| 12 | `IOREDIS-010` | [backend/src/queues/interview.queue.ts:6](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/interview.queue.ts#L6) | Cannot verify ioredis#default sentinels |
| 13 | `IOREDIS-010` | [backend/src/queues/meyda.queue.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/meyda.queue.ts#L17) | Cannot verify ioredis#default sentinels |
| 14 | `IOREDIS-010` | [backend/src/socket/interview.handler.ts:29](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L29) | Cannot verify ioredis#default sentinels |
| 15 | `IOREDIS-010` | [backend/src/workers/interview.worker.ts:11](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L11) | Cannot verify ioredis#default sentinels |
| 16 | `IOREDIS-010` | [backend/src/workers/interview.worker.ts:14](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L14) | Cannot verify ioredis#default sentinels |
| 17 | `IOREDIS-010` | [backend/src/workers/openai.interview.woker.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L17) | Cannot verify ioredis#default sentinels |
| 18 | `IOREDIS-010` | [backend/src/workers/openai.interview.woker.ts:20](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L20) | Cannot verify ioredis#default sentinels |
| 19 | `IOREDIS-011` | [backend/src/queues/meyda.queue.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/meyda.queue.ts#L17) | Cannot verify ioredis#default name |
| 20 | `IOREDIS-011` | [backend/src/socket/interview.handler.ts:29](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L29) | Cannot verify ioredis#default name |
| 21 | `IOREDIS-016` | [backend/src/queues/interview.queue.ts:6](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/interview.queue.ts#L6) | Cannot verify ioredis#default retryStrategy |
| 22 | `IOREDIS-016` | [backend/src/queues/meyda.queue.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/meyda.queue.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 23 | `IOREDIS-016` | [backend/src/socket/interview.handler.ts:29](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L29) | Cannot verify ioredis#default retryStrategy |
| 24 | `IOREDIS-016` | [backend/src/workers/interview.worker.ts:11](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L11) | Cannot verify ioredis#default retryStrategy |
| 25 | `IOREDIS-016` | [backend/src/workers/interview.worker.ts:14](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L14) | Cannot verify ioredis#default retryStrategy |
| 26 | `IOREDIS-016` | [backend/src/workers/openai.interview.woker.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 27 | `IOREDIS-016` | [backend/src/workers/openai.interview.woker.ts:20](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L20) | Cannot verify ioredis#default retryStrategy |
| 28 | `IOREDIS-017` | [backend/src/queues/interview.queue.ts:6](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/interview.queue.ts#L6) | Cannot verify ioredis#default maxRetriesPerRequest |
| 29 | `IOREDIS-017` | [backend/src/queues/meyda.queue.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/meyda.queue.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 30 | `IOREDIS-017` | [backend/src/socket/interview.handler.ts:29](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L29) | Cannot verify ioredis#default maxRetriesPerRequest |
| 31 | `IOREDIS-017` | [backend/src/workers/interview.worker.ts:11](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L11) | Cannot verify ioredis#default maxRetriesPerRequest |
| 32 | `IOREDIS-017` | [backend/src/workers/interview.worker.ts:14](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L14) | Cannot verify ioredis#default maxRetriesPerRequest |
| 33 | `IOREDIS-017` | [backend/src/workers/openai.interview.woker.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 34 | `IOREDIS-017` | [backend/src/workers/openai.interview.woker.ts:20](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L20) | Cannot verify ioredis#default maxRetriesPerRequest |
| 35 | `IOREDIS-019` | [backend/src/queues/interview.queue.ts:6](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/interview.queue.ts#L6) | Cannot verify ioredis#default himportFieldsets |
| 36 | `IOREDIS-019` | [backend/src/queues/meyda.queue.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/queues/meyda.queue.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 37 | `IOREDIS-019` | [backend/src/socket/interview.handler.ts:29](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L29) | Cannot verify ioredis#default himportFieldsets |
| 38 | `IOREDIS-019` | [backend/src/workers/interview.worker.ts:11](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L11) | Cannot verify ioredis#default himportFieldsets |
| 39 | `IOREDIS-019` | [backend/src/workers/interview.worker.ts:14](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L14) | Cannot verify ioredis#default himportFieldsets |
| 40 | `IOREDIS-019` | [backend/src/workers/openai.interview.woker.ts:17](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 41 | `IOREDIS-019` | [backend/src/workers/openai.interview.woker.ts:20](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L20) | Cannot verify ioredis#default himportFieldsets |
| 42 | `MULTER-004` | [backend/src/middlewares/uploadMemory.ts:4](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/middlewares/uploadMemory.ts#L4) | Cannot verify multer#default limits.fileSize |
| 43 | `NEXT-FETCH-001` | [frontend/src/app/layout.tsx:1](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/frontend/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-RSC-001` | [frontend/src/app/layout.tsx:1](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/frontend/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 45 | `OPENAI-002` | [backend/src/workers/interview.worker.ts:18](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L18) | A condition decides whether openai#default runs |
| 46 | `OPENAI-002` | [backend/src/workers/interview.worker.ts:22](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L22) | A condition decides whether openai#default runs |
| 47 | `OPENAI-002` | [backend/src/workers/openai.interview.woker.ts:24](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L24) | A condition decides whether openai#default runs |
| 48 | `OPENAI-002` | [backend/src/workers/openai.interview.woker.ts:28](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L28) | A condition decides whether openai#default runs |
| 49 | `OPENAI-003` | [backend/src/workers/interview.worker.ts:18](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L18) | A condition decides whether openai#default runs |
| 50 | `OPENAI-003` | [backend/src/workers/interview.worker.ts:22](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/interview.worker.ts#L22) | A condition decides whether openai#default runs |
| 51 | `OPENAI-003` | [backend/src/workers/openai.interview.woker.ts:24](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L24) | A condition decides whether openai#default runs |
| 52 | `OPENAI-003` | [backend/src/workers/openai.interview.woker.ts:28](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/workers/openai.interview.woker.ts#L28) | A condition decides whether openai#default runs |
| 53 | `RTK-009` | [frontend/src/store/slices/interviewSlice.ts:85](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/frontend/src/store/slices/interviewSlice.ts#L85) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 54 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:145](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L145) | Unresolved argument of socket.io#Server |
| 55 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:202](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L202) | Unresolved argument of socket.io#Server |
| 56 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:218](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L218) | Unresolved argument of socket.io#Server |
| 57 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:224](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L224) | Unresolved argument of socket.io#Server |
| 58 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:229](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L229) | Unresolved argument of socket.io#Server |
| 59 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:251](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L251) | Unresolved argument of socket.io#Server |
| 60 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:255](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L255) | Unresolved argument of socket.io#Server |
| 61 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:290](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L290) | Unresolved argument of socket.io#Server |
| 62 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:377](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L377) | Unresolved argument of socket.io#Server |
| 63 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:394](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L394) | Unresolved argument of socket.io#Server |
| 64 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:557](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L557) | Unresolved argument of socket.io#Server |
| 65 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:585](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L585) | Unresolved argument of socket.io#Server |
| 66 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:594](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L594) | Unresolved argument of socket.io#Server |
| 67 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:678](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L678) | Unresolved argument of socket.io#Server |
| 68 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:679](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L679) | Unresolved argument of socket.io#Server |
| 69 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:694](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L694) | Unresolved argument of socket.io#Server |
| 70 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:717](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L717) | Unresolved argument of socket.io#Server |
| 71 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:723](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L723) | Unresolved argument of socket.io#Server |
| 72 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:832](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L832) | Unresolved argument of socket.io#Server |
| 73 | `SOCKETIO-001` | [backend/src/socket/interview.handler.ts:847](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/socket/interview.handler.ts#L847) | Unresolved argument of socket.io#Server |
| 74 | `SOCKETIO-004` | [backend/src/main.ts:64](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/backend/src/main.ts#L64) | Unresolved argument of socket.io#Server |
| 75 | `TQ-QUERY-002` | [frontend/src/app/providers.tsx:23](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/frontend/src/app/providers.tsx#L23) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 76 | `TQ-QUERY-012` | [frontend/src/hooks/useInterviewHistory.ts:34](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/frontend/src/hooks/useInterviewHistory.ts#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [frontend/src/hooks/useInterviewReport.ts:25](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/frontend/src/hooks/useInterviewReport.ts#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-012` | [frontend/src/hooks/useInterviewStatus.ts:32](https://github.com/Dushant-A-Banpurkar/ai-based-interview/blob/f70caa95eb10eefd54d82c7c9552d0eb2baaeed3/frontend/src/hooks/useInterviewStatus.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 38 | 2 | 211 |
| `zod` | 4.4.3 | 0 | 62 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 11 | 37 | 5 |
| `@tanstack/react-query` | 5.103.1 | 0 | 39 | 4 | 0 |
| `react` | 19.2.8 | 0 | 23 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 21 | 0 |
| `openai` | 7.8.0 | 0 | 8 | 8 | 4 |
| `express` | 5.2.1 | 0 | 9 | 3 | 1 |
| `axios` | 1.19.0, 1.20.0 | 0 | 9 | 0 | 3 |
| `bullmq` | 6.2.0 | 0 | 6 | 0 | 4 |
| `@reduxjs/toolkit` | 2.12.0 | 0 | 8 | 1 | 0 |
| `multer` | 2.3.0 | 0 | 7 | 1 | 0 |
| `@aws-sdk/client-s3` | 3.1111.0 | 0 | 3 | 1 | 1 |
| `mongoose` | 9.9.2 | 0 | 3 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **228** | **78** | **231** |

<details>
<summary>Results by rule (100 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 0 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 3 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 1 | 0 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 1 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 1 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 6 | 1 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 7 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 7 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 5 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 11 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 7 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 7 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 7 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 88 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 6 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 88 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 12 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 1 | 6 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 1 | 1 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 7 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 4 | 4 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 4 | 4 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 4 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 1 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 1 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 1 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 20 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 38 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@deepgram/sdk`, `@google/genai`, `@monaco-editor/react`, `@tailwindcss/postcss`, `@types/express`, `@types/js-cookie`, `@types/meyda`, `@types/multer`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `class-variance-authority`, `cn`, `dockerode`, `dotenv`, `eslint`, `eslint-config-next`, `http`, `js-cookie`, `lucide-react`, `meyda`, `nodemon`, `pdfjs-dist`, `react-redux`, `shadcn`, `socket.io-client`, `sonner`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Dushant-A-Banpurkar/ai-based-interview.git
cd ai-based-interview
git checkout f70caa95eb10eefd54d82c7c9552d0eb2baaeed3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
