# 技术设计文档（Tech Design）：DsKnowledgeAide

> 状态：已随学科迁移（计算机组成原理 → 数据结构）更新 · 日期：2026-12-26

## 1. 设计目标与约束

- 纯静态前端 SPA：无后端、无登录、无云同步，可部署到任意静态托管（`base: './'` + HashRouter）。
- 核心业务逻辑可单测：算法收敛在 `src/core/` 纯函数中，不依赖 React / store。
- 内容与渲染安全：题库在加载边界做 Zod 校验；Markdown 渲染统一经 `rehype-sanitize` 清理；公式统一 KaTeX。
- 性能：首页同步首屏，其余路由页面与 Markdown/KaTeX 渲染按需懒加载；题库按章拆分独立 chunk。
- 本地持久化可迁移：`localStorage` 键 `dsknow:v1`，schema `version: 7`，备份兼容 v1–v6。

## 2. 技术选型

| 领域 | 选型 |
|---|---|
| 框架 / 构建 | React 18 + Vite 5 + TypeScript（strict） |
| 样式 | Tailwind CSS 3 + CSS 变量设计令牌（清爽学院风） |
| 路由 | react-router-dom（HashRouter） |
| 状态 | zustand + persist 中间件（单 store） |
| Markdown / 公式 | react-markdown + remark-gfm + remark-math + rehype-sanitize + rehype-katex + katex |
| 校验 | zod（题库 schema、备份导入、设置归一化） |
| 测试 | Vitest + @testing-library/react + jsdom |
| 工具脚本 | tsx 运行 `scripts/validate-bank.mjs`、`scripts/audit-bank.mjs` |

## 3. 整体架构

```
src/content/   章节、Schema、标签、关于页文案、题库 JSON、按章懒加载入口（Zod 校验）
src/core/      纯函数业务逻辑（判分 / 组卷 / 错题 / 统计 / 搜索 / 讲题 / 激励 / 复习队列 / 练习筛选 / 日期）
src/store/     Zustand 持久化 store（useAppStore.ts）
src/lib/       备份校验、重练会话恢复、格式化等工具
src/hooks/     派生选择器 hooks（useChapterStats / useOverview / useWeakChapters / useTopicTop）
src/components/ 通用组件（AppShell / QuestionCard / QuestionRunner / SubjectiveCard / LayeredHint / ExplanationPanel / MarkdownView 等）
src/pages/     路由页面组件
```

数据流：`bank JSON → content/index.ts（懒加载 + Zod 校验）→ core 纯函数 → store actions → pages/components`；所有派生统计实时从本机记录计算，不落盘。

## 4. 数据设计

### 4.1 章节与知识点

章节定义在 `src/content/chapters.ts`：

| id | 章节 | 知识点词表（`topics` 取值） |
|---|---|---|
| 1 | 绪论 | 数据结构基本概念、逻辑结构与存储结构、抽象数据类型、算法及其特性、时间复杂度、空间复杂度 |
| 2 | 线性表 | 线性表的定义、顺序表、单链表、双链表、循环链表、静态链表、顺序表与链表比较 |
| 3 | 栈和队列 | 栈、顺序栈、链栈、队列、循环队列、链队列、表达式求值、栈与递归、双端队列 |
| 4 | 串、数组与广义表 | 串的定义与存储、模式匹配、KMP算法、数组的存储、特殊矩阵压缩存储、稀疏矩阵、广义表 |
| 5 | 树与二叉树 | 树的基本概念、二叉树的性质、二叉树的存储结构、二叉树的遍历、线索二叉树、树与森林、哈夫曼树、并查集 |
| 6 | 图 | 图的基本概念、图的存储结构、深度优先搜索、广度优先搜索、最小生成树、最短路径、拓扑排序、关键路径 |
| 7 | 查找 | 顺序查找、折半查找、分块查找、二叉排序树、平衡二叉树、B树与B+树、哈希表、哈希冲突处理 |
| 8 | 排序 | 插入排序、希尔排序、冒泡排序、快速排序、简单选择排序、堆排序、归并排序、基数排序、排序算法比较、外部排序 |

### 4.2 题目 Schema（`src/content/schema.ts`，Zod）

