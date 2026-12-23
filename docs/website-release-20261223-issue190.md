# mingos.cn 发布记录 · 2026-12-23（Issue #190）

- 发布对象：`YuemingHub/MingOS/website` → `https://mingos.cn/`
- 源提交：`2f359c4`（main，PR #50，Issue #190）
- 构建：Next.js 16.3.4 静态导出 + `tools/strip-runtime.mjs` 剥除运行时 JS
- 发布产物 `index.html`：20,808 B，sha256 `7ad058a4867b…`
- 部署方式：静态产物整体替换；nginx 配置未改，未 reload、未 restart
- 状态：`DEPLOYED / PUBLIC_RENDER_VERIFIED / REAL_TESTS_PENDING`

## 1. 这次发布包含什么

- 首屏短句下加轻量入口「看事业短片 · 从真实家庭出发」。
- 三种关系卡下加「在一个家里，这意味着什么？」+「看家明短片」+「进入家庭空间」。
- 两部影片用原生 `<dialog>`：打开时才赋 `src`；ESC / 关闭按钮 / 遮罩可退出；关闭即暂停；焦点归还；同页互斥；失败提示与文字摘要。
- 无脚本时保留备用播放区；`dialog` 不可用的浏览器同样可用。
- 按本人反馈去掉片种、时长、字幕说明与脚本解释；弹窗栏只留片名与关闭。
- 影片改用 `/media/films/`：封面随构建；两部 MP4 作为发布输入复制到站点根 `media/films/`，不进入 Git。
- 自我空间链接纠正为 `https://ymai.me/gui/`；页尾加「认识月明 · ymai.me」。

## 2. 未改

- `/gui/`、`/api/`、`/health`、`/ming/` 转向、`/foundation`、标题字体与备案。
- `/foundation` 与 404 页面归一化后与发布前基线一致（仅 CSS 内容哈希变化）。
- 静态产物仍为 0 个运行时 JS（`out/_next` 下无 `.js`），仍只有两段内联脚本。

## 3. 生产验证（2026-12-23）

### 3.1 HTTP 与资源

- `/` 200，字节与本次构建 `index.html` 一致（20,808 B，`7ad058a4867b…`）；
- `/foundation/` 200，归一化后与发布前基线 diff 为 0；
- `/404.html` 404（预期），归一化后与基线 diff 为 0；
- `/sitemap.xml`、`/robots.txt`、`/icon.svg`、`/MingOS-Serif.woff2` 200；
- `/media/films/career-poster.jpg`、`family-poster.jpg` 200；
- 两部 MP4 200，`Content-Type: video/mp4`，`Accept-Ranges: bytes`，Range 请求 206。

### 3.2 浏览器与影片

真实 Chrome（桌面，模拟 1440 / 390 / 320）：

- 标题、H1、两个入口文字与两个弹窗均正常；页面无内部标注词；
- 首屏 `mp4` 请求 0；打开弹窗后才请求影片；
- 横屏片 1920×1080，`currentTime` 递增；关闭后 `paused=true` 且焦点回到触发入口；
- 竖屏片 1080×1920，`currentTime` 递增；打开第二部时第一部已关闭并暂停；
- 1440 / 390 / 320 均 `scrollWidth == clientWidth`，无横向溢出；
- 控制台无 error，无失败请求。

### 3.3 影片文件

| 文件 | 字节 | sha256 |
|---|---:|---|
| `media/films/career-film.mp4` | 35,257,145 | `5f7f64f66fc3…` |
| `media/films/family-film.mp4` | 39,393,497 | `8ba839db0b9f…` |
| `media/films/career-poster.jpg` | 65,463 | `1303ffde36d2…` |
| `media/films/family-poster.jpg` | 47,938 | `887f4ed0e6df…` |

### 3.4 相邻入口

`ymai.me/`、`ymai.me/gui/`、`ymai.love/`、`ymai.fun/`、`ymai.fun/ming/`、`api.ymai.fun/healthz` 均 200。

## 4. 回滚点

- 发布前已完整备份旧 docroot（服务器内部备份记录，不写入本仓）。
- 回滚：把备份目录整体还原到站点根（`rsync -a --delete <BACKUP>/ /var/www/mingos.cn/`），无需 nginx 配置变更或 reload。
- 旧目录中含旧版 `_next` 与全部原文件；回滚后 `/` 恢复为发布前 13,045 B 版本，并已 record 过发布前 index sha `7c27696c…`。
- 新发布目录保留现场；本次未删除任何服务器历史备份。

## 5. 仍未验证

- 陌生人试读、屏幕阅读器、iPhone / Android 真机未执行。
- 竖屏 Family 片仍无独立字幕轨，抽帧未见内嵌字幕。
- 影片画面里片源自带的文字仍在，网页层去掉的是站内叠加与页面标注。
