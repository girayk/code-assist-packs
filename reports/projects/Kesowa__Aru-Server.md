# Kesowa/Aru-Server

The scan reported no problems. 64 of the 4,988 checks stayed open.

| | |
|---|---|
| Project | [Kesowa/Aru-Server](https://github.com/Kesowa/Aru-Server) |
| Commit | [`540c3c9`](https://github.com/Kesowa/Aru-Server/tree/540c3c9d54e7b27a4c36b6978da848fc02a1ee74) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 239 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,988 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,918 | The rule does not concern this place or the installed version |
| **Total** | **4,988** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Kesowa__Aru-Server.csv.gz](Kesowa__Aru-Server.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 64 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [src/app.ts:83](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/app.ts#L83) | Cannot verify cors#default origin |
| 2 | `SOCKETIO-001` | [src/apis/v2/documentApis.ts:61](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/apis/v2/documentApis.ts#L61) | Unresolved argument of socket.io#Namespace |
| 3 | `SOCKETIO-001` | [src/apis/v2/documentApis.ts:62](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/apis/v2/documentApis.ts#L62) | Unresolved argument of socket.io#Namespace |
| 4 | `SOCKETIO-001` | [src/apis/v2/vodApis.ts:62](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/apis/v2/vodApis.ts#L62) | Unresolved argument of socket.io#Namespace |
| 5 | `SOCKETIO-001` | [src/controllers/v1/VODcontroller.ts:121](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/VODcontroller.ts#L121) | Unresolved argument of socket.io#Namespace |
| 6 | `SOCKETIO-001` | [src/controllers/v1/VODcontroller.ts:347](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/VODcontroller.ts#L347) | Unresolved argument of socket.io#Namespace |
| 7 | `SOCKETIO-001` | [src/controllers/v1/VODcontroller.ts:396](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/VODcontroller.ts#L396) | Unresolved argument of socket.io#Namespace |
| 8 | `SOCKETIO-001` | [src/controllers/v1/aimlController.ts:90](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/aimlController.ts#L90) | Unresolved argument of socket.io#Namespace |
| 9 | `SOCKETIO-001` | [src/controllers/v1/aimlController.ts:190](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/aimlController.ts#L190) | Unresolved argument of socket.io#Namespace |
| 10 | `SOCKETIO-001` | [src/controllers/v1/alertController.ts:81](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/alertController.ts#L81) | Unresolved argument of socket.io#Namespace |
| 11 | `SOCKETIO-001` | [src/controllers/v1/assetClassController.ts:15](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/assetClassController.ts#L15) | Unresolved argument of socket.io#Namespace |
| 12 | `SOCKETIO-001` | [src/controllers/v1/assetClassController.ts:46](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/assetClassController.ts#L46) | Unresolved argument of socket.io#Namespace |
| 13 | `SOCKETIO-001` | [src/controllers/v1/assetClassController.ts:67](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/assetClassController.ts#L67) | Unresolved argument of socket.io#Namespace |
| 14 | `SOCKETIO-001` | [src/controllers/v1/documentController.ts:49](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/documentController.ts#L49) | Unresolved argument of socket.io#Namespace |
| 15 | `SOCKETIO-001` | [src/controllers/v1/documentController.ts:80](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/documentController.ts#L80) | Unresolved argument of socket.io#Namespace |
| 16 | `SOCKETIO-001` | [src/controllers/v1/documentController.ts:237](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/documentController.ts#L237) | Unresolved argument of socket.io#Namespace |
| 17 | `SOCKETIO-001` | [src/controllers/v1/documentController.ts:239](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/documentController.ts#L239) | Unresolved argument of socket.io#Namespace |
| 18 | `SOCKETIO-001` | [src/controllers/v1/documentController.ts:259](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/documentController.ts#L259) | Unresolved argument of socket.io#Namespace |
| 19 | `SOCKETIO-001` | [src/controllers/v1/documentController.ts:262](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/documentController.ts#L262) | Unresolved argument of socket.io#Namespace |
| 20 | `SOCKETIO-001` | [src/controllers/v1/documentController.ts:267](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/documentController.ts#L267) | Unresolved argument of socket.io#Namespace |
| 21 | `SOCKETIO-001` | [src/controllers/v1/flightController.ts:207](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/flightController.ts#L207) | Unresolved argument of socket.io#Namespace |
| 22 | `SOCKETIO-001` | [src/controllers/v1/flightController.ts:246](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/flightController.ts#L246) | Unresolved argument of socket.io#Namespace |
| 23 | `SOCKETIO-001` | [src/controllers/v1/layerController.ts:1837](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/layerController.ts#L1837) | Unresolved argument of socket.io#Namespace |
| 24 | `SOCKETIO-001` | [src/controllers/v1/layerController.ts:2003](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/layerController.ts#L2003) | Unresolved argument of socket.io#Namespace |
| 25 | `SOCKETIO-001` | [src/controllers/v1/layerController.ts:2006](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/layerController.ts#L2006) | Unresolved argument of socket.io#Namespace |
| 26 | `SOCKETIO-001` | [src/controllers/v1/layerController.ts:2011](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/layerController.ts#L2011) | Unresolved argument of socket.io#Namespace |
| 27 | `SOCKETIO-001` | [src/controllers/v1/layerController.ts:2323](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/layerController.ts#L2323) | Unresolved argument of socket.io#Namespace |
| 28 | `SOCKETIO-001` | [src/controllers/v1/layerController.ts:2329](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/layerController.ts#L2329) | Unresolved argument of socket.io#Namespace |
| 29 | `SOCKETIO-001` | [src/controllers/v1/locationController.ts:33](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/locationController.ts#L33) | Unresolved argument of socket.io#Namespace |
| 30 | `SOCKETIO-001` | [src/controllers/v1/locationController.ts:195](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/locationController.ts#L195) | Unresolved argument of socket.io#Namespace |
| 31 | `SOCKETIO-001` | [src/controllers/v1/locationController.ts:232](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/locationController.ts#L232) | Unresolved argument of socket.io#Namespace |
| 32 | `SOCKETIO-001` | [src/controllers/v1/missionController.ts:186](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/missionController.ts#L186) | Unresolved argument of socket.io#Namespace |
| 33 | `SOCKETIO-001` | [src/controllers/v1/missionController.ts:352](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/missionController.ts#L352) | Unresolved argument of socket.io#Namespace |
| 34 | `SOCKETIO-001` | [src/controllers/v1/missionController.ts:873](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/missionController.ts#L873) | Unresolved argument of socket.io#Namespace |
| 35 | `SOCKETIO-001` | [src/controllers/v1/missionController.ts:882](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/missionController.ts#L882) | Unresolved argument of socket.io#Namespace |
| 36 | `SOCKETIO-001` | [src/controllers/v1/reportController.ts:287](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/reportController.ts#L287) | Unresolved argument of socket.io#Namespace |
| 37 | `SOCKETIO-001` | [src/controllers/v1/reportController.ts:299](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/reportController.ts#L299) | Unresolved argument of socket.io#Namespace |
| 38 | `SOCKETIO-001` | [src/controllers/v1/reportController.ts:809](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/reportController.ts#L809) | Unresolved argument of socket.io#Namespace |
| 39 | `SOCKETIO-001` | [src/controllers/v1/reportController.ts:817](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/reportController.ts#L817) | Unresolved argument of socket.io#Namespace |
| 40 | `SOCKETIO-001` | [src/controllers/v1/streamTokenController.ts:30](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/streamTokenController.ts#L30) | Unresolved argument of socket.io#Namespace |
| 41 | `SOCKETIO-001` | [src/controllers/v1/streamTokenController.ts:156](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/controllers/v1/streamTokenController.ts#L156) | Unresolved argument of socket.io#Namespace |
| 42 | `SOCKETIO-001` | [src/socketControllers/v1/alertControllers.ts:113](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/alertControllers.ts#L113) | Unresolved argument of socket.io#Namespace |
| 43 | `SOCKETIO-001` | [src/socketControllers/v1/alertControllers.ts:128](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/alertControllers.ts#L128) | Unresolved argument of socket.io#Namespace |
| 44 | `SOCKETIO-001` | [src/socketControllers/v1/alertControllers.ts:135](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/alertControllers.ts#L135) | Unresolved argument of socket.io#Namespace |
| 45 | `SOCKETIO-001` | [src/socketControllers/v1/alertControllers.ts:147](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/alertControllers.ts#L147) | Unresolved argument of socket.io#Namespace |
| 46 | `SOCKETIO-001` | [src/socketControllers/v1/alertControllers.ts:152](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/alertControllers.ts#L152) | Unresolved argument of socket.io#Namespace |
| 47 | `SOCKETIO-001` | [src/socketControllers/v1/droneLocationController.ts:142](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/droneLocationController.ts#L142) | Unresolved argument of socket.io#Namespace |
| 48 | `SOCKETIO-001` | [src/utils/cesium.ts:81](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/cesium.ts#L81) | Unresolved argument of socket.io#Namespace |
| 49 | `SOCKETIO-001` | [src/utils/cesium.ts:85](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/cesium.ts#L85) | Unresolved argument of socket.io#Namespace |
| 50 | `SOCKETIO-001` | [src/utils/inferUtils.ts:40](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/inferUtils.ts#L40) | Unresolved argument of socket.io#Namespace |
| 51 | `SOCKETIO-001` | [src/utils/inferUtils.ts:130](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/inferUtils.ts#L130) | Unresolved argument of socket.io#Namespace |
| 52 | `SOCKETIO-001` | [src/utils/inferUtils.ts:147](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/inferUtils.ts#L147) | Unresolved argument of socket.io#Namespace |
| 53 | `SOCKETIO-001` | [src/utils/reportUtils.ts:233](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/reportUtils.ts#L233) | Unresolved argument of socket.io#Namespace |
| 54 | `SOCKETIO-001` | [src/utils/reportUtils.ts:241](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/reportUtils.ts#L241) | Unresolved argument of socket.io#Namespace |
| 55 | `SOCKETIO-001` | [src/utils/videoUtils.ts:92](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/videoUtils.ts#L92) | Unresolved argument of socket.io#Namespace |
| 56 | `SOCKETIO-001` | [src/utils/videoUtils.ts:99](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/utils/videoUtils.ts#L99) | Unresolved argument of socket.io#Namespace |
| 57 | `SOCKETIO-004` | [src/server.ts:26](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/server.ts#L26) | Unresolved argument of socket.io#Server |
| 58 | `SOCKETIO-009` | [src/socketControllers/v1/alertControllers.ts:25](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/alertControllers.ts#L25) | Unresolved argument of socket.io#Namespace |
| 59 | `SOCKETIO-009` | [src/socketControllers/v1/droneLocationController.ts:131](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/droneLocationController.ts#L131) | Unresolved argument of socket.io#Namespace |
| 60 | `SOCKETIO-009` | [src/socketControllers/v1/droneLocationController.ts:134](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/droneLocationController.ts#L134) | Unresolved argument of socket.io#Namespace |
| 61 | `SOCKETIO-009` | [src/socketControllers/v1/mavstatsController.ts:27](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/mavstatsController.ts#L27) | Unresolved argument of socket.io#Namespace |
| 62 | `SOCKETIO-009` | [src/socketControllers/v1/mavstatsController.ts:29](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/mavstatsController.ts#L29) | Unresolved argument of socket.io#Namespace |
| 63 | `SOCKETIO-009` | [src/socketControllers/v1/missionController.ts:4](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/missionController.ts#L4) | Unresolved argument of socket.io#Namespace |
| 64 | `SOCKETIO-009` | [src/socketControllers/v1/notificationController.ts:4](https://github.com/Kesowa/Aru-Server/blob/540c3c9d54e7b27a4c36b6978da848fc02a1ee74/src/socketControllers/v1/notificationController.ts#L4) | Unresolved argument of socket.io#Namespace |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 6.3.4 | 0 | 0 | 0 | 3,198 |
| `mongoose` | 6.13.0 | 0 | 0 | 0 | 1,343 |
| `express` | 4.19.2 | 0 | 0 | 0 | 330 |
| `socket.io` | 4.7.5 | 0 | 0 | 63 | 0 |
| `helmet` | 3.23.3 | 0 | 0 | 0 | 14 |
| `pino` | 8.21.0 | 0 | 0 | 0 | 14 |
| `nodemailer` | 6.9.14 | 0 | 0 | 0 | 9 |
| `rxjs` | 7.8.1 | 0 | 5 | 0 | 0 |
| `axios` | 0.21.4 | 0 | 0 | 0 | 4 |
| `zod` | 3.23.8 | 0 | 0 | 0 | 4 |
| `cors` | 2.8.5 | 0 | 1 | 1 | 0 |
| `date-fns` | 2.30.0 | 0 | 0 | 0 | 2 |
| **Total** | | **0** | **6** | **64** | **4,918** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 0 | 0 | 1 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 0 | 1 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 44 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 1 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 3 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 276 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-004`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_8.md#L93-L95) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 0 | 0 | 205 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 0 | 0 | 295 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 0 | 0 | 602 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 0 | 0 | 0 | 46 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 41 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 0 | 0 | 148 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 5 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 55 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 7 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 399 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 2,005 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 399 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 395 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `axios` 0.21.4 (rules cover 1.x), `date-fns` 2.30.0 (rules cover 4.x), `express` 4.19.2 (rules cover 5.x), `helmet` 3.23.3 (rules cover 9.x), `mongoose` 6.13.0 (rules cover 9.x), `nodemailer` 6.9.14 (rules cover 10.x), `pino` 8.21.0 (rules cover 10.x), `supertest` 6.3.4 (rules cover 7.x), `zod` 3.23.8 (rules cover 4.x).
- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@autotelic/pino-seq-transport`, `@faker-js/faker`, `@mapbox/togeojson`, `@turf/nearest-point`, `@turf/turf`, `@types/amqplib`, `@types/archiver`, `@types/bcrypt`, `@types/compression`, `@types/connect-mongo`, `@types/cors`, `@types/d3`, `@types/debug`, `@types/ejs`, `@types/errorhandler`, `@types/express`, `@types/express-session`, `@types/helmet`, `@types/jest`, `@types/jsdom`, `@types/morgan`, `@types/node`, `@types/node-cron`, `@types/node-fetch`, `@types/nodemailer`, `@types/objects-to-csv`, `@types/rimraf`, `@types/sharp`, `@types/supertest`, `@types/svg2png`, `@types/swagger-ui-express`, `@types/xmldom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `amqplib`, `archiver`, `bcrypt`, `bson`, `compression`, `connect-mongo`, `cookie`, `debug`, `dji_srt_parser`, `docx`, `ejs`, `errorhandler`, `eslint`, `eslint-plugin-jest`, `eslint-plugin-unused-imports`, `exifr`, `express-async-errors`, `express-openapi-validator`, `express-rate-limit`, `express-session`, `express-validator`, `fuse.js`, `jest`, `minio`, `moment`, `node-fetch`, `objects-to-csv`, `pino-http`, `pino-pretty`, `prettier`, `razorpay`, `sharp`, `shpjs`, `socket.io-adapter`, `swagger-ui-express`, `tokml`, `ts-jest`, `ts-node-dev`, `ts-openapi`, `typescript`, `xmldom`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Kesowa/Aru-Server.git
cd Aru-Server
git checkout 540c3c9d54e7b27a4c36b6978da848fc02a1ee74
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
