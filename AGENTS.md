# AGENTS.md — DsKnowledgeAide 开发规则

本文件是 AI 编码代理在本仓库工作的行为准则。开始任何编码前，先读 `docs/` 下文档：

- `docs/research.md` — 需求研究与设计取舍
- `docs/PRD.md` — 产品需求文档（功能、页面、验收标准）
- `docs/tech-design.md` — 技术设计（架构、数据模型、算法、部署）

文档与代码冲突时以文档为准；需要变更设计时先改文档并告知用户，再改代码。

## 1. 项目速览

- 定位：数据结构（严蔚敏《数据结构（C语言版）》，第 1–8 章）期末复习刷题 Web 应用。
- 形态：纯静态前端 SPA（桌面端优先 ≥1280px，并响应式适配手机 / 平板 ≥360px；中文界面，无登录、无后端、无云同步）。**不包含评论区、排行榜等任何社交 / 后端功能**。
- 技术栈：React 18 + Vite 5 + TypeScript（strict）+ Tailwind CSS + React Router（HashRouter）+ Zustand（persist）+ react-markdown/KaTeX + Zod + Vitest。
- 数据：学习数据与本地设置存浏览器 localStorage（key `dsknow:v1`，v7 含错题 `reason`/`note`、`activeRetry.filterKey` 与 `settings.dailyGoal`）；题库是打包进前端的 JSON（`src/content/bank/ch1..8.json`，共 1065 题）；题目配图在 `public/images/`，题库内以 `./images/q-xxxx.png` 引用。
- 智能体助手：讲题为规则版（`core/tutor.ts` 的 `RuleTutorProvider`），不接真实大模型。
- 刷题激励：本地打卡 / 连续天数 / 17 个成就徽章全部由 `core/motivation.ts` 从本机学习记录实时派生（不新增落盘字段，`settings` 除外），不参与任何联网上报。
- 复习与错题整理：每日复习队列 / 薄弱章专项由 `core/reviewQueue.ts` 从本机记录实时生成（同日稳定、不落盘题序，仅会话存 `activeRetry`）；错题错误原因与笔记存 `mistakes[questionId].reason/note`。

## 2. 常用命令

```bash
npm install            # 首次安装依赖
npm run dev            # 启动开发服务器（浏览器实点验证）
npm run build          # 生产构建（tsc --noEmit + vite build，输出 dist/，base:'./'）
npm run preview        # 本地预览构建产物
npm run test           # Vitest 单测 + 组件测试（一次性运行）
npm run validate:bank  # 校验题库 JSON + 输出每章题量/题型/难度分布
npm run audit:bank     # 审计 KaTeX 公式/答案引用/提示/占位模板/重复题干
npm run verify         # 依次运行 validate:bank、audit:bank、test、build
```

## 3. 目录与职责边界

```
docs/            需求研究、PRD、技术设计、分享大纲（只随设计变更更新）
raw/             用户提供的原始题库 Markdown（只读，禁止修改或删除）
public/images/   题目配图（本地化，禁止随意删除）
scripts/         validate-bank.mjs / audit-bank.mjs 工具脚本
src/content/     chapters.ts / schema.ts / labels.ts / about.ts / index.ts / bank/ch1..8.json
src/core/        纯函数业务逻辑（grading / assembleExam / examHistory / mistakeBook / searchQuestions / stats / tutor / motivation / reviewQueue / practiceFilter / date），不 import React 与 store
src/store/       Zustand store（useAppStore.ts）与派生选择器
src/components/  展示与交互组件（AppShell、QuestionCard、ExplanationPanel、LayeredHint、QuestionRunner、SubjectiveCard 等）
src/pages/       路由页面组件
src/hooks/       选择器 hooks
src/lib/         工具（备份校验、格式化等）
```

- 业务算法只写在 `src/core/`（纯函数、可单测）；组件与页面只负责展示和调用，不得就地实现判分/抽题/统计逻辑。
- 持久状态的修改只通过 `src/store` 的 actions 完成；组件不直接写 localStorage。
- 派生数据（正确率、进度、薄弱章、知识点榜、每日打卡、连续天数、成就）一律由 `core/stats.ts` / `core/motivation.ts` 从 `answerLog`/`mistakes`/`fillSubmitted`/`subjectiveViewed`/`examRecords` 实时计算，禁止冗余落盘；`settings` 只保存用户偏好（每日目标）。

