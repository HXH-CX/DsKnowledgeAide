export interface FriendLink {
  name: string;
  url: string;
  tag: string;
  desc: string;
}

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
