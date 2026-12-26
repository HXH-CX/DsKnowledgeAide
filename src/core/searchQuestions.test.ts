import { describe, expect, it } from 'vitest';
import type { Question } from '../content/schema';
import { collectTopics, searchQuestions } from './searchQuestions';

const bank = [
  {
    id: 'ch1-001',
    chapterId: 1,
    type: 'single',
    difficulty: 'basic',
    topics: ['逻辑结构与存储结构'],
    stem: '数据结构中与元素存储位置无关的是',
    options: [
      { key: 'A', text: '逻辑结构' },
      { key: 'B', text: '存储结构' },
    ],
    answer: 'A',
    steps: ['step'],
  },
  {
    id: 'ch2-010',
    chapterId: 2,
    type: 'fill',
    difficulty: 'basic',
    topics: ['KMP算法', '模式匹配'],
    stem: 'KMP 算法中 next 数组的求解',
    acceptedAnswers: ['模式串'],
    answerDisplay: '模式串',
    steps: ['step'],
  },
  {
    id: 'ch5-001',
    chapterId: 5,
    type: 'applied',
    difficulty: 'intermediate',
    topics: ['KMP算法'],
    stem: '已知模式串求 next 数组',
    referenceAnswer: '参考',
    steps: [],
  },
] as Question[];

describe('searchQuestions', () => {
  it('无关键词且未选知识点时返回空结果', () => {
    expect(searchQuestions(bank, {})).toEqual([]);
    expect(searchQuestions(bank, { keyword: '   ', topic: '' })).toEqual([]);
  });

  it('关键词不区分大小写，可匹配题干、选项、知识点与题号', () => {
    expect(searchQuestions(bank, { keyword: 'kmp' }).map((q) => q.id)).toEqual(['ch2-010', 'ch5-001']);
    expect(searchQuestions(bank, { keyword: '逻辑结构' }).map((q) => q.id)).toEqual(['ch1-001']);
    expect(searchQuestions(bank, { keyword: 'CH2-010' }).map((q) => q.id)).toEqual(['ch2-010']);
  });

  it('多个关键词按 AND 匹配，知识点筛选与关键词可叠加', () => {
    expect(searchQuestions(bank, { keyword: 'kmp 数组' }).map((q) => q.id)).toEqual(['ch2-010', 'ch5-001']);
    expect(searchQuestions(bank, { keyword: 'trace' })).toEqual([]);
    expect(searchQuestions(bank, { topic: 'KMP算法' }).map((q) => q.id)).toEqual(['ch2-010', 'ch5-001']);
    expect(searchQuestions(bank, { keyword: '模式串', topic: 'KMP算法' }).map((q) => q.id)).toEqual(['ch5-001']);
    expect(searchQuestions(bank, { topic: 'KMP算法', chapterId: 2 }).map((q) => q.id)).toEqual(['ch2-010']);
  });

  it('题干、知识点与题号命中的结果排在仅选项命中的结果之前', () => {
    const optionOnly = {
      id: 'rank-1',
      chapterId: 1,
      type: 'single',
      difficulty: 'basic',
      topics: ['其他'],
      stem: '下列查找算法中平均查找长度最小的是',
      options: [
        { key: 'A', text: 'KMP算法' },
        { key: 'B', text: '顺序查找' },
      ],
      answer: 'A',
      steps: ['step'],
    } as Question;
    expect(searchQuestions([optionOnly, bank[1]], { keyword: 'kmp' }).map((q) => q.id)).toEqual([
      'ch2-010',
      'rank-1',
    ]);
  });

  it('collectTopics 按章节聚合知识点题数并按章节与名称排序', () => {
    expect(collectTopics(bank)).toEqual([
      { topic: '逻辑结构与存储结构', chapterId: 1, count: 1 },
      { topic: '模式匹配', chapterId: 2, count: 1 },
      { topic: 'KMP算法', chapterId: 2, count: 1 },
      { topic: 'KMP算法', chapterId: 5, count: 1 },
    ]);
  });
});