## 4. 编码约定

- TypeScript 严格模式；不使用 `any`（确需时写 `unknown` + 窄化）。
- 目录内文件命名：组件/页面 PascalCase；工具与 core 模块 camelCase；常量 UPPER_SNAKE。
- 路由固定为 HashRouter；不得新增 PRD 外的导航入口。
- 样式只用 Tailwind 工具类 + 设计令牌（清爽学院风，色值见 tech-design）；不引入第三方 UI 组件库；状态色（绿/红/黄）只用于判分与状态标签。
- 响应式约定：移动端优先补 `sm:`/`md:`/`lg:` 类；桌面端 ≥1280px 布局保持不变，双栏（模拟考试答题卡）与横向导航在 `lg`（1024px）恢复，`<lg` 单列 + 汉堡菜单；宽表格用卡片内横向滚动；`<sm` 隐藏键盘快捷键提示、表单控件保持 16px 防 iOS 缩放；触控按钮不低于约 40px 高。
- 公式与上下标统一用 Markdown + `$...$` / `$$...$$`（KaTeX），题干/解析禁止内嵌原始 HTML；所有渲染走 `MarkdownView`。代码内容（含 `$` 字面量）必须放在代码块或行内代码中。
- 持久化：key `dsknow:v1`（当前数据结构 `version: 7`，含 `subjectiveViewed`、`fillSubmitted`、`activePractice`、`activeRetry`（4 种 `kind`：`mistake-retry` / `favorite-retry` / `daily-review` / `weak-review`，可选 `filterKey`）、错题可选 `reason`/`note`（纯文本 ≤200 字）与 `settings.dailyGoal`（10/20/30/50，默认 20））；任何字段结构变更必须 `version++` 并写 `migrate`；备份导入需兼容旧版（v1–v6），且限制文件 ≤2 MB（按 UTF-8 字节）与集合上限（`answerLog` ≤5000、其余集合 ≤1000），超限在解析前拒绝；`answerLog` 上限 5000 条滚动丢弃最旧。
- 只在系统边界做校验（题库加载、导入数据）；内部调用不写多余防御和 try/catch。
- 不写解释"代码在做什么"的注释；仅保留必要的一句式说明（如非显然约束、口径定义）。UI 文案用中文。
- 不添加 PRD 范围外的功能（账号、云同步、评论区 / 排行榜等社交后端、原生移动端 App/小程序、拍照搜题、主观题自动批改、真实 LLM 等）。主观题仅保留「显示参考答案 + 手动错题/收藏」形态。
- 刷题激励约定：有效刷题按北京时间自然日去重（自动判分题作答、填空提交、主观题看答案各计 1 道）；每日目标 10/20/30/50 默认 20；成就纯派生不落盘；所有数值仅在本机计算，不上传。
- 每日复习与错题笔记约定：`/review` 每日 15 题按「错题巩固 → 薄弱章节（≤6）→ 收藏回看（≤3）→ 待练新题 → 稳定随机补齐」去重生成，`/review?mode=weak` 仅在存在薄弱章节时出题且错题优先；题序用北京日期作稳定种子，同一天不变，跨天重算；会话存 `activeRetry`（`kind` 为 `daily-review` / `weak-review`），当天刷新恢复；`/review` 不新增导航入口，首页快捷入口无数据时置灰。错题原因限定 `concept` / `calculate` / `read` / `memory` / `other`（可选），笔记纯文本 ≤200 字，编辑只经 `setMistakeMeta` 且不改变连对/错误次数/手动标记；错题筛选为章节 + 原因 + 知识点组合，开始重练携带 `chapter` / `reason` / `topic` 参数并写入会话 `filterKey`。
- 练习范围、答题卡与路由懒加载：章节练习设置提供「练习范围」全部题目 / 未做 / 错题 / 收藏，与题型筛选叠加；口径统一走 `core/practiceFilter.ts`。`QuestionRunner` 提供可展开答题卡，供章节练习、重练与每日复习共用。首页 `HomePage` 同步加载，其余页面全部 `lazy`，`BankGate` 内用 `Suspense` 兜底；保持 Markdown/KaTeX 独立 chunk，不要重新打回主包。