```ts
QUESTION_TYPES = ['single', 'multiple', 'judge', 'fill', 'short', 'applied', 'algorithm', 'program']
SUBJECTIVE_TYPES = ['short', 'applied', 'algorithm', 'program']
DIFFICULTIES = ['basic', 'intermediate', 'challenge']
OPTION_KEYS = ['A', 'B', 'C', 'D', 'E', 'F']

interface Question {
  id: string;                 // ^ch[1-8]-\d{3}$ 且前缀与 chapterId 一致
  chapterId: number;          // 1..8
  type: QuestionType;
  difficulty: Difficulty;
  topics: string[];           // 1..3 个，取自 4.1 词表
  stem: string;               // Markdown + KaTeX，配图 ./images/q-xxxx.png
  options?: { key: OptionKey; text: string }[];   // 仅 single / multiple
  answer?: string | string[] | boolean;           // single: key；multiple: key[]；judge: boolean
  acceptedAnswers?: string[]; // 仅 fill（≥1），不写 answer
  answerDisplay?: string;     // 客观题必填；single 形如「C（逻辑结构）」，judge「对/错」，fill 各空以「；」连接
  referenceAnswer?: string;   // 仅主观题，Markdown
  hint?: string;              // 客观题必填，不剧透答案
  steps: string[];            // 客观题 ≥1；主观题可为 []
  analysis?: string;          // 完整解析
  pitfalls?: string[];        // 易错点
  aiDerived?: boolean;        // 原始资料标注「AI推导」的题
}
```

联动规则：主观题不得有 `options`/`answer`/`acceptedAnswers`/`answerDisplay`，必须有 `referenceAnswer`；客观题不得有 `referenceAnswer`，必须有 `answerDisplay` 且 `steps` ≥1；single 的 `answer` 必须是存在的选项 key；multiple 为 ≥2 个不重复 key；judge 为 boolean；fill 必须有 `acceptedAnswers`。

### 4.3 题库文件与加载

- 题库：`src/content/bank/ch1..8.json`，共 1065 题；`id` 按章内顺序重排为 `chN-001…`（章内题型顺序：single → multiple → judge → fill → short → applied → algorithm → program）。
- 加载：`src/content/index.ts` 用 `import.meta.glob('./bank/ch*.json')` 建立按章 loader，`loadChapter` / `loadAllQuestions` 懒加载并逐章 Zod 校验；`QUESTIONS` 为已加载题目的聚合数组；重复 id / 校验失败在 DEV 下抛错。
- 配图：`public/images/q-<sha1 前 12 位>.<ext>`（67 张），题库内以 `./images/...` 引用，Vite `base: './'` 下随站点目录解析。
- 审计：`scripts/audit-bank.mjs` 检查 KaTeX 解析（忽略代码块与行内代码中的 `$`）、未配对 `$`、占位词、客观题 hint 必填、单选 answerDisplay 与 hint 剧透、解析答案字母引用一致性、判断题解析结论（最后一句「因此该说法正确/错误」）、题干 + 选项联合判重。

### 4.4 本地持久化数据（key `dsknow:v1`，version 7）

```ts
interface PersistedState {
  version: 7;
  answerLog: { questionId: string; chapterId: number; correct: boolean;
               source: 'practice' | 'exam' | 'mistake-retry' | 'favorite-retry'; ts: number }[]; // 上限 5000
  mistakes: Record<string, {
    wrongCount: number; streak: 0 | 1; firstWrongAt: number; lastWrongAt: number;
    manual?: boolean;
    reason?: 'concept' | 'calculate' | 'read' | 'memory' | 'other';
    note?: string;            // ≤200 字纯文本
  }>;
  favorites: string[];
  subjectiveViewed: Record<string, number>;   // 主观题看答案时间（仅进度）
  fillSubmitted: Record<string, number>;      // 填空题提交时间（仅进度）
  activePractice: ActivePracticeSession | null;
  activeRetry: ActiveRetrySession | null;
  activeExam: ExamSession | null;
  examRecords: ExamRecord[];
  settings: { dailyGoal: 10 | 20 | 30 | 50 }; // 默认 20
}

interface SessionProgress {
  index: number;
  phase: 'running' | 'summary';
  attempts: Record<string, { userAnswer: string | string[] | boolean; correct: boolean | null; mastered?: boolean }>;
  viewedIds: Record<string, boolean>;
  selfMastered: Record<string, boolean>;
}

interface ActivePracticeSession extends SessionProgress {
  chapterId: number;
  order: 'sequential' | 'random';
  typeFilter: 'all' | QuestionType;
  questionIds: string[];
  startedAt: number; updatedAt: number;
}

interface ActiveRetrySession extends SessionProgress {
  kind: 'mistake-retry' | 'favorite-retry' | 'daily-review' | 'weak-review';
  chapterId: number | null;
  filterKey?: string;
  questionIds: string[];
  startedAt: number; updatedAt: number;
}

interface ExamSession {
  id: string; chapterIds: number[]; questionIds: string[]; durationSec: number;
  startedAt: number; answers: Record<string, string | string[] | boolean>; marked: string[]; status: 'active';
}

interface ExamRecord {
  id: string; submittedAt: number; durationSec: number; usedSec: number;
  chapterIds: number[]; questionIds: string[];
  answers: Record<string, string | string[] | boolean>;
  results: { questionId: string; correct: boolean; userAnswer: string | string[] | boolean }[];
  correctCount: number; totalCount: number;
}
```

