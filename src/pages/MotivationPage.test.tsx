// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { loadAllQuestions, QUESTIONS } from '../content';
import { useAppStore } from '../store/useAppStore';
import { MotivationPage } from './MotivationPage';

function resetStore(overrides: Partial<Parameters<typeof useAppStore.setState>[0]> = {}) {
  useAppStore.setState({
    version: 7,
    answerLog: [],
    mistakes: {},
    favorites: [],
    subjectiveViewed: {},
    fillSubmitted: {},
    activePractice: null,
    activeRetry: null,
    activeExam: null,
    examRecords: [],
    settings: { dailyGoal: 20 },
    ...overrides,
  });
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/motivation']}>
      <Routes>
        <Route path="/motivation" element={<MotivationPage />} />
        <Route path="/practice" element={<div>章节列表内容</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

function todayPractice() {
  const single = QUESTIONS.find((question) => question.type === 'single');
  const judge = QUESTIONS.find((question) => question.type === 'judge');
  const fillQuestion = QUESTIONS.find((question) => question.type === 'fill');
  if (!single || !judge || !fillQuestion) throw new Error('题库缺少测试所需题型');
  const now = Date.now();
  return {
    single,
    judge,
    fillQuestion,
    answerLog: [
      { questionId: single.id, chapterId: single.chapterId, correct: true, source: 'practice' as const, ts: now },
      { questionId: judge.id, chapterId: judge.chapterId, correct: false, source: 'practice' as const, ts: now },
      { questionId: single.id, chapterId: single.chapterId, correct: true, source: 'practice' as const, ts: now },
    ],
    fillSubmitted: { [fillQuestion.id]: now },
  };
}

beforeAll(async () => {
  await loadAllQuestions();
});

beforeEach(() => {
  localStorage.clear();
  resetStore();
});

afterEach(() => {
  cleanup();
});

describe('MotivationPage', () => {
  it('展示今日打卡、连续打卡、近 7 天与成就，并可切换每日目标', async () => {
    const user = userEvent.setup();
    const practice = todayPractice();
    resetStore({ answerLog: practice.answerLog, fillSubmitted: practice.fillSubmitted });
    renderPage();

    expect(screen.getByRole('heading', { name: '刷题激励' })).toBeTruthy();
    expect(screen.getByText('3', { selector: 'span.text-4xl' })).toBeTruthy();
    expect(screen.getByText('/ 20 道')).toBeTruthy();
    expect(screen.getByText('还差 17 道达标')).toBeTruthy();
    expect(screen.getByText('近 7 天打卡')).toBeTruthy();
    expect(screen.getAllByText('未达标').length).toBeGreaterThan(0);
    expect(screen.getByText('已解锁 1 / 17')).toBeTruthy();
    expect(screen.getByText('初来乍到')).toBeTruthy();
    expect(screen.getByText('今天')).toBeTruthy();
    expect(screen.getAllByText('今日已打卡，保持节奏。').length).toBe(1);

    await user.click(screen.getByRole('button', { name: '10 道' }));
    expect(screen.getByText('/ 10 道')).toBeTruthy();
    expect(screen.getByText('还差 7 道达标')).toBeTruthy();
    expect(useAppStore.getState().settings.dailyGoal).toBe(10);
    expect(screen.getByRole('button', { name: '10 道' }).getAttribute('aria-pressed')).toBe('true');

    await user.click(screen.getByRole('link', { name: /去刷题/ }));
    expect(await screen.findByText('章节列表内容')).toBeTruthy();
  });
});
