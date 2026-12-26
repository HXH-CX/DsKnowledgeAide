export interface Chapter {
  id: number;
  label: string;
  title: string;
  description: string;
}

export const CHAPTERS: Chapter[] = [
  { id: 1, label: '第一章', title: '绪论', description: '数据结构基本概念、逻辑结构与存储结构、算法与复杂度分析' },
  { id: 2, label: '第二章', title: '线性表', description: '顺序表、单链表、双链表、循环链表及基本操作' },
  { id: 3, label: '第三章', title: '栈和队列', description: '栈与队列的实现、表达式求值、递归与循环队列' },
  { id: 4, label: '第四章', title: '串、数组与广义表', description: '串的模式匹配、数组压缩存储与广义表' },
  { id: 5, label: '第五章', title: '树与二叉树', description: '二叉树遍历、线索二叉树、哈夫曼树与树和森林' },
  { id: 6, label: '第六章', title: '图', description: '图的存储与遍历、最小生成树、最短路径与拓扑排序' },
  { id: 7, label: '第七章', title: '查找', description: '顺序查找、折半查找、二叉排序树、平衡树与哈希表' },
  { id: 8, label: '第八章', title: '排序', description: '插入、交换、选择、归并、基数排序与复杂度比较' },
];

export function getChapterById(chapterId: number): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === chapterId);
}
