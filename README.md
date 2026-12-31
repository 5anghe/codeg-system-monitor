# System Monitor for Codeg · 系统监控

[English guide and screenshots](https://github.com/5anghe/codeg-system-monitor/blob/main/README.md) · [中文说明与截图](https://github.com/5anghe/codeg-system-monitor/blob/main/README.zh-CN.md)

`5anghe.system-monitor` · Codeg ≥ 0.62.0 · Node.js ≥ 20

## English

Open System Monitor in the navigation bar, a workspace, or the CPU and memory item in the status bar. Search for a TCP port to find its process and working directory. Opening or copying a port uses `http://localhost:<port>`.

This directory is ready to install. In Harness → Extensions → Install extension → Install from source, enter the absolute path to this directory on the Codeg host. Review the ID and permissions before confirming.

The extension runs as the operating system account running the Codeg backend. It samples local resources and can stop processes after confirmation. Force stop may discard unsaved work. Monitoring history stays in memory.

## 简体中文

从导航栏、工作区或状态栏的 CPU 和内存摘要打开「系统监控」。搜索 TCP 端口即可查看关联的进程和工作目录。打开和复制端口都使用 `http://localhost:端口号`。

此目录已经构建好。在「Harness → 扩展 → 安装扩展 → 从来源安装」中，填写此目录在 Codeg 后端机器上的绝对路径。核对扩展 ID 和运行权限后确认安装。

扩展使用 Codeg 后端的系统账户运行。它会读取本机资源信息，经你确认后可以停止进程。强制停止可能丢失未保存的工作。采样历史只保存在内存中。

## Credits · 来源

Ported from [Kettu System Monitor 1.1.0](https://github.com/KettuAI/plugins/tree/6798fe102e74fc0433877b8ed2a28a749c0a8f3f/system-monitor). Copyright © 2026 Kettu. [MIT license](LICENSE) · [Third-party notices](THIRD-PARTY-NOTICES.md)
