// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { LinksPage } from './LinksPage';

afterEach(() => {
  cleanup();
});

describe('LinksPage', () => {
  it('展示友情链接标题、三个外部站点与项目仓库链接', () => {
    render(<LinksPage />);

    expect(screen.getByRole('heading', { name: '友情链接' })).toBeTruthy();
    const copLink = screen.getByRole('link', { name: /计组刷题助手/ });
    expect(copLink.getAttribute('href')).toBe('https://cop-quiz-f75gxhr5rba.qoder.zone/');
    expect(copLink.getAttribute('target')).toBe('_blank');
    expect(copLink.getAttribute('rel')).toBe('noopener noreferrer');
    expect(screen.getByRole('link', { name: /镇在画中/ }).getAttribute('href')).toBe(
      'https://painted-towns-f75gxhr5rba.qoder.zone/',
    );
    expect(screen.getByRole('link', { name: /DS-Visu/ }).getAttribute('href')).toBe(
      'https://37meb78qgkwxcrcbuhb.traesite.cn/',
    );
    expect(screen.getByRole('link', { name: /DsKnowledgeAide · GitHub/ }).getAttribute('href')).toBe(
      'https://github.com/HXH-CX/DsKnowledgeAide',
    );
    expect(screen.getByRole('link', { name: /DsKnowledgeAide · Gitee/ }).getAttribute('href')).toBe(
      'https://gitee.com/crunchy-sucking-tubes/ds-knowledge-aide',
    );
    expect(screen.getByRole('link', { name: /DsKnowledgeAide · AtomGit/ }).getAttribute('href')).toBe(
      'https://atomgit.com/2602_95337256/DsKnowledgeAide',
    );
  });
});
