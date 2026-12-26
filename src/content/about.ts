export interface AboutCredit {
  name: string;
  role: string;
  note: string;
}

export interface FriendLink {
  name: string;
  url: string;
  tag: string;
  desc: string;
}

export interface QuoteItem {
  text: string;
  tag: string;
}

export interface FunnyStory {
  title: string;
  body: string;
  punchline: string;
}

export interface TechHighlight {
  label: string;
  value: string;
}

export interface FunFact {
  tag: string;
  text: string;
}

export interface GlossaryJoke {
  term: string;
  serious: string;
  joke: string;
}

export interface PersonaOption {
  text: string;
  persona: number;
}

export interface PersonaQuestion {
  question: string;
  options: PersonaOption[];
}

export interface Persona {
  name: string;
  subtitle: string;
  desc: string;
  tip: string;
}

export const ABOUT_INTRO = [
  '数据结构刷题助手源于期末复习时的一个朴素想法：教材很厚、PPT 很多、题目很散，但真正需要的，是一个打开就能刷、错了能看懂、薄弱点能被记住的地方。',
  '于是我们把绪论到排序 8 章的高频考点整理成题库，配上分层提示、自动判分、对照答案、错题本、收藏与学习报告，并坚持纯前端、免登录、数据只留在本机。',
  '它不保证让你一夜之间爱上数据结构，但至少希望你在复习时少翻几次书、少踩几个坑，顺便在某个画对指针的瞬间获得一点点成就感。',
];

export const CREATORS: AboutCredit[] = [
  {
    name: '吸吸脆筒',
    role: '创作者 / 产品与内容统筹',
    note: '提出需求、整理原始资料、把关题库答案与最终验收体验。',
  },
  {
    name: 'Qoder AI 编程助手',
    role: '开发协作 / 测试与部署支持',
    note: '负责编码实现、自动化测试、题库审计与线上发布。',
  },
];

export const TESTER_TRIBUTES: AboutCredit[] = [
  {
    name: '贺小光',
    role: '测试人员 / 特别致谢',
    note: '参与试做与体验反馈，帮我们发现了不少细节问题。',
  },
  {
    name: '逐题试做组',
    role: '全体参与试做的同学',
    note: '一题一题点过去，帮我们抓出题干、答案与解析里的细节问题。',
  },
  {
    name: '资料后援团',
    role: '提供原始资料与修订建议的伙伴',
    note: '让题库覆盖第 1–8 章的高频考点与典型题型。',
  },
  {
    name: '体验反馈组',
    role: '每一位留下建议的使用者',
    note: '从界面文案到错题口径，每一条反馈都让这里更顺手。',
  },
];

export const MOTIVATIONAL_QUOTES: QuoteItem[] = [
  { text: '链表可以断，复习的节奏别断。', tag: '线性表' },
  { text: '栈是后进先出，努力却会慢慢累积。', tag: '栈和队列' },
  { text: '二叉树可以不平衡，心态要尽量平衡。', tag: '树与二叉树' },
  { text: '图里最短路径要慢慢找，复习也没有一步到位的捷径。', tag: '图' },
  { text: '折半查找每次砍一半，焦虑也可以每次少一半。', tag: '查找' },
  { text: '哈希冲突可以解决，今天的计划别冲突。', tag: '查找' },
  { text: '快排最坏是 O(n²)，但坚持复习的回报不会退化。', tag: '排序' },
  { text: '递归要有出口，熬夜也要有尽头。', tag: '栈和队列' },
  { text: '空间可以复用，时间别浪费。', tag: '绪论' },
  { text: '每多弄懂一道题，考场上就少一次“我好像见过”。', tag: '期末打气' },
];

export const CHEER_LINES = [
  '先坐下，把第一道题读完，你就已经赢了拖延。',
  '不会的题不是敌人，是提前来报信的考点。',
  '今天弄懂一个知识点，明天就少一次“我好像见过”。',
  '错题本不是黑历史，是你的私人命题老师。',
  '画指针慢一点没关系，思路对就已经走完一半。',
  '复习不是把书翻烂，是把几道题真正做透。',
  '累了就喝口水，回来继续和指针打交道。',
  '你现在多记的一条性质，考场上可能就多两分。',
];

