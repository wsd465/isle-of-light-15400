# 构建与启动

请先回到上一级项目目录。静态成品，无需编译。用 Python 3.11.9 和桌面 Chrome 159 在本目录运行 `python -m http.server 8080 --bind 127.0.0.1`。浏览器打开 http://127.0.0.1:8080/reference/ 。这是取回工程后的本地运行方法，所有运行资源均随仓库提供。另可打开 /starter/ 查看起始工程。打开 /tests/ 点击“运行全部”，可导出实测 JSON。勾选故意改错时应出现首个不符项。选择 starter 可检查未实现机制。

可选的整套浏览器复测使用 Node.js 24.24.0、Playwright 1.62.1 及本机 Chrome，先结束手动服务。独立环境可运行 `npm install --no-save --package-lock=false playwright@1.62.1`，在副本内运行 `node verify.cjs`。脚本调用 PATH 上的 python，也可通过 PYTHON 环境变量指定解释器。使用空浏览器上下文、拦截外网请求、启动回环服务，重写 evidence 中的截图和报告。端口占用需先释放，避免加载其他项目。