- `persist` 的 `migrate` 兼容 v1–v6，`normalizeSettings` 校验每日目标（非法回退 20）。
- 备份 `BACKUP_VERSION = 7`：`parseBackup` 兼容 v1–v6 并升级；限制文件 ≤2 MB（UTF-8 字节），集合上限 `answerLog` ≤5000、其余 ≤1000。
- 不持久化派生态（正确率、进度、复习队列、薄弱章等）。

## 5. 核心业务逻辑（`src/core/`，均配单测）

| 模块 | 职责与口径 |
|---|---|
| `grading.ts` | 自动判分（single / multiple / judge）；fill 与主观题不判分；多选全对才得分 |
| `assembleExam.ts` | 按章节配额最大余数法随机组卷，仅抽自动判分题与填空题 |
| `examHistory.ts` | 考试记录摘要与排序 |
| `mistakeBook.ts` | 错题状态机：答错收录并累加、连对 2 次移出、再错归零；手动加入 / 移出 |
| `stats.ts` | 总览、近 7 天趋势、题型正确率、章节统计、知识点错误 Top（≥3 次取前 10）、薄弱章节（≥5 次且正确率 <60%） |
| `tutor.ts` | `TutorProvider` 接口与 `RuleTutorProvider`（分层提示读取 hint / steps / answerDisplay + analysis / pitfalls） |
| `motivation.ts` | 北京时间自然日去重有效刷题、每日目标、连续 / 最长打卡、近 7 天、17 个派生成就 |
| `reviewQueue.ts` | 每日 15 题稳定队列（错题巩固 → 薄弱章 ≤6 → 收藏 ≤3 → 待练新题 → 稳定随机补齐）与薄弱章专项（错题优先 ≤15） |
| `practiceFilter.ts` | 练习范围口径：全部 / 未做 / 错题 / 收藏（自动判分看 `answerLog`、填空看 `fillSubmitted`、主观题看 `subjectiveViewed`、错题看 `mistakes`、收藏看 `favorites`） |
| `searchQuestions.ts` | 多词 AND 搜索（题号 / 题干 / 知识点 / 选项，主字段优先）与知识点聚合 |
| `date.ts` | 北京时间日键、加减天、周起点 |

## 6. 路由与页面/组件

路由见 PRD 第 3 节。关键组件：

- `AppShell`：顶部导航（首页 / 章节练习 / 今日复习不占导航 / 错题本 / 收藏 / 学习报告 / 刷题激励 / 关于；`<lg` 折叠汉堡菜单）。
- `QuestionRunner`：通用答题流（题序、作答、上一题 / 下一题、小结、答题卡跳题、快捷键），被章节练习 / 重练 / 今日复习复用。
- `QuestionCard` + `AnswerInput`：客观题题干与作答（单选 / 多选 / 判断 / 填空）。
- `SubjectiveCard`：主观题题干 + 显示 / 收起参考答案 + 手动错题与收藏 + AI 推导徽标。
- `LayeredHint`：思路提示 → 关键步骤（逐条揭示）→ 完整答案 → 易错点。
- `ExplanationPanel`：判分 / 对照结果条 + 分层提示 + 收藏。
- `MarkdownView`：react-markdown + remark-gfm + remark-math + rehype-sanitize + rehype-katex。
- `ExamAnswerCard`、`CountdownTimer`、`StatBar`、`EmptyState`、`ConfirmDialog`、`Badge`、`FavoriteButton`。

## 7. 状态管理（`src/store/useAppStore.ts`）