export const FUNNY_STORIES: FunnyStory[] = [
  {
    title: '指针的自我介绍',
    body: '新结点 s 刚 malloc 出来，站在单链表门口自我介绍：“我的 next 为空，请问我该接在谁后面？”头结点翻了翻花名册：“你要插到第 i 个位置，得先找到第 i-1 个结点 p。”s 认真记下：先让 s->next 指向 p->next，再让 p->next 指向 s——顺序反了，后面的兄弟就全丢了。',
    punchline: '单链表插入：先连后断，别让指针提前失联。',
  },
  {
    title: '栈的食堂托盘',
    body: '食堂的托盘摞成一摞，阿姨只从最上面取，新洗好的也只会放到最上面。排在前面的同学小声问：“我先来的，怎么最后才拿到？”托盘淡淡地说：“这里是栈，后进先出；你要先走，得去隔壁队列排队。”',
    punchline: '栈是 LIFO：最后进来的，最先出去。',
  },
  {
    title: '奶茶店的循环队列',
    body: '奶茶店窗口排起了循环队列，队尾指针绕到了数组开头，队头还在后面。新来的顾客疑惑：“前面明明有空位，为什么说满了？”店员解释：“队尾 +1 取模后撞上队头，就是队满；除非我们留一个空位，或者再记一个计数器。”',
    punchline: '循环队列：取模让队伍首尾相接，但队空队满要分清。',
  },
  {
    title: '二叉树的家族聚会',
    body: '二叉树一家拍全家福。摄影师先按“根—左—右”喊了一遍，又按“左—根—右”喊了一遍，最后按“左—右—根”喊了一遍，结果三次站出来的顺序都不一样。最小的叶子问：“到底以哪次为准？”摄影师笑答：“都算数，这就是先序、中序和后序遍历。”',
    punchline: '遍历顺序不同，得到的序列就不同；根的位置决定它叫什么序。',
  },
  {
    title: '哈希表的合租广告',
    body: '哈希表房东贴出招租启事：“一房一客，按哈希函数分配房间。”某天两位关键字被算到了同一个门牌号，谁也不肯让。房东只好在门后挂起一条链表，让新来的排在后面，又或者按开放定址法去隔壁找空房。',
    punchline: '哈希冲突不可怕：拉链法排队，开放定址法另找空位。',
  },
  {
    title: '快速排序的早高峰',
    body: '早高峰的快速排序路口，基准 pivot 站到中间举起牌子：“比我小的站左边，比我大的站右边。”两边的队伍很快分好，各自再选自己的基准继续分。只有一次，队伍已经排好序，基准却每次都挑到最边上，递归深度一下子拉满。',
    punchline: '快排平均 O(n log n)，最坏 O(n²)；基准选得好，分治才省心。',
  },
  {
    title: '递归的电梯',
    body: '汉诺塔的电梯停在 n 层，工作人员说：“想搬完 n 个盘子，先把上面 n-1 个搬到中转层，再把最大的搬过去，最后把 n-1 个搬回来。”新人问：“那 n-1 个怎么搬？”工作人员指了指楼梯间的牌子：“递归调用，记得写终止条件。”',
    punchline: '递归要有出口：先想清楚 n=1 时怎么办。',
  },
  {
    title: 'Dijkstra 的导航',
    body: 'Dijkstra 拿着地图站在起点，先把到每个顶点的距离都标成“无穷大”，然后每次挑一个当前最近的未确定顶点，用它去更新邻居的最短距离。旁边的边小声提醒：“我这条边是负权，能走吗？”Dijkstra 摆摆手：“负权边请左转 Bellman-Ford。”',
    punchline: 'Dijkstra 每次贪心选最近顶点，但不适合带负权边的图。',
  },
];

export const FUN_FACTS: FunFact[] = [
  { tag: '绪论', text: '算法的五个重要特性是：有穷性、确定性、可行性、输入和输出；时间复杂度关注的是问题规模 n 增大时的增长趋势，而不是具体运行秒数。' },
  { tag: '线性表', text: '单链表已知前驱结点时，插入和删除都只需修改指针，时间复杂度为 O(1)；但按位查找必须从头结点顺链扫描，平均为 O(n)。' },
  { tag: '栈和队列', text: '递归调用依靠系统栈保存返回地址与局部变量；递归过深时可能触发栈溢出，因此必须写清终止条件。' },
  { tag: '串', text: 'KMP 算法的 next 数组记录了模式串的最长相等前后缀长度，主串指针不回溯，匹配时间复杂度为 O(n+m)。' },
  { tag: '树与二叉树', text: '在含 n 个结点的完全二叉树中，叶子结点数等于 ⌊n/2⌋ 向上取整；若从 1 开始编号，结点 i 的左孩子是 2i、右孩子是 2i+1。' },
  { tag: '图', text: '无向图的邻接矩阵一定是对称矩阵；广度优先搜索借助队列，深度优先搜索可以借助栈或递归实现。' },
  { tag: '查找', text: '折半查找要求顺序存储且元素有序，每次比较可把查找范围缩小一半，时间复杂度为 O(log₂n)。' },
  { tag: '排序', text: '快速排序平均时间复杂度为 O(n log n)、最坏为 O(n²)；堆排序和归并排序的最坏时间复杂度均为 O(n log n)，其中归并排序需要 O(n) 辅助空间。' },
];