## 5. 题库与录题规范

- 题目 JSON 必须通过 `src/content/schema.ts` 的 Zod 校验：`id` 形如 `ch{chapterId}-{三位序号}` 且全局唯一；`chapterId` ∈ 1–8；`type` ∈ single / multiple / judge / fill / short / applied / algorithm / program；`difficulty` ∈ basic / intermediate / challenge；`topics` ≥1（取自各章统一词表）。
- 题型字段联动：自动判分题（single / multiple / judge）`answerDisplay` 必填且与 `answer` 语义一致，`steps` ≥1；single 的 `answer` 是存在的选项 key；multiple 为 ≥2 个不重复 key；judge 为 boolean；fill 必须有 `acceptedAnswers`（≥1，作题库参考答案，不参与自动校验）与 `answerDisplay`、`steps` ≥1，不写 `answer`。主观题 `short`（简答）/ `applied`（应用题）/ `algorithm`（算法设计题）/ `program`（程序题）必填 `referenceAnswer`（Markdown 参考答案），不写 `options`/`answer`/`acceptedAnswers`/`answerDisplay`，`steps` 可为空数组；不参与自动判分与模拟组卷。
- 填空 / 主观题交互：填空题提交后不判对错，只列出「你的答案 / 内置答案」与解析，写入 `fillSubmitted` 计入进度，不计正确率、知识点 Top 与薄弱判定，不自动进错题本；填空 / 主观题都可手动「加入/移出错题本」与收藏，错题本显示「手动加入」，重练里点「我已掌握，移出错题本」直接移出。主观题在章节练习/收藏重练/错题重练中提供「显示答案/收起答案」，首次显示答案写入 `subjectiveViewed`。
- 模拟考试包含自动判分题与填空题（主观题不参与组卷）；交卷后仅自动判分题计分并自动收录错题，填空题单列对照内置答案、不计分，已作答填空写入 `fillSubmitted`。
- 解析字段分工：`hint`（思路提示，不剧透答案，客观题必填）/ `steps`（关键步骤，每条一步，客观题必填、主观题可为空）/ `analysis`（完整解答补充，可选）/ `pitfalls`（易错点数组，可选）；主观题参考答案写在 `referenceAnswer`；原始资料标注「AI 推导」的题目必须写 `aiDerived: true`，题目卡片会显示「AI 推导答案，仅供参考」。
- 录题来源：优先从 `raw/` 原始资料整理；答案以 `raw/` 为准，不得凭空编造与教材不符的答案；`raw/` 答案与教材口径冲突时按教材校正并在解析/交付说明中标注；答案有疑问时在交付说明里标出请用户核对。原卷无答案的题目可由 AI 推导答案后录入，但所有此类题目必须 `aiDerived: true`，依赖缺失插图且无法独立作答的题目不录。
- 每次新增/修改 `bank/*.json` 后必须运行 `npm run validate:bank`、`npm run audit:bank` 与 `npm run test`，并在浏览器抽查公式渲染与判分。
- 知识点（`topics`）命名保持统一措辞（词表见 `docs/tech-design.md`），同章同一考点不写多种叫法；每章题量分布输出给用户核对。
- 配图统一放在 `public/images/`，题库内用 `./images/xxx.png` 引用，不引用外链图床。

## 6. 验收对照

| 编号 | 验收项 | 状态 |
| --- | --- | --- |
| A1 | 题库加载与公式渲染（1065 题、67 张本地配图） | ✅ |
| A2 | 章节练习（顺序 / 随机、题型与范围筛选、答题卡跳题、即时判分、填空对照、主观题看答案、续答恢复） | ✅ |
| A3 | 分层提示（思路 → 步骤 → 答案 → 易错点）与主观题参考答案 | ✅ |
| A4 | 模拟组卷（章节配额、题量时长、题量不足提示） | ✅ |
| A5 | 模拟考试（倒计时、答题卡、交卷确认、自动交卷、刷新恢复、历史考试） | ✅ |
| A6 | 结果页（得分、用时、章节正确率、逐题回顾、填空单列） | ✅ |
| A7 | 收藏与收藏重练续答 | ✅ |
| A8 | 错题本状态机、手动增删、重练续答 | ✅ |
| A9 | 学习报告（趋势、题型正确率、章节进度、知识点 Top、薄弱章节） | ✅ |
| A10 | 本地持久化（`dsknow:v1`）、清空数据与旧版备份导入（v1–v6，导出 v7） | ✅ |
| A11 | 视觉与布局（1280px / 768px / 390px / 375px / 360px 响应式，汉堡菜单导航） | ✅ |
| A12 | 关于页（数据结构主题） | ✅ |
| A13 | 题目搜索与知识点筛选 | ✅ |
| A14 | 刷题激励：本地打卡、每日目标、连续打卡、近 7 天与 17 个派生成就 | ✅ |
| A15 | 每日复习队列（15 题稳定清单 / 当天续答 / 薄弱章专项）与首页一键专项入口 | ✅ |
| A16 | 错题错误原因与笔记（编辑 / 清空）、章节 + 原因 + 知识点组合筛选与带参重练 | ✅ |

