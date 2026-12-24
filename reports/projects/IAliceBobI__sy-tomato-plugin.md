# IAliceBobI/sy-tomato-plugin

The scan reported no problems. 83 of the 117 checks stayed open.

| | |
|---|---|
| Project | [IAliceBobI/sy-tomato-plugin](https://github.com/IAliceBobI/sy-tomato-plugin), "思源笔记的全能效率工具箱：状态栏番茄钟、AI 知识库问答、闪卡复习、阅读点与批注、悬浮球速记、同步块与思维导线——40+ 项功能，时间、阅读、复习、AI 一个插件全覆盖" |
| Commit | [`ddc6835`](https://github.com/IAliceBobI/sy-tomato-plugin/tree/ddc68355bd7524e59a766091534854bb9348af84) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 281 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 117 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 83 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **117** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IAliceBobI__sy-tomato-plugin.csv](IAliceBobI__sy-tomato-plugin.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 83 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **83** | |

<details>
<summary>All 83 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/AIBox.ts:83](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/AIBox.ts#L83) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [src/AgentBox.ts:191](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/AgentBox.ts#L191) | Cannot verify svelte#mount target, anchor, renderer |
| 3 | `SVELTE-006` | [src/AnnoCollectDialog.ts:25](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/AnnoCollectDialog.ts#L25) | Cannot verify svelte#mount target, anchor, renderer |
| 4 | `SVELTE-006` | [src/Annotations.ts:261](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/Annotations.ts#L261) | Cannot verify svelte#mount target, anchor, renderer |
| 5 | `SVELTE-006` | [src/Annotations.ts:383](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/Annotations.ts#L383) | Cannot verify svelte#mount target, anchor, renderer |
| 6 | `SVELTE-006` | [src/Annotations.ts:616](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/Annotations.ts#L616) | Cannot verify svelte#mount target, anchor, renderer |
| 7 | `SVELTE-006` | [src/BackLinkBottomBox.ts:126](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BackLinkBottomBox.ts#L126) | Cannot verify svelte#mount target, anchor, renderer |
| 8 | `SVELTE-006` | [src/BkFloat.ts:125](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BkFloat.ts#L125) | Cannot verify svelte#mount target, anchor, renderer |
| 9 | `SVELTE-006` | [src/BkFloat.ts:141](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BkFloat.ts#L141) | Cannot verify svelte#mount target, anchor, renderer |
| 10 | `SVELTE-006` | [src/BkFloat.ts:347](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BkFloat.ts#L347) | Cannot verify svelte#mount target, anchor, renderer |
| 11 | `SVELTE-006` | [src/BlockEditor.ts:177](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BlockEditor.ts#L177) | Cannot verify svelte#mount target, anchor, renderer |
| 12 | `SVELTE-006` | [src/BuyDialog.ts:30](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BuyDialog.ts#L30) | Cannot verify svelte#mount target, anchor, renderer |
| 13 | `SVELTE-006` | [src/CardBox.ts:1483](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/CardBox.ts#L1483) | Cannot verify svelte#mount target, anchor, renderer |
| 14 | `SVELTE-006` | [src/CardBox.ts:1519](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/CardBox.ts#L1519) | Cannot verify svelte#mount target, anchor, renderer |
| 15 | `SVELTE-006` | [src/CardPriorityBox.ts:618](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/CardPriorityBox.ts#L618) | Cannot verify svelte#mount target, anchor, renderer |
| 16 | `SVELTE-006` | [src/CommentBox.ts:339](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/CommentBox.ts#L339) | Cannot verify svelte#mount target, anchor, renderer |
| 17 | `SVELTE-006` | [src/FloatingBall.ts:299](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/FloatingBall.ts#L299) | Cannot verify svelte#mount target, anchor, renderer |
| 18 | `SVELTE-006` | [src/FloatingBall.ts:324](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/FloatingBall.ts#L324) | Cannot verify svelte#mount target, anchor, renderer |
| 19 | `SVELTE-006` | [src/GraphBox.ts:524](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/GraphBox.ts#L524) | Cannot verify svelte#mount target, anchor, renderer |
| 20 | `SVELTE-006` | [src/GraphFloatBox.ts:104](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/GraphFloatBox.ts#L104) | Cannot verify svelte#mount target, anchor, renderer |
| 21 | `SVELTE-006` | [src/GraphFloatBox.ts:126](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/GraphFloatBox.ts#L126) | Cannot verify svelte#mount target, anchor, renderer |
| 22 | `SVELTE-006` | [src/GraphFloatBox.ts:235](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/GraphFloatBox.ts#L235) | Cannot verify svelte#mount target, anchor, renderer |
| 23 | `SVELTE-006` | [src/ImgOverlayBox.ts:167](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/ImgOverlayBox.ts#L167) | Cannot verify svelte#mount target, anchor, renderer |
| 24 | `SVELTE-006` | [src/KnowledgeBox.ts:240](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/KnowledgeBox.ts#L240) | Cannot verify svelte#mount target, anchor, renderer |
| 25 | `SVELTE-006` | [src/LinkBox.ts:693](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/LinkBox.ts#L693) | Cannot verify svelte#mount target, anchor, renderer |
| 26 | `SVELTE-006` | [src/LinkBox.ts:729](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/LinkBox.ts#L729) | Cannot verify svelte#mount target, anchor, renderer |
| 27 | `SVELTE-006` | [src/MindWire.ts:2199](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/MindWire.ts#L2199) | Cannot verify svelte#mount target, anchor, renderer |
| 28 | `SVELTE-006` | [src/NavFloat.ts:196](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NavFloat.ts#L196) | Cannot verify svelte#mount target, anchor, renderer |
| 29 | `SVELTE-006` | [src/NavFloat.ts:243](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NavFloat.ts#L243) | Cannot verify svelte#mount target, anchor, renderer |
| 30 | `SVELTE-006` | [src/NavFloat.ts:279](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NavFloat.ts#L279) | Cannot verify svelte#mount target, anchor, renderer |
| 31 | `SVELTE-006` | [src/NoteBox.ts:415](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NoteBox.ts#L415) | Cannot verify svelte#mount target, anchor, renderer |
| 32 | `SVELTE-006` | [src/NoteBox.ts:456](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NoteBox.ts#L456) | Cannot verify svelte#mount target, anchor, renderer |
| 33 | `SVELTE-006` | [src/NoteBox.ts:483](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NoteBox.ts#L483) | Cannot verify svelte#mount target, anchor, renderer |
| 34 | `SVELTE-006` | [src/PairBarBox.ts:1090](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/PairBarBox.ts#L1090) | Cannot verify svelte#mount target, anchor, renderer |
| 35 | `SVELTE-006` | [src/PrefixArticles.ts:35](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/PrefixArticles.ts#L35) | Cannot verify svelte#mount target, anchor, renderer |
| 36 | `SVELTE-006` | [src/PrefixArticles.ts:181](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/PrefixArticles.ts#L181) | Cannot verify svelte#mount target, anchor, renderer |
| 37 | `SVELTE-006` | [src/PrefixArticles.ts:211](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/PrefixArticles.ts#L211) | Cannot verify svelte#mount target, anchor, renderer |
| 38 | `SVELTE-006` | [src/ReadingPointBox.ts:382](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/ReadingPointBox.ts#L382) | Cannot verify svelte#mount target, anchor, renderer |
| 39 | `SVELTE-006` | [src/ReadingPointBox.ts:472](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/ReadingPointBox.ts#L472) | Cannot verify svelte#mount target, anchor, renderer |
| 40 | `SVELTE-006` | [src/RefCleanDialog.ts:25](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/RefCleanDialog.ts#L25) | Cannot verify svelte#mount target, anchor, renderer |
| 41 | `SVELTE-006` | [src/ReviewDialog.ts:28](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/ReviewDialog.ts#L28) | Cannot verify svelte#mount target, anchor, renderer |
| 42 | `SVELTE-006` | [src/TomatoClock.ts:140](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/TomatoClock.ts#L140) | Cannot verify svelte#mount target, anchor, renderer |
| 43 | `SVELTE-006` | [src/TomatoClock.ts:476](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/TomatoClock.ts#L476) | Cannot verify svelte#mount target, anchor, renderer |
| 44 | `SVELTE-006` | [src/TomatoClock.ts:612](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/TomatoClock.ts#L612) | Cannot verify svelte#mount target, anchor, renderer |
| 45 | `SVELTE-006` | [src/TomatoClock.ts:721](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/TomatoClock.ts#L721) | Cannot verify svelte#mount target, anchor, renderer |
| 46 | `SVELTE-006` | [src/actions/docAction.ts:282](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/actions/docAction.ts#L282) | Cannot verify svelte#mount target, anchor, renderer |
| 47 | `SVELTE-006` | [src/annoOverviewBox.ts:33](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/annoOverviewBox.ts#L33) | Cannot verify svelte#mount target, anchor, renderer |
| 48 | `SVELTE-006` | [src/exportFiles.ts:243](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/exportFiles.ts#L243) | Cannot verify svelte#mount target, anchor, renderer |
| 49 | `SVELTE-006` | [src/exportFiles.ts:244](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/exportFiles.ts#L244) | Cannot verify svelte#mount target, anchor, renderer |
| 50 | `SVELTE-006` | [src/fold.ts:199](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/fold.ts#L199) | Cannot verify svelte#mount target, anchor, renderer |
| 51 | `SVELTE-006` | [src/index.ts:715](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/index.ts#L715) | Cannot verify svelte#mount target, anchor, renderer |
| 52 | `SVELTE-006` | [src/libs/DialogText.ts:33](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/libs/DialogText.ts#L33) | Cannot verify svelte#mount target, anchor, renderer |
| 53 | `SVELTE-006` | [src/libs/DialogText.ts:76](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/libs/DialogText.ts#L76) | Cannot verify svelte#mount target, anchor, renderer |
| 54 | `SVELTE-006` | [src/libs/changelogDialog.ts:21](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/libs/changelogDialog.ts#L21) | Cannot verify svelte#mount target, anchor, renderer |
| 55 | `SVELTE-006` | [src/libs/graphPreview.ts:57](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/libs/graphPreview.ts#L57) | Cannot verify svelte#mount target, anchor, renderer |
| 56 | `SVELTE-006` | [src/libs/helpDialog.ts:33](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/libs/helpDialog.ts#L33) | Cannot verify svelte#mount target, anchor, renderer |
| 57 | `SVELTE-006` | [src/unlockDialog.ts:38](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/unlockDialog.ts#L38) | Cannot verify svelte#mount target, anchor, renderer |
| 58 | `SVELTE-008` | [src/AIBox.ts:92](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/AIBox.ts#L92) | Unresolved argument of svelte#unmount |
| 59 | `SVELTE-008` | [src/AgentBox.ts:177](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/AgentBox.ts#L177) | Unresolved argument of svelte#unmount |
| 60 | `SVELTE-008` | [src/Annotations.ts:283](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/Annotations.ts#L283) | Unresolved argument of svelte#unmount |
| 61 | `SVELTE-008` | [src/BkFloat.ts:384](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BkFloat.ts#L384) | Unresolved argument of svelte#unmount |
| 62 | `SVELTE-008` | [src/BkFloat.ts:474](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BkFloat.ts#L474) | Unresolved argument of svelte#unmount |
| 63 | `SVELTE-008` | [src/BkFloat.ts:478](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BkFloat.ts#L478) | Unresolved argument of svelte#unmount |
| 64 | `SVELTE-008` | [src/BlockEditor.ts:237](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/BlockEditor.ts#L237) | Unresolved argument of svelte#unmount |
| 65 | `SVELTE-008` | [src/CardBox.ts:1546](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/CardBox.ts#L1546) | Unresolved argument of svelte#unmount |
| 66 | `SVELTE-008` | [src/CardPriorityBox.ts:39](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/CardPriorityBox.ts#L39) | Unresolved argument of svelte#unmount |
| 67 | `SVELTE-008` | [src/GraphFloatBox.ts:388](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/GraphFloatBox.ts#L388) | Unresolved argument of svelte#unmount |
| 68 | `SVELTE-008` | [src/GraphFloatBox.ts:392](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/GraphFloatBox.ts#L392) | Unresolved argument of svelte#unmount |
| 69 | `SVELTE-008` | [src/GraphFloatBox.ts:396](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/GraphFloatBox.ts#L396) | Unresolved argument of svelte#unmount |
| 70 | `SVELTE-008` | [src/KnowledgeBox.ts:246](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/KnowledgeBox.ts#L246) | Unresolved argument of svelte#unmount |
| 71 | `SVELTE-008` | [src/LinkBox.ts:707](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/LinkBox.ts#L707) | Unresolved argument of svelte#unmount |
| 72 | `SVELTE-008` | [src/NavFloat.ts:305](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NavFloat.ts#L305) | Unresolved argument of svelte#unmount |
| 73 | `SVELTE-008` | [src/NavFloat.ts:571](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NavFloat.ts#L571) | Unresolved argument of svelte#unmount |
| 74 | `SVELTE-008` | [src/NavFloat.ts:575](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/NavFloat.ts#L575) | Unresolved argument of svelte#unmount |
| 75 | `SVELTE-008` | [src/PairBarBox.ts:1134](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/PairBarBox.ts#L1134) | Unresolved argument of svelte#unmount |
| 76 | `SVELTE-008` | [src/PrefixArticles.ts:40](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/PrefixArticles.ts#L40) | Unresolved argument of svelte#unmount |
| 77 | `SVELTE-008` | [src/PrefixArticles.ts:192](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/PrefixArticles.ts#L192) | Unresolved argument of svelte#unmount |
| 78 | `SVELTE-008` | [src/TomatoClock.ts:488](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/TomatoClock.ts#L488) | Unresolved argument of svelte#unmount |
| 79 | `SVELTE-008` | [src/TomatoClock.ts:726](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/TomatoClock.ts#L726) | Unresolved argument of svelte#unmount |
| 80 | `SVELTE-008` | [src/exportFiles.ts:247](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/exportFiles.ts#L247) | Unresolved argument of svelte#unmount |
| 81 | `SVELTE-008` | [src/exportFiles.ts:248](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/exportFiles.ts#L248) | Unresolved argument of svelte#unmount |
| 82 | `SVELTE-008` | [src/libs/graphPreview.ts:53](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/libs/graphPreview.ts#L53) | Unresolved argument of svelte#unmount |
| 83 | `SVELTE-008` | [src/libs/graphPreview.ts:88](https://github.com/IAliceBobI/sy-tomato-plugin/blob/ddc68355bd7524e59a766091534854bb9348af84/src/libs/graphPreview.ts#L88) | Unresolved argument of svelte#unmount |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.57.0 | 0 | 30 | 83 | 0 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 4 |
| `vite` | 8.2.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **30** | **83** | **4** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 2 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 57 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 30 | 26 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `openai` 4.104.0 (rules cover 7.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dagrejs/dagre`, `@sveltejs/vite-plugin-svelte`, `@types/elliptic`, `@types/fabric`, `@types/minimist`, `@types/node`, `@vitest/coverage-v8`, `@xyflow/svelte`, `elliptic`, `esbuild`, `fast-glob`, `glob`, `happy-dom`, `html2canvas`, `minimist`, `moment-timezone`, `pinyin-pro`, `qrcode-generator`, `rollup-plugin-livereload`, `sass`, `siyuan`, `stonev5-utils`, `svelte-check`, `terser`, `ts-md5`, `ts-node`, `typescript`, `vite-plugin-static-copy`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IAliceBobI/sy-tomato-plugin.git
cd sy-tomato-plugin
git checkout ddc68355bd7524e59a766091534854bb9348af84
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
