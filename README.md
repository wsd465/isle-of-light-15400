# 岛屿流光渡口 · 新手试炼

弹幕射击｜原生 Canvas 2D · 中等　·　v1.0.0

给航海节做一个两关射击小游戏。第一关引导新手从快速巡航切换成精移，穿过环形与瞄准扇形弹幕，击破能源节点。第二关撤掉辅助线，把唯一的补给用来转风，打开放行区并解除护盾。

![运行画面](evidence/start-1366.png)

## 运行

静态成品，无需编译。用 Python 3.11.9 和桌面 Chrome 159 在本目录运行 `python -m http.server 8080 --bind 127.0.0.1`。浏览器打开 http://127.0.0.1:8080/reference/ 。这是取回工程后的本地运行方法，所有运行资源均随仓库提供。另可打开 /starter/ 查看起始工程。打开 /tests/ 点击“运行全部”，可导出实测 JSON。勾选故意改错时应出现首个不符项。选择 starter 可检查未实现机制。

可选的整套浏览器复测使用 Node.js 24.24.0、Playwright 1.62.1 及本机 Chrome，先结束手动服务。独立环境可运行 `npm install --no-save --package-lock=false playwright@1.62.1`，在副本内运行 `node verify.cjs`。脚本调用 PATH 上的 python，也可通过 PYTHON 环境变量指定解释器。使用空浏览器上下文、拦截外网请求、启动回环服务，重写 evidence 中的截图和报告。端口占用需先释放，避免加载其他项目。

## 材料分发

解题材料为 brief/task.md、starter/ 和 assets/。评测方保留 reference/、tests/、evidence/ 和 rubric.csv。试玩路线见 playtest/agent.md。

## 复验

已用 Chrome 的键盘和鼠标输入打通两关。三枚弹同帧命中只扣 1 点，保护期满后才再次扣血。 原始输出见 CHECK.md。各项按是或否判定，任何必测项未达标都须复核。授权和来源见仓库根目录 SOURCES.md。
