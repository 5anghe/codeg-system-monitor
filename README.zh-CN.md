# Codeg 系统监控

[English](README.md) · 简体中文 · [自动构建](https://github.com/5anghe/codeg-system-monitor/actions/workflows/build.yml) · [版本发布](https://github.com/5anghe/codeg-system-monitor/releases)

在 Codeg 里查看哪个进程占用了端口、哪些程序最耗内存，以及磁盘还剩多少空间。扩展移植自 [Kettu 系统监控](https://github.com/KettuAI/plugins/tree/6798fe102e74fc0433877b8ed2a28a749c0a8f3f/system-monitor)，可以从侧栏、工作区和状态栏打开。

![概览中的 CPU 与内存趋势、繁忙进程、监听端口和磁盘用量](screenshots/overview.png)

## 安装

需要 **Codeg 0.62.0 或更高版本**，运行 Codeg 后端的机器上需要 **Node.js 20 或更高版本**。扩展 ID 为 `5anghe.system-monitor`。

1. 打开「Harness → 扩展 → 安装扩展 → 从来源安装」。如果看不到扩展入口，先在「设置 → 通用 → 实验性功能」里启用扩展。
2. 粘贴下面的来源，安装最新正式版。

   ```text
   github:5anghe/codeg-system-monitor
   ```

3. 核对扩展 ID 和运行权限后确认。可以从侧栏或工作区打开「系统监控」，也可以点击状态栏的 CPU 和内存摘要打开紧凑视图。

已启用命令行访问时，也可以在 Codeg 后端机器上运行以下命令。

```sh
codeg-cli extension install 'github:5anghe/codeg-system-monitor'
```

离线安装时，先把 [`codeg-extension.zip`](https://github.com/5anghe/codeg-system-monitor/releases/latest/download/codeg-extension.zip) 解压到后端机器上，再把直接包含 `codeg-extension.json` 的目录绝对路径填入安装来源。预构建包无需运行 `npm install`。要试用 `main` 分支最近一次通过检查的构建，使用 `github:5anghe/codeg-system-monitor#dist`。

> 如果之前加载过 `local.system-monitor`，建议先停用旧版，避免出现两个面板和两组状态栏数字。Codeg 会把不同 ID 识别为两个独立扩展。

## 从端口找到进程

1. 在「端口」中输入端口号、程序名或部分目录名，例如 `5173`。选中一行即可查看监听地址、进程 ID 和能读取到的工作目录。
2. 点击「在浏览器打开」会请求 Codeg 打开 `http://localhost:5173`。「复制地址」会复制同一网址。两项操作都使用所选端口，行为与 Kettu 一致。
3. 在「进程」中按名称或 PID 搜索，按 CPU 或内存用量排序。选中一行查看父进程和关联端口。核对目标后再确认「停止」或「强制停止」。强制停止可能丢失未保存的工作。

![查看开发服务的 5173 端口、监听地址和工作目录](screenshots/ports.png)

![按 CPU 用量排序的进程列表和选中进程的详情](screenshots/processes.png)

## 查看资源使用情况

「概览」显示 CPU、内存、交换空间和近期趋势。可见面板每 5 秒刷新一次，在内存中保留最近 120 次采样。可以暂停面板，仔细查看某次读数。状态栏每 15 秒独立更新一次。监听端口信息缓存 12 秒，刚启动服务时可点击刷新按钮立即重新读取。

「磁盘」列出各个可见卷的容量、剩余空间和使用比例。

![四个示例磁盘卷的容量和剩余空间](screenshots/disks.png)

<details>
<summary>展开查看深色模式与窄屏布局</summary>

![深色模式下的概览](screenshots/dark-zh.png)

| 概览 | 进程 | 端口 | 磁盘 |
| --- | --- | --- | --- |
| ![窄屏概览](screenshots/compact-0.png) | ![窄屏进程](screenshots/compact-1.png) | ![窄屏端口](screenshots/compact-2.png) | ![窄屏磁盘](screenshots/compact-3.png) |

</details>

以上截图使用[示例数据](test/browser.mjs)。面板跟随 Codeg 的语言和明暗模式，数字使用随包附带的 Roboto Mono，文字使用系统字体。

## 权限和数据范围

- 扩展的 Node.js 进程以 Codeg 后端的系统账户运行。这个账户的权限决定了它能查看哪些进程、TCP 监听端口和目录，也决定了它能停止哪些进程。
- 进程列表合并 CPU 占用前 60 名、内存占用前 60 名和持有监听端口的进程，并去除重复项。系统进程总数可能大于列表行数。
- 停止前会再次核对 PID 与启动时间。扩展会保护 PID 1、自身以及能识别到的上级进程。普通停止和强制停止均需在面板确认。

## 平台兼容性

扩展在 Codeg 后端所在的机器上采集数据，分别使用 Linux 的 `/proc`、Windows PowerShell 和 macOS 系统工具。

| 运行环境 | 验证结果 |
| --- | --- |
| Windows 10 · 本机安装的 Codeg 桌面客户端 | 用户实测可用。尚未逐项验证所有功能。 |
| Linux | 已验证资源采样、端口与进程的对应关系，以及普通停止和强制停止。 |
| Windows Server 2022 和 2025 · GitHub 托管测试机 | v1.0.0 独立运行时采样成功。通过 Codeg Server 0.62.0 加载后，面板的数据请求在约 20 秒后超时。[查看测试记录](https://github.com/5anghe/codeg-system-monitor/actions/runs/52953819773) |
| Windows 11、macOS | 尚待实机验证。 |

## 构建和发布

开发时需要安装 Node.js，并将 [`codeg-cli`](https://github.com/spacering-net/codeg/releases) 加入 `PATH`。在 `main` 分支的源码目录运行以下命令。

```sh
npm ci
npm run typecheck
npm test
npx playwright-core install --only-shell chromium
npm run test:ui
npm run validate
npm run pack
```

两条测试命令都会重新构建 `dist/`。`npm test` 检查扩展运行时，Linux 停止测试只操作测试创建的临时子进程。浏览器测试模拟 Codeg 面板宿主。可通过 `CHROMIUM_PATH` 指定已有浏览器。安装思源黑体或 Noto Sans CJK 等中文字体后，运行 `SHOTS=screenshots npm run test:ui` 即可重新生成中英文截图。

本地开发时，先运行 `npm run build`，再运行 `npm run dev`。[GitHub Actions](.github/workflows/build.yml) 会检查拉取请求和 `main` 分支的推送。`main` 通过检查后，自动更新可安装的 `dist` 分支。

发布时，同步更新 `codeg-extension.json`、`package.json` 和 `package-lock.json` 中的版本号，可在 `docs/releases/vX.Y.Z.md` 中添加发布说明。等 `main` 通过检查后，在该源码提交上创建并推送 `release-vX.Y.Z` 标签。Actions 会在通过测试的安装包提交上创建 `vX.Y.Z` 标签，供 Harness 从标签根目录读取构建文件。GitHub Release 包含 `codeg-extension.zip`、SHA-256 校验文件和对应的源码链接。

## 来源与许可

移植自 [Kettu 系统监控 1.1.0](https://github.com/KettuAI/plugins/tree/6798fe102e74fc0433877b8ed2a28a749c0a8f3f/system-monitor)，版权归 Kettu 所有，采用 [MIT 许可](LICENSE)。Codeg 适配使用[官方扩展 SDK](https://github.com/spacering-net/codeg-extension-sdk)。依赖及字体许可见[第三方声明](THIRD-PARTY-NOTICES.md)。