export const GLOSSARY_JOKES: GlossaryJoke[] = [
  { term: '栈溢出', serious: '栈空间超出可用范围，常见于递归过深或数组越界。', joke: '不是你学崩溃了，是栈真的装不下了。' },
  { term: '指针丢失', serious: '修改指针时未保存原后继，导致链表后续结点无法访问。', joke: '不是路痴，是 next 没接好。' },
  { term: '哈希冲突', serious: '不同关键字经哈希函数映射到同一个存储地址。', joke: '不是撞衫，是大家被分到了同一个座位。' },
  { term: '假溢出', serious: '顺序队列的尾指针到达数组末端，但前端仍有空闲位置。', joke: '不是没座位，是座位没转过来。' },
  { term: '退化', serious: '平衡二叉树或哈希表的性能退化为线性查找。', joke: '不是躺平，是效率真的掉了。' },
  { term: '死循环', serious: '循环终止条件始终不成立，导致程序无限执行。', joke: '不是执着，是出口条件写错了。' },
];

export const PERSONA_QUESTIONS: PersonaQuestion[] = [
  {
    question: '开始复习一章前，你通常会？',
    options: [
      { text: '先翻目录和考点清单', persona: 0 },
      { text: '从第一题开始按顺序刷', persona: 1 },
      { text: '先看看今天有什么新题或新消息', persona: 2 },
      { text: '直接挑最可能考的大题攻克', persona: 3 },
    ],
  },
  {
    question: '遇到一道卡住的题，你会？',
    options: [
      { text: '先找类似题和常用套路', persona: 0 },
      { text: '把步骤拆开一步一步试', persona: 1 },
      { text: '立刻去问人或查解析，回来再试', persona: 2 },
      { text: '先跳过，把重点都扫完再处理', persona: 3 },
    ],
  },
  {
    question: '复习到后半程，你的状态更像？',
    options: [
      { text: '高频考点基本都在脑子里，越刷越顺', persona: 0 },
      { text: '按计划稳稳推进，进度不快但没掉队', persona: 1 },
      { text: '脑子里同时开着好多任务，随时切换', persona: 2 },
      { text: '已经把大块难点啃完，开始收尾', persona: 3 },
    ],
  },
];

export const PERSONAS: Persona[] = [
  {
    name: '哈希表型选手',
    subtitle: '高频套路随手调用',
    desc: '你擅长抓住常用考点和典型解法，看到题目能迅速从脑海里调出相似套路。',
    tip: '偶尔也要处理一下冲突，别只刷熟悉的题。',
  },
  {
    name: '队列型选手',
    subtitle: '按顺序稳步推进',
    desc: '你喜欢把任务排好队，一步一步地完成，进度不一定最快，但很少乱。',
    tip: '遇到阻塞别硬等，先理清依赖再继续入队。',
  },
  {
    name: '栈型选手',
    subtitle: '随时响应新问题',
    desc: '你思维活跃，一有新题或新想法就想立刻处理，反应快但容易被频繁打断。',
    tip: '给任务设个优先级，别让所有新问题一起压栈。',
  },
  {
    name: '分治型选手',
    subtitle: '直奔重点拆解难题',
    desc: '你不爱绕弯，擅长把大问题拆成小问题，集中火力逐个攻克综合题。',
    tip: '大方向对了，也别忘了回头做一次边界校验。',
  },
];

export const TECH_HIGHLIGHTS: TechHighlight[] = [
  { label: '技术栈', value: 'React 18 + Vite + TypeScript' },
  { label: '样式', value: 'Tailwind CSS 设计令牌' },
  { label: '公式渲染', value: 'Markdown + KaTeX' },
  { label: '数据存储', value: '浏览器 localStorage' },
  { label: '质量保障', value: 'Vitest + Testing Library + 题库审计' },
  { label: '部署方式', value: 'HashRouter，静态托管即用' },
];

export const FRIEND_LINKS: FriendLink[] = [
  {
    name: '计组刷题助手',
    url: 'https://cop-quiz-f75gxhr5rba.qoder.zone/',
    tag: '刷题站点',
    desc: '同作者的《计算机组成原理》期末复习刷题站，562 道题覆盖章节练习、模拟考试、错题本、每日复习与刷题激励。',
  },
  {
    name: '镇在画中',
    url: 'https://painted-towns-f75gxhr5rba.qoder.zone/',
    tag: '创意画风',
    desc: '在浏览器里逛一座会换画风的小镇：枕河镇、汐见町、钟崖堡，写实、水彩、像素三种笔触，点街即入、一镜一景。',
  },
  {
    name: 'DS-Visu · 数据结构可视化教学站',
    url: 'https://37meb78qgkwxcrcbuhb.traesite.cn/',
    tag: '可视化学习',
    desc: '用交互动画演示顺序表、链表、栈、队列、树、图与排序等结构，伪代码同步高亮，配合刷题把过程看明白。',
  },
];
