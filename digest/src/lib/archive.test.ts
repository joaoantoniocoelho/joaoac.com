import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { groupByMonth } from './archive.ts';

describe('groupByMonth', () => {
  const editions = [
    { date: '2026-10-02', article_count: 8 },
    { date: '2026-10-01', article_count: 1 },
    { date: '2026-09-30', article_count: 5 },
  ];

  it('groups consecutive editions under their month, keeping the order', () => {
    const months = groupByMonth('pt-BR', editions);
    assert.deepEqual(
      months.map((month) => [month.label, month.days.map((day) => day.day)]),
      [
        ['outubro de 2026', ['02', '01']],
        ['setembro de 2026', ['30']],
      ],
    );
  });

  it('names the weekday in the reader language', () => {
    const [october] = groupByMonth('en', editions);
    assert.ok(october);
    const [firstDay] = october.days;
    assert.ok(firstDay);
    assert.equal(firstDay.weekday, 'friday');
    assert.equal(firstDay.articleCount, 8);
  });

  it('shows the top story in the reader language, or none for older api versions', () => {
    const titles = (locale: 'en' | 'pt-BR') =>
      groupByMonth(locale, [
        { date: '2026-12-22', article_count: 5, title: 'Top story', title_pt_br: 'Destaque' },
        { date: '2026-12-21', article_count: 5, title: 'Original' },
        { date: '2026-12-20', article_count: 5 },
      ]).flatMap((month) => month.days.map((day) => day.title));
    assert.deepEqual(titles('pt-BR'), ['Destaque', 'Original', null]);
    assert.deepEqual(titles('en'), ['Top story', 'Original', null]);
  });

  it('returns no months for an empty archive', () => {
    assert.deepEqual(groupByMonth('en', []), []);
  });
});
