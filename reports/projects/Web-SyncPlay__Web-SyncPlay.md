# Web-SyncPlay/Web-SyncPlay

The scan reported no problems. 117 of the 3,382 checks stayed open.

| | |
|---|---|
| Project | [Web-SyncPlay/Web-SyncPlay](https://github.com/Web-SyncPlay/Web-SyncPlay) |
| Commit | [`2cccd39`](https://github.com/Web-SyncPlay/Web-SyncPlay/tree/2cccd395acd689211a4c03f9846c98416c6b752b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 548 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,382 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 781 | The code follows the rule |
| Open | 117 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,484 | The rule does not concern this place or the installed version |
| **Total** | **3,382** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Web-SyncPlay__Web-SyncPlay.csv.gz](Web-SyncPlay__Web-SyncPlay.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 80 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 13 | Another function builds it. |
| The call cannot be followed | 13 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **117** | |

<details>
<summary>All 117 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-provider.ts:147](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-provider.ts#L147) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-provider.ts:208](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-provider.ts#L208) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:9](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L9) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:11](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L11) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:12](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L12) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:82](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L82) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:91](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L91) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:112](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L112) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:120](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L120) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:128](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L128) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:138](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L138) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:157](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L157) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:243](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L243) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-session.ts:263](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L263) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-viewer.ts:121](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L121) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-viewer.ts:245](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L245) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-viewer.ts:257](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L257) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu-viewer.ts:279](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L279) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:16](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L16) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:17](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L17) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:21](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L21) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:22](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L22) | Conditional module reachability |
| 23 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:26](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L26) | Conditional module reachability |
| 24 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:27](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L27) | Conditional module reachability |
| 25 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:28](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L28) | Conditional module reachability |
| 26 | `NEXT-ACTION-001` | [src/client/local-media/local-media-sfu.ts:29](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L29) | Conditional module reachability |
| 27 | `NEXT-ACTION-001` | [src/client/local-media/local-media-webrtc.ts:72](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L72) | Conditional module reachability |
| 28 | `NEXT-ACTION-001` | [src/client/local-media/local-media-webrtc.ts:204](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L204) | Conditional module reachability |
| 29 | `NEXT-ACTION-001` | [src/client/local-media/local-media-webrtc.ts:272](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L272) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [src/client/local-media/local-media-webrtc.ts:285](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L285) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [src/client/local-media/local-media-webrtc.ts:293](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L293) | Conditional module reachability |
| 32 | `NEXT-ACTION-001` | [src/client/local-media/local-media-webrtc.ts:337](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L337) | Conditional module reachability |
| 33 | `NEXT-ACTION-001` | [src/server/media/local-media-reannounce.ts:28](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/server/media/local-media-reannounce.ts#L28) | Conditional module reachability |
| 34 | `NEXT-ACTION-001` | [src/server/media/local-media-reannounce.ts:51](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/server/media/local-media-reannounce.ts#L51) | Conditional module reachability |
| 35 | `NEXT-ACTION-001` | [src/shared/local-media/local-media-binary.ts:12](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L12) | Conditional module reachability |
| 36 | `NEXT-ACTION-001` | [src/shared/local-media/local-media-binary.ts:13](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L13) | Conditional module reachability |
| 37 | `NEXT-ACTION-001` | [src/shared/local-media/local-media-binary.ts:25](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L25) | Conditional module reachability |
| 38 | `NEXT-ACTION-001` | [src/shared/local-media/local-media-binary.ts:52](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L52) | Conditional module reachability |
| 39 | `NEXT-ACTION-001` | [src/shared/local-media/local-media-binary.ts:88](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L88) | Conditional module reachability |
| 40 | `NEXT-ACTION-001` | [src/shared/webrtc-ice-servers.ts:6](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/webrtc-ice-servers.ts#L6) | Conditional module reachability |
| 41 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-provider.ts:147](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-provider.ts#L147) | Conditional module reachability |
| 42 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-provider.ts:208](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-provider.ts#L208) | Conditional module reachability |
| 43 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:9](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L9) | Conditional module reachability |
| 44 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:11](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L11) | Conditional module reachability |
| 45 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:12](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L12) | Conditional module reachability |
| 46 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:82](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L82) | Conditional module reachability |
| 47 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:91](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L91) | Conditional module reachability |
| 48 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:112](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L112) | Conditional module reachability |
| 49 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:120](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L120) | Conditional module reachability |
| 50 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:128](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L128) | Conditional module reachability |
| 51 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:138](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L138) | Conditional module reachability |
| 52 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:157](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L157) | Conditional module reachability |
| 53 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:243](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L243) | Conditional module reachability |
| 54 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-session.ts:263](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-session.ts#L263) | Conditional module reachability |
| 55 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-viewer.ts:121](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L121) | Conditional module reachability |
| 56 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-viewer.ts:245](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L245) | Conditional module reachability |
| 57 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-viewer.ts:257](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L257) | Conditional module reachability |
| 58 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu-viewer.ts:279](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu-viewer.ts#L279) | Conditional module reachability |
| 59 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:16](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L16) | Conditional module reachability |
| 60 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:17](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L17) | Conditional module reachability |
| 61 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:21](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L21) | Conditional module reachability |
| 62 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:22](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L22) | Conditional module reachability |
| 63 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:26](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L26) | Conditional module reachability |
| 64 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:27](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L27) | Conditional module reachability |
| 65 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:28](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L28) | Conditional module reachability |
| 66 | `NEXT-CACHE-001` | [src/client/local-media/local-media-sfu.ts:29](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-sfu.ts#L29) | Conditional module reachability |
| 67 | `NEXT-CACHE-001` | [src/client/local-media/local-media-webrtc.ts:72](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L72) | Conditional module reachability |
| 68 | `NEXT-CACHE-001` | [src/client/local-media/local-media-webrtc.ts:204](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L204) | Conditional module reachability |
| 69 | `NEXT-CACHE-001` | [src/client/local-media/local-media-webrtc.ts:272](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L272) | Conditional module reachability |
| 70 | `NEXT-CACHE-001` | [src/client/local-media/local-media-webrtc.ts:285](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L285) | Conditional module reachability |
| 71 | `NEXT-CACHE-001` | [src/client/local-media/local-media-webrtc.ts:293](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L293) | Conditional module reachability |
| 72 | `NEXT-CACHE-001` | [src/client/local-media/local-media-webrtc.ts:337](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/client/local-media/local-media-webrtc.ts#L337) | Conditional module reachability |
| 73 | `NEXT-CACHE-001` | [src/server/media/local-media-reannounce.ts:28](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/server/media/local-media-reannounce.ts#L28) | Conditional module reachability |
| 74 | `NEXT-CACHE-001` | [src/server/media/local-media-reannounce.ts:51](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/server/media/local-media-reannounce.ts#L51) | Conditional module reachability |
| 75 | `NEXT-CACHE-001` | [src/shared/local-media/local-media-binary.ts:12](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L12) | Conditional module reachability |
| 76 | `NEXT-CACHE-001` | [src/shared/local-media/local-media-binary.ts:13](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L13) | Conditional module reachability |
| 77 | `NEXT-CACHE-001` | [src/shared/local-media/local-media-binary.ts:25](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L25) | Conditional module reachability |
| 78 | `NEXT-CACHE-001` | [src/shared/local-media/local-media-binary.ts:52](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L52) | Conditional module reachability |
| 79 | `NEXT-CACHE-001` | [src/shared/local-media/local-media-binary.ts:88](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/local-media/local-media-binary.ts#L88) | Conditional module reachability |
| 80 | `NEXT-CACHE-001` | [src/shared/webrtc-ice-servers.ts:6](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/shared/webrtc-ice-servers.ts#L6) | Conditional module reachability |
| 81 | `NEXT-FETCH-001` | [src/app/room/\[roomId\]/control/page.tsx:1](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/room/%5BroomId%5D/control/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-FETCH-001` | [src/app/room/\[roomId\]/player/page.tsx:1](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/room/%5BroomId%5D/player/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-HANDLER-001` | [src/app/api/control/token/route.ts:20](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/control/token/route.ts#L20) | Unresolved result flow for POST |
| 84 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:27](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/health/route.ts#L27) | Unresolved result flow for GET |
| 85 | `NEXT-HANDLER-001` | [src/app/api/media/check/route.ts:4](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/check/route.ts#L4) | Unresolved result for POST |
| 86 | `NEXT-HANDLER-001` | [src/app/api/media/local/\[id\]/hls/\[variantId\]/route.ts:7](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/hls/%5BvariantId%5D/route.ts#L7) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [src/app/api/media/local/\[id\]/hls/route.ts:7](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/hls/route.ts#L7) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [src/app/api/media/local/\[id\]/route.ts:3](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/route.ts#L3) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [src/app/api/media/local/\[id\]/route.ts:11](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/route.ts#L11) | Unresolved result flow for HEAD |
| 90 | `NEXT-HANDLER-001` | [src/app/api/media/local/internal/\[id\]/route.ts:3](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/internal/%5Bid%5D/route.ts#L3) | Unresolved result flow for GET |
| 91 | `NEXT-HANDLER-001` | [src/app/api/media/local/internal/\[id\]/route.ts:11](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/internal/%5Bid%5D/route.ts#L11) | Unresolved result flow for HEAD |
| 92 | `NEXT-HANDLER-001` | [src/app/api/media/local/route.ts:9](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/route.ts#L9) | Unresolved result for POST |
| 93 | `NEXT-HANDLER-001` | [src/app/api/media/proxy/\[token\]/route.ts:6](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/proxy/%5Btoken%5D/route.ts#L6) | Unresolved result flow for GET |
| 94 | `NEXT-HANDLER-001` | [src/app/api/media/proxy/\[token\]/route.ts:14](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/proxy/%5Btoken%5D/route.ts#L14) | Unresolved result flow for HEAD |
| 95 | `NEXT-HANDLER-001` | [src/app/api/ready/route.ts:20](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/ready/route.ts#L20) | Unresolved result flow for GET |
| 96 | `NEXT-ISR-001` | [src/app/api/control/token/route.ts:20](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/control/token/route.ts#L20) | Unresolved invocation target |
| 97 | `NEXT-ISR-001` | [src/app/api/health/route.ts:27](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/health/route.ts#L27) | Unsupported invocation path |
| 98 | `NEXT-ISR-001` | [src/app/api/media/check/route.ts:3](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/check/route.ts#L3) | Unsupported invocation path |
| 99 | `NEXT-ISR-001` | [src/app/api/media/local/\[id\]/hls/\[variantId\]/route.ts:7](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/hls/%5BvariantId%5D/route.ts#L7) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [src/app/api/media/local/\[id\]/hls/route.ts:7](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/hls/route.ts#L7) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [src/app/api/media/local/\[id\]/route.ts:3](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/route.ts#L3) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [src/app/api/media/local/\[id\]/route.ts:11](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/%5Bid%5D/route.ts#L11) | Unresolved invocation target |
| 103 | `NEXT-ISR-001` | [src/app/api/media/local/internal/\[id\]/route.ts:3](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/internal/%5Bid%5D/route.ts#L3) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [src/app/api/media/local/internal/\[id\]/route.ts:11](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/internal/%5Bid%5D/route.ts#L11) | Unresolved invocation target |
| 105 | `NEXT-ISR-001` | [src/app/api/media/local/route.ts:8](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/local/route.ts#L8) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [src/app/api/media/proxy/\[token\]/route.ts:6](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/proxy/%5Btoken%5D/route.ts#L6) | Unresolved invocation target |
| 107 | `NEXT-ISR-001` | [src/app/api/media/proxy/\[token\]/route.ts:14](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/media/proxy/%5Btoken%5D/route.ts#L14) | Unresolved invocation target |
| 108 | `NEXT-ISR-001` | [src/app/api/ready/route.ts:20](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/api/ready/route.ts#L20) | Unresolved invocation target |
| 109 | `NEXT-LINK-001` | [src/components/layout/SiteFooterClient.tsx:62](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/components/layout/SiteFooterClient.tsx#L62) | Cannot verify next/link#default href, as |
| 110 | `NEXT-LINK-001` | [src/components/layout/SiteFooterClient.tsx:71](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/components/layout/SiteFooterClient.tsx#L71) | Cannot verify next/link#default href, as |
| 111 | `NEXT-LINK-001` | [src/components/layout/SiteFooterClient.tsx:81](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/components/layout/SiteFooterClient.tsx#L81) | Cannot verify next/link#default href, as |
| 112 | `NEXT-LINK-001` | [src/components/layout/SiteFooterClient.tsx:95](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/components/layout/SiteFooterClient.tsx#L95) | Cannot verify next/link#default href, as |
| 113 | `NEXT-LINK-001` | [src/components/layout/SiteFooterClient.tsx:113](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/components/layout/SiteFooterClient.tsx#L113) | Cannot verify next/link#default href, as |
| 114 | `NEXT-RSC-001` | [src/app/room/\[roomId\]/control/page.tsx:1](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/room/%5BroomId%5D/control/page.tsx#L1) | Unresolved nested view calls |
| 115 | `NEXT-RSC-001` | [src/app/room/\[roomId\]/player/page.tsx:1](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/app/room/%5BroomId%5D/player/page.tsx#L1) | Unresolved nested view calls |
| 116 | `REACT-002` | [src/components/panel/control/SeekScrubber.tsx:63](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/components/panel/control/SeekScrubber.tsx#L63) | A condition decides whether react#cloneElement runs |
| 117 | `ZOD-027` | [src/env.ts:139](https://github.com/Web-SyncPlay/Web-SyncPlay/blob/2cccd395acd689211a4c03f9846c98416c6b752b/src/env.ts#L139) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 181 | 115 | 2,480 |
| `zod` | 4.6.7 | 0 | 351 | 1 | 0 |
| `react` | 19.3.1 | 0 | 190 | 1 | 0 |
| `playwright` | 1.66.0 | 0 | 55 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 2 | 0 | 4 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **781** | **117** | **2,484** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 40 | 1,206 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 18 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 40 | 1,206 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 13 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 13 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 9 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 135 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 19 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 8 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 7 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 7 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 32 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 41 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 25 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 102 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 76 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 23 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 230 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@base-ui/react`, `@dicebear/core`, `@dicebear/styles`, `@dnd-kit/react`, `@ffmpeg/core`, `@ffmpeg/ffmpeg`, `@ffmpeg/util`, `@number-flow/react`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `@vidstack/react`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `dashjs`, `fast-check`, `hls.js`, `lucide-react`, `mediasoup`, `mediasoup-client`, `postcss`, `qrcode.react`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `unique-names-generator`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Web-SyncPlay/Web-SyncPlay.git
cd Web-SyncPlay
git checkout 2cccd395acd689211a4c03f9846c98416c6b752b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