- 答题：`submitAnswer` → `judge` → 写 `answerLog`，错则 `recordWrong`，错题重练答对则 `recordRetryCorrect`。
- 收藏：`toggleFavorite` / `removeFavorite`。
- 错题：`removeMistake` / `restoreMistake` / `addManualMistake` / `setMistakeMeta`。
- 进度：`markFillSubmitted` / `markSubjectiveViewed`。
- 会话：`startPractice` / `setPracticePosition` / `recordPracticeAttempt` / `markPracticeViewed` / `markPracticeMastered` / `restartPractice` / `clearPractice`；`startRetry` / `setRetryPosition` / `recordRetryAttempt` / `markRetryViewed` / `markRetryMastered` / `restartRetry` / `clearRetry`。
- 考试：`startExam` / `setExamAnswer` / `toggleMark` / `submitExam` / `abandonExam`（先写 `examRecords` 再清 `activeExam`）。
- 设置与数据：`updateSettings` / `clearAllData` / `importBackup`。

## 8. 视觉系统（清爽学院风）

| 令牌 | 值 | 用途 |
|---|---|---|
| `--bg` | `#F4F7FB` | 页面底色 |
| `--surface` | `#FFFFFF` | 卡片 / 面板 |
| `--primary` / `--primary-soft` | `#2456C8` / `#E8EFFC` | 主按钮、导航激活、选中浅底 |
| `--success` / `--success-soft` | `#15803D` / `#E8F7EE` | 答对、已掌握 |
| `--danger` / `--danger-soft` | `#C62828` / `#FDECEC` | 答错、倒计时告急 |
| `--warning` / `--warning-soft` | `#B45309` / `#FEF3C7` | 待巩固、提示 |
| `--text` / `--text-secondary` | `#0F172A` / `#5B6B82` | 正文 / 辅助文字 |
| `--border` | `#E2E8F0` | 描边、分割线 |

字体 `"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif`；卡片圆角 12px、按钮 8px；题干 17px/1.8；导航高 60px 吸顶；间距 4px 基准；状态色仅用于判分与状态标签。

## 9. 目录结构

```
docs/                 research.md / PRD.md / tech-design.md / share-outline.md
raw/                  原始题库 Markdown（只读源数据）
public/images/        67 张题目配图
scripts/              validate-bank.mjs / audit-bank.mjs
src/content/          chapters.ts / schema.ts / labels.ts / about.ts / index.ts / bank/ch1..8.json
src/core/             grading / assembleExam / examHistory / mistakeBook / searchQuestions / stats / tutor / motivation / reviewQueue / practiceFilter / date
src/store/            useAppStore.ts
src/components/       通用组件
src/pages/            路由页面
src/hooks/ src/lib/   派生 hooks 与工具
src/test/             测试 setup 与测试辅助
```

## 10. 测试与验收策略

- `npm run test`：121 条 Vitest 测试（27 个文件），覆盖 core 纯函数、组件交互（QuestionRunner / SubjectiveCard / LayeredHint / MarkdownView 等）与页面（HomePage / PracticePage / QuestionSearchPage / MistakeBookPage / ReviewPage / MotivationPage / AboutPage / AppShell / App 等）。
- `npm run validate:bank`：Zod 校验 1065 题并输出各章题量 / 题型 / 难度 / 知识点分布。
- `npm run audit:bank`：公式、答案引用、提示、占位词、判断题结论与重复题干审计。
- `npm run build`：`tsc --noEmit` + Vite 生产构建。
- `npm run verify`：上述四项按序执行；CI（`.github/workflows/ci.yml`）在 push / PR 到 main 时运行。

## 11. 部署方案

- `npm run build` 输出 `dist/`（含 `dist/images/`）；`base: './'` + HashRouter，无需服务端重写规则。
- 可部署到任意静态托管 / TRAE 网点；未执行 git push。

## 12. 决策记录

- 学科迁移：题库、章节、品牌、关于页、文案、文档全部改为数据结构主题；localStorage 键 `dsknow:v1`；包名 `dsknowledgeaide`。
- 移除评论区与排行榜（含 `supabase/`、`dev/`、`commentsApi`、`commentsRules`、`LeaderboardPanel`、相关测试与依赖清理）。
- 题型移除 `calc`，新增 `applied` / `algorithm` / `program`；`SUBJECTIVE_TYPES` 为后四类。
- 题库字段由 AI 分批补全（`topics` / `difficulty` / `hint` / `steps` / `analysis` / `pitfalls`），`answerDisplay` 由构建脚本按答案生成；答案以 `raw/` 为准。
- 审计脚本判重改为「题干 + 选项」联合签名，避免通用题干（如「以下说法正确的是」）误报；审计公式检查忽略代码块与行内代码中的 `$`。
- 配图下载到 `public/images/`，不依赖外链图床。
