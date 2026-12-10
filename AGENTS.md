# flip-boo (Flip-Boo · 幼儿园到高中英语分级学)

## 项目定位
- 面向 iPad Safari 与鸿蒙平板的儿童及 K12 英语分级学习离线 PWA 应用。
- 技术栈：React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + `vite-plugin-pwa` + Vitest + `oxlint`。

## 目录结构
- `src/`：前端源码（`components/`、`data/`、`lib/`、`assets/`、`App.tsx`、`main.tsx`）
- `src/data/prekThemes.ts` & `src/components/illustrations/`：Pre-K（100 词）主题词库与自定义 SVG 插画
- `public/vocab/`：`catalog.json` 与 `units/*.json`（K12 懒加载词库）
- `public/audio/`：`prek/`（预缓存）与 `k12/`（运行时缓存）MP3 音频
- `scripts/generate-audio.py`：基于 `edge-tts` 生成单词发音音频
- `.github/workflows/deploy.yml`：推送 `main` 后自动执行 `test -> lint -> build -> SSH/tar 部署 dist/`

## 常用命令
- 本地开发：`npm install && npm run dev -- --host`
- 单元测试：`npm test`（Vitest）
- 代码检查：`npm run lint`（`oxlint`，配置见 `.oxlintrc.json`）
- 生产构建：`npm run build`（`tsc -b && vite build`）
- 生成音频：`pip install edge-tts && python scripts/generate-audio.py`

## 本项目约定与注意事项
- **构建门禁**：每次提交前必须确保 `npm test`、`npm run lint`、`npm run build` 全部通过（CI 会强制校验）。
- **PWA 缓存策略**：Pre-K 资源走预缓存，K12 单元 JSON 与音频走运行时缓存；新增词库或音频路径时注意与 `vite.config.ts` 中的 PWA 缓存规则保持一致。
- **移动端适配**：主要目标设备为 iPad Safari 与平板横竖屏触控，改 UI 时注意触控热区、音频自动播放限制（需用户手势触发）及离线可用性。
- **部署安全**：服务器信息全走 GitHub Secrets（`SERVER_HOST` / `SERVER_USER` / `SERVER_SSH_KEY` / `SERVER_DEPLOY_PATH`），严禁写入仓库。
