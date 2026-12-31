# System Monitor for Codeg

English · [简体中文](README.zh-CN.md) · [Builds](https://github.com/5anghe/codeg-system-monitor/actions/workflows/build.yml) · [Releases](https://github.com/5anghe/codeg-system-monitor/releases)

Find the process behind a busy port, see which programs use the most memory, and check free disk space without leaving Codeg. This extension brings [Kettu System Monitor](https://github.com/KettuAI/plugins/tree/6798fe102e74fc0433877b8ed2a28a749c0a8f3f/system-monitor) to the Codeg sidebar, workspace and status bar.

![Overview with CPU and memory trends, top processes, listening ports and disk usage](screenshots/overview-en.png)

## Install

You need **Codeg 0.62.0 or later** and **Node.js 20 or later** on the machine running the Codeg backend. The extension ID is `5anghe.system-monitor`.

1. Open **Harness → Extensions → Install extension → Install from source**. If Extensions is hidden, enable it in **Settings → General → Experimental features**.
2. Paste this source to install the latest stable release.

   ```text
   github:5anghe/codeg-system-monitor
   ```

3. Review the ID and permissions, then confirm. Open **System Monitor** in the sidebar or a workspace. Click the CPU and memory summary in the status bar for a compact view.

With CLI access enabled, you can also run this on the Codeg host.

```sh
codeg-cli extension install 'github:5anghe/codeg-system-monitor'
```

To install offline, extract [`codeg-extension.zip`](https://github.com/5anghe/codeg-system-monitor/releases/latest/download/codeg-extension.zip) on the host and enter the absolute path of the folder containing `codeg-extension.json`. Prebuilt packages need no `npm install`. To try the latest passing build of `main`, use `github:5anghe/codeg-system-monitor#dist`.

> If you previously loaded `local.system-monitor`, disable the old extension to avoid duplicate panels and status items. Codeg treats the two IDs as separate extensions.

## Find a process or port

1. In **Ports**, enter a number such as `5173`, a program name or part of a folder path. Select a row to see the listening addresses, process ID and working directory when available.
2. **Open in browser** asks Codeg to open `http://localhost:5173`. **Copy address** copies the same URL. Both actions use the selected port, just as in Kettu.
3. In **Processes**, filter by name or PID, sort by CPU or memory and select a row to inspect its parent and related ports. Check the target before confirming **Stop** or **Force stop**. A forced stop can discard unsaved work.

![Ports and details for a local development server on port 5173](screenshots/ports-en.png)

![Processes sorted by CPU with the selected process and its listening port](screenshots/processes-en.png)

## Track resource usage

**Overview** shows CPU, RAM, swap and recent activity. The visible panel refreshes every 5 seconds and keeps up to 120 samples in memory. Pause the panel to examine a reading. The status bar updates independently every 15 seconds. Port information is cached for up to 12 seconds. Use the refresh button for a fresh reading after starting a service.

**Disks** lists each visible volume, its capacity, free space and usage percentage.

![Disk capacity and available space for four sample volumes](screenshots/disks-en.png)

<details>
<summary>Dark mode and compact views</summary>

![Dark overview](screenshots/dark.png)

| Overview | Processes | Ports | Disks |
| --- | --- | --- | --- |
| ![Compact overview](screenshots/compact-0-en.png) | ![Compact processes](screenshots/compact-1-en.png) | ![Compact ports](screenshots/compact-2-en.png) | ![Compact disks](screenshots/compact-3-en.png) |

</details>

The screenshots use [sample data](test/browser.mjs). The panel follows Codeg's language and light or dark mode. It bundles Roboto Mono locally for numbers and uses system fonts for labels.

## Permissions and coverage

- The Node.js extension runs as the operating system account running the Codeg backend. That account determines which processes, listening TCP ports and folders are visible and which processes it can stop.
- The process list combines the top 60 by CPU, the top 60 by memory and processes with listening ports. Duplicates are removed. The system-wide count can be higher than the number of rows.
- The extension rechecks the PID and start time before sending a stop request. It protects PID 1, itself and its identified ancestors. The panel asks for confirmation before either stop action.

## Platform compatibility

The extension collects data on the machine running the Codeg backend. It uses `/proc` on Linux, Windows PowerShell on Windows and system utilities on macOS.

| Environment | Test results |
| --- | --- |
| Windows 10 · Codeg desktop app installed locally | A user confirmed the extension works in this setup. Individual features have not all been verified. |
| Linux | Resource sampling, TCP port ownership, normal stops and force-stops passed testing. |
| Windows Server 2022 and 2025 · GitHub-hosted runners | Sampling worked when v1.0.0 ran independently. With Codeg Server 0.62.0, panel requests for monitoring data timed out after about 20 seconds. [Test logs](https://github.com/5anghe/codeg-system-monitor/actions/runs/52953819773) |
| Windows 11 and macOS | On-device testing is pending. |

## Build and release

For development, install Node.js and put [`codeg-cli`](https://github.com/spacering-net/codeg/releases) on `PATH`. Run these commands from a checkout of `main`.

```sh
npm ci
npm run typecheck
npm test
npx playwright-core install --only-shell chromium
npm run test:ui
npm run validate
npm run pack
```

Both test commands rebuild `dist/`. `npm test` checks the extension runtime, including Linux stop requests against disposable child processes. Browser tests use a simulated Codeg frame. Set `CHROMIUM_PATH` to use an existing browser. To regenerate the screenshots, run `SHOTS=screenshots npm run test:ui` with a Chinese font such as Noto Sans CJK installed.

For local development, run `npm run build` and then `npm run dev`. The [workflow](.github/workflows/build.yml) checks pull requests and pushes to `main`. Passing `main` builds update the installable `dist` branch.

To publish, update `version` in `codeg-extension.json`, `package.json` and `package-lock.json`. Add optional notes in `docs/releases/vX.Y.Z.md`. Once the changes pass on `main`, tag that source commit `release-vX.Y.Z` and push the tag. Actions creates `vX.Y.Z` on the tested package commit so the Harness importer can read the built files at the tag root. The GitHub Release includes `codeg-extension.zip`, its SHA-256 checksum and a link to the source commit.

## Credits

Adapted from [Kettu System Monitor 1.1.0](https://github.com/KettuAI/plugins/tree/6798fe102e74fc0433877b8ed2a28a749c0a8f3f/system-monitor), copyright © 2026 Kettu, using the [Codeg extension SDK](https://github.com/spacering-net/codeg-extension-sdk). See the [MIT license](LICENSE) and [third-party notices](THIRD-PARTY-NOTICES.md).
