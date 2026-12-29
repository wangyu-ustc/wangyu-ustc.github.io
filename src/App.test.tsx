import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the current affiliation and thesis without a public CV', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('banner')).toHaveTextContent('Chief Scientist at Infinity Valley');
  expect(container.querySelector('a[href*="CV.pdf"]')).toBeNull();
  expect(screen.getByRole('link', { name: /From Static Parameters/ })).toHaveAttribute(
    'href', expect.stringContaining('qt2ws3x4hx.pdf')
  );
});

test('selected papers match the full list and neither list repeats a paper', () => {
  const { container } = render(<App />);
  const papers = (id: string) =>
    Array.from(container.querySelectorAll<HTMLAnchorElement>(`#${id} .publication-link`))
      .map(link => ({
        url: link.href,
        title: link.textContent,
        venue: link.closest('.publication-header')?.querySelector('.publication-venue-year')?.textContent,
      }));

  const all = papers('all-publications');
  const selected = papers('publications');
  expect(selected.length).toBeGreaterThanOrEqual(10);
  expect(selected.length).toBeLessThanOrEqual(12);
  expect(all).toEqual(expect.arrayContaining(selected));
  for (const list of [selected, all]) {
    expect(new Set(list.map(paper => paper.url)).size).toBe(list.length);
    expect(new Set(list.map(paper => paper.title)).size).toBe(list.length);
  }
  const extension = screen.getByText('Label Denoising through Cross-Model Agreement');
  expect(extension.closest('.publication-item-compact')).toHaveTextContent('WWW 2022');
});

test('only the UCSD author is highlighted on the agent memory survey', () => {
  render(<App />);
  const survey = screen.getByText(/A Survey of Agent Memory in the Second Half/);
  const authors = survey.closest('.publication-item-compact')!.querySelectorAll('.publication-authors-compact span');
  const matches = Array.from(authors).filter(author => author.textContent === 'Yu Wang');
  expect(matches).toHaveLength(2);
  expect(matches[0].previousElementSibling).toHaveTextContent('Zhen Tan');
  expect(matches[0]).toHaveClass('primary-author');
  expect(matches[1]).not.toHaveClass('primary-author');
});
