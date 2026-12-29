# 实作与复测记录

以 AI 辅助完成规则拆分、场景实现、动作注入和异常重放。先跑起始版，再由同一组判据核对完整机制和故意改错的对照组。这里记录的是程序化试玩与画面复核，没有招募真人测试者。

出航后按住 Shift 与 J 打完第一关。下一关先 W，再把指针按到画布宽度的 65%、高度的 83%，保持 J。让船体对准第二个节点直至抵港。失败路线为跳过教学后出航，不转风也不射击，耗尽时间或船体后重试。空格不承担射击操作。试验中一关直射即可完成，二关必须先处理护盾。调整后的 HUD 直接标出护盾状态，白点与船翼分离判定。

已用 Chrome 的键盘和鼠标输入打通两关。三枚弹同帧命中只扣 1 点，保护期满后才再次扣血。

起始版与成品差异见下方日志。起始版故意保留待实现机制，负控故意改错一个判据。

```text
$ node verify.cjs
win32 10.0.19045 x64 Python 3.11.9 Chrome 159.0.8154.113 Node v24.24.0 Playwright 1.62.1
viewport 1366 820 overflow=0
reference 14/14 PASS
negative 13/14 first mismatch 3 R2 triple
starter 5/14 first mismatch 1 R1 precision
PASS consoleErrors=0 httpErrors=0 externalNetwork=blocked
[exit 0]

```