详细验收口径见 [docs/PRD.md](docs/PRD.md)。

## 7. 每步验证清单（必须执行并留下证据）

1. `npm run test` 全绿（判分、组卷、错题状态机、统计口径、激励口径、题库 schema 各有单测）。
2. `npm run validate:bank` 与 `npm run audit:bank` 通过，并记录每章题量。
3. `npm run build` 成功，无 TS 报错；关注首包体积（JS gzip 目标 <300KB）。
4. 浏览器实点：启动 `npm run dev`，用内置浏览器真实点击走通主流程与边界（答对/答错、多选少选、填空不判分并对照内置答案、刷新恢复考试、空状态、清空数据）。类型检查和单测通过不等于功能可用。
5. `git status` / `git diff` 自查：无 `node_modules`、`dist`、`.env.local`、调试残留、`raw/` 改动。
6. 向用户汇报时给出：改了什么、验证证据（测试/实点结果）、遗留问题，一段话以内。

## 8. 禁止事项

- 禁止修改或删除 `raw/` 中的原始题库资料。
- 禁止提交 `node_modules/`、`dist/`、`.env`、`.env.local` 或任何密钥。
- 禁止擅自扩大范围（后端 / 账号 / 云同步 / 评论区 / 排行榜 / 原生移动端 App 等）。
- 禁止提交半成品或留 `TODO` 占位功能；未完成就明说未完成。
- 禁止在未告知用户的情况下更改 PRD 验收口径（如错题连对次数、薄弱阈值、默认组卷参数）。
- 禁止用正则/手写解析处理 Markdown/公式，统一走 `MarkdownView` 的插件链。

## 9. 协作约定

- 用户负责产品决策、验收与资料提供；AI 负责实现、测试与文档同步。范围/技术选型的决定以 `docs/` 为准。
- 沟通与文档统一用中文；先给结论再给依据，改动引用文件路径与行号。

## 10. 当前进度

- 已完成学科迁移：原「计算机组成原理刷题助手」整体迁移为「数据结构刷题助手」。
  - 题库：`raw/` 3 个 Markdown 文件（1065 题）解析为 `src/content/bank/ch1..8.json`；题型调整为 single / multiple / judge / fill / short / applied / algorithm / program（移除 calc）；每题补全 `topics` / `difficulty` / `hint` / `steps` / `analysis` / `pitfalls` / `answerDisplay`，`aiDerived` 对应原始资料标注的 71 题；答案以 `raw/` 为准。
  - 配图：67 张外链图（超星图床 58 + 对分易 9）下载到 `public/images/`，题库内改为 `./images/q-xxxx.png`。
  - 移除：评论区（页面 / 组件 / API / 规则审核 / 测试）、每周匿名排行榜、Supabase 迁移与 Edge Function、本地 fake 后端、相关环境变量与脚本、旧截图与旧部署元数据。
  - 品牌与文案：站点名「数据结构刷题助手」、8 章数据结构章节、关于页、学习报告/错题本/组卷/首页等文案、README / AGENTS / docs 全部改为数据结构主题；localStorage key 改为 `dsknow:v1`；包名改为 `dsknowledgeaide`。
  - 验证：`npm run validate:bank`（1065 题）、`npm run audit:bank`（2331 处 KaTeX 公式通过）、`npm run test`（121 条通过）、`npm run build` 通过；未执行 git push。
