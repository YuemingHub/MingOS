# mingos.cn 发布记录 · 2026-12-24（Issue #190 封面修复）

- 发布对象：`YuemingHub/MingOS/website` → `https://mingos.cn/`
- 源提交：`ad4391f`（main，PR #52）
- 变更范围：只替换事业片封面 `website/public/media/films/career-poster.jpg`
- 首页产物：20,808 B，sha256 `7ad058a4867b…`（**未变**）
- 部署方式：完整备份站点目录后，只替换 `media/films/career-poster.jpg`；nginx 未改，未 reload、未 restart
- 状态：`DEPLOYED / PUBLIC_RENDER_VERIFIED / REAL_TESTS_PENDING`

## 1. 为什么改

本人反馈：线上影片封面里「从真实家庭出发」的片名被中央圆形播放按钮压住，左右文字还被裁掉。

## 2. 根因

- 旧封面是影片片头标题卡的一帧，画面本身烧录着片名、栏目名与说明文字。
- 封面容器是 16:9，旧图约 2.02:1，`object-fit` 裁掉了左右。
- 弹窗里使用视频原生控件，暂停状态 Chrome 显示的中央播放按钮压在烧录文字上。
- 线上当时提供的封面 sha256 为 `1303ffde36d2…`，可复现；不是缓存或布局代码问题。

## 3. 改了什么

- 事业片封面换成同一部片 75 s 处的夜景树画面：1440×810（16:9）、无文字，sha256 `07ac0496…`。
- 首页 HTML、CSS、内联脚本未改；首页字节与哈希保持不变。
- 未动 `/gui/`、`/api/`、`/health`、`/ming/` 转向、`/foundation`、字体与备案。
- 未重剪原片：点开播放后，影片自身的片头标题仍在。

## 4. 生产验证（2026-12-24）

- `/` 200，20,808 B，sha256 `7ad058a4867b…`，与上线前一致；
- `/media/films/career-poster.jpg` 200，`image/jpeg`，99,194 B，sha256 `07ac0496…`；Range 请求 206；
- `/foundation/` 200，11,695 B，sha256 `3ed22705…`，与上线前逐字节一致；
- `/404.html` 返回 404，4,009 B，与导出文件逐字节一致；
- 真实 Chrome（1440 / 390 / 320）：打开事业片弹窗，封面为无字树画面，原生播放按钮不再压住任何片名；播放 1920×1080 正常，`currentTime` 递增；关闭暂停、焦点归还、打开 Family 片时事业片关闭；Family 片 1080×1920 播放正常；
- 两站页面与元数据中无涉及孩子的「他」指代；页面无内部标注词；无 console error、无失败请求；1440 / 390 / 320 无横向溢出；
- 相邻入口 `ymai.me/`、`ymai.me/gui/`、`ymai.love/`、`ymai.fun/`、`api.ymai.fun/healthz` 均 200。

## 5. 回滚点

- 发布前已完整备份旧站点目录（服务器内部备份，不写入本仓）。
- 回滚只需把备份里的 `media/films/career-poster.jpg`（sha256 `1303ffde36d2…`）还原到站点根同名路径；首页本来就未变，无需动其他文件。
- 本次没有 nginx 配置变更，无需 reload。

## 6. 仍未验证

- 陌生人试读、屏幕阅读器、iPhone / Android 真机未执行。
- 影片自身的片头标题与文字未改；本次只改网页封面。
- 竖屏 Family 片封面仍使用该片自己的标题帧（片名在顶部、原生按钮居中，不压字），是否更换需本人另行决定。
