# 运行记录

Windows 10 x64 10.0.19045。全新临时目录，版本和原始输出如下。美元符号用于标注命令，方括号标注进程退出码。负控有意修改一项判据。起始工程保留未完成机制，其未通过项不计入成品。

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

已用 Chrome 的键盘和鼠标输入打通两关。三枚弹同帧命中只扣 1 点，保护期满后才再次扣血。

reference.json 记录实际状态、判据和逐项结论，negative.json 记录改错后的判定，均在 evidence/。
