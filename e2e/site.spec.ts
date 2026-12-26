import { expect, test, type Page } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

const PAST = '#/s/linear-algebra/set/sample-linear-algebra-past';
const EXERCISE = '#/s/classical-mechanics/set/sample-classical-mechanics-exercise';
const problem = (page: Page, id: string) => page.locator(`[data-problem="${id}"]`);
const fits = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

let errors: string[];
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
});
test.afterEach(() => expect(errors).toEqual([]));

test('科目から3つのページへ移動できる', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.subject h2')).toHaveText(['力学', '線形代数', '微分積分学', '物理数学1B']);
  await page.getByRole('link', { name: /線形代数/ }).click();
  await expect(page.locator('.menu strong')).toHaveText(['過去問', '授業演習・参考問題', '参考書', '公式一覧']);
  await page.locator('.menu', { hasText: '過去問' }).click();
  await expect(page.locator('.group > h2')).toHaveText(['2025年度', '2000年度']);
  // 一覧には大問を並べず、検索したときだけ該当する大問へ直接移動できる
  await expect(page.locator('.set-problems')).toHaveCount(0);
  await page.getByRole('searchbox').fill('大問3');
  await page.locator('.group', { hasText: '2000年度' }).getByRole('link', { name: /^大問3/ }).click();
  await expect(problem(page, 'q3')).toBeInViewport();
});

test('戻るボタンが、スクロールしても画面に残り、1つ上のページへ戻る', async ({ page }) => {
  await page.goto('/#/s/calculus/set/calc2-en03');
  const back = page.getByRole('link', { name: '戻る', exact: true });
  await expect(back).toBeInViewport({ ratio: 1 });
  const top = (await back.boundingBox())!.y;
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
  expect((await back.boundingBox())!.y).toBe(top);
  // 一番下では、最後の問題のボタンに重ならない
  const last = (await page.locator('.problem').last().boundingBox())!;
  expect(last.y + last.height).toBeLessThanOrEqual(top);
  for (const title of ['授業演習・参考問題', '微分積分学']) {
    await back.click();
    await expect(page.locator('h1')).toHaveText(title);
  }
  await back.click();
  await expect(page.locator('.subject')).toHaveCount(4);
  await expect(back).toHaveCount(0);
});

test('解答は初期状態で隠れ、大問ごとのボタンで小問の分もまとめて直下に赤で出て、もう一度押すと消える', async ({ page }) => {
  await page.goto(`/${PAST}`);
  await expect(page.locator('.answer')).toHaveCount(0);
  await expect(page.locator('.part .answer-toggle')).toHaveCount(0);
  const first = problem(page, 'q1');
  await expect(first.locator('.answer-toggle')).toHaveCount(1);
  await first.getByRole('button', { name: '解答を見る' }).click();
  await expect(page.locator('.answer')).toHaveCount(1);
  const answer = first.locator('.answer');
  await expect(answer.locator('.answer-part h3')).toHaveText(['(1)', '(2)']);
  await expect(answer.locator('[data-answer="q1-2"] h4')).toHaveText(['解答', '途中式', '解説']);
  const [red, green, blue] = (await answer.evaluate((e) => getComputedStyle(e).color)).match(/\d+/g)!.map(Number);
  expect(red).toBeGreaterThan(150);
  expect(red).toBeGreaterThan(2 * Math.max(green, blue));
  expect(await answer.locator('.katex').first().evaluate((e) => getComputedStyle(e).color)).toBe(await answer.evaluate((e) => getComputedStyle(e).color));
  await first.getByRole('button', { name: '解答を隠す' }).click();
  await expect(page.locator('.answer')).toHaveCount(0);
  await expect(problem(page, 'q3')).toContainText('解答は未登録です');
});

test('数式・図・判読不能・元のPDFを表示できる', async ({ page, request }) => {
  await page.goto(`/${PAST}`);
  expect(await page.locator('.katex').count()).toBeGreaterThan(3);
  await expect(page.locator('.katex-error')).toHaveCount(0);
  await expect(page.locator('.illegible')).toContainText('判読不能');
  const pdf = await page.locator('.pdf-button').first().getAttribute('href');
  const res = await request.get(new URL(pdf!, page.url()).href);
  expect(res.headers()['content-type']).toContain('application/pdf');
  await page.goto(`/${EXERCISE}`);
  await expect.poll(() => page.locator('figure img').evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
});

test('物理数学と微分積分学の過去問に、参考PDFがある', async ({ page }) => {
  for (const [subject, name] of [['mathematical-physics', '期末の必要点'], ['calculus', '後期試験の問題のヒント']]) {
    await page.goto(`/#/s/${subject}/past`);
    await page.getByRole('link', { name }).click();
    await expect(page.locator('.pdf-count')).toHaveText('1 / 1');
    await fits(page);
    await page.getByRole('button', { name: '閉じる' }).click();
    await expect(page.locator('.pdf-dialog')).toHaveCount(0);
  }
  await page.goto('/#/s/linear-algebra/past');
  await expect(page.locator('.set-card').first()).toBeVisible();
  await expect(page.locator('.pdf-button')).toHaveCount(0);
});

test('参考書を単元ごとに読み、前後の単元と問題へ進める', async ({ page }) => {
  await page.goto('/#/s/calculus');
  await page.locator('.menu', { hasText: '参考書' }).click();
  await expect(page.locator('h1')).toHaveText('参考書');
  await expect(page.locator('.note-list li')).toHaveCount(9);
  await page.getByRole('link', { name: '級数の収束判定' }).click();
  await expect(page.locator('h1')).toHaveText('1. 級数の収束判定');
  await expect(page.locator('.note-box.summary')).toBeVisible();
  await fits(page);
  await page.locator('.note-nav a').click();
  await expect(page.locator('h1')).toHaveText('2. 絶対収束と一様収束');
  await expect(page.locator('.note-nav a')).toHaveCount(2);
  await page.locator('.note-links a').first().click();
  await expect(page.locator('.problem').first()).toBeVisible();
  // 参考書から来たときの「戻る」は、元の単元の、問題を選んだ所へ。もう一度押すと単元の一覧へ
  const back = page.getByRole('link', { name: '戻る', exact: true });
  await back.click();
  await expect(page.locator('h1')).toHaveText('2. 絶対収束と一様収束');
  await expect(page.locator('.note-links a').first()).toBeInViewport();
  await back.click();
  await expect(page.locator('h1')).toHaveText('参考書');
});

test('参考書は、どの単元も横にはみ出さず、図と数式が出る', async ({ page }) => {
  test.setTimeout(120_000);
  for (const [subject, n] of [['classical-mechanics', 8], ['linear-algebra', 8], ['calculus', 9], ['mathematical-physics', 8]] as const) {
    await page.goto(`/#/s/${subject}/notes`);
    const links = page.locator('.note-list a');
    await expect(links).toHaveCount(n);
    for (const url of await links.evaluateAll((a) => a.map((x) => x.getAttribute('href')!))) {
      await page.goto(`/${url}`);
      await expect(page.locator('.note h1')).toBeVisible();
      await fits(page);
      await expect(page.locator('.katex-error')).toHaveCount(0);
      expect(await page.locator('.note img').evaluateAll((a) => Promise.all(a.map(async (i) => { const img = new Image(); img.src = (i as HTMLImageElement).src; await img.decode(); return img.naturalWidth; })))).not.toContain(0);
    }
  }
});

test('PDFのボタンは、問題のページだけに出す', async ({ page }) => {
  // 物理数学と微分積分学の過去問には、参考PDFのボタンがある（上のテスト）
  for (const path of ['', '/formulas', '/exercise']) {
    await page.goto(`/#/s/mathematical-physics${path}`);
    await expect(page.locator('.set-card, .menu, .formula').first()).toBeVisible();
    await expect(page.locator('.pdf-button')).toHaveCount(0);
  }
  await page.locator('.set-card').first().getByRole('link').click();
  await expect(page.locator('.pdf-button')).toHaveText(['問題のPDF', '解答のPDF']);
});

test('同じ回の宿題と小テストを1つにまとめ、PDFもその回の範囲だけにする', async ({ page }) => {
  await page.goto('/#/s/mathematical-physics/exercise');
  await expect(page.locator('.set-title strong')).toHaveText(Array.from({ length: 12 }, (_, i) => `第${i + 1}回 宿題・小テスト`));
  const card = page.locator('.set-card').first();
  await expect(card.locator('.progress-label')).toHaveText('0 / 10 題');
  await card.getByRole('link').click();
  await expect(page.locator('h1')).toHaveText('第1回 宿題・小テスト');
  await expect(page.locator('.kind > h2')).toHaveText(['宿題', '小テスト']);
  await expect(page.locator('.problem')).toHaveCount(10);
  await page.locator('[data-set="mp1b-q01"] [data-problem="q1"]').getByRole('checkbox').check();
  await expect(page.locator('[data-set="mp1b-w01"] [data-problem="q1"]').getByRole('checkbox')).not.toBeChecked();
  await fits(page);
  await page.getByRole('link', { name: '問題のPDF' }).click();
  await expect(page.locator('.pdf-count')).toHaveText('1 / 3');
  await page.getByRole('button', { name: '閉じる' }).click();
  await page.getByRole('link', { name: '戻る', exact: true }).click();
  // 種別で絞ると、問題ページもその種別だけになる
  await page.getByLabel('種別').selectOption('小テスト');
  await expect(card.locator('.progress-label')).toHaveText('1 / 5 題');
  await expect(card.locator('strong')).toHaveText('第1回 小テスト');
  await card.getByRole('link').click();
  await expect(page.locator('.kind > h2')).toHaveText(['小テスト']);
  await page.getByRole('link', { name: '問題のPDF' }).click();
  await expect(page.locator('.pdf-count')).toHaveText('1 / 1');
  await page.getByRole('button', { name: '閉じる' }).click();
  await expect(page.getByRole('link', { name: '全10題を表示' })).toBeVisible();
  // まとめる前の URL も、同じページになる
  await page.goto('/#/s/mathematical-physics/set/mp1b-q12?p=q2');
  await expect(page.locator('h1')).toHaveText('第12回 宿題・小テスト');
  await expect(page.locator('[data-set="mp1b-q12"] [data-problem="q2"]')).toBeInViewport();
});

test('PDFを、いまのページの上に重ねて表示し、閉じると元の場所に戻る', async ({ page }) => {
  const drawn = (n: number) => page.locator(`.pdf-page[data-page="${n}"] canvas`).first().evaluate((c: HTMLCanvasElement) => {
    const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
    let dark = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i] < 100) dark++;
    return dark;
  });
  await page.goto('/#/s/calculus/set/calc2-en03');
  const url = page.url();
  await page.getByRole('link', { name: '解答のPDF' }).click();
  await expect(page.locator('.pdf-count')).toHaveText('1 / 3');
  await expect(page.locator('.pdf-page[data-page="1"]')).toBeInViewport();
  await expect.poll(() => drawn(1), { timeout: 15_000 }).toBeGreaterThan(1000);
  expect(await page.locator('.pdf-page canvas').count()).toBeLessThan(10);
  await expect(page.locator('h1')).toHaveText('第3回 絶対収束・一様収束');
  const width = () => page.locator('.pdf-page[data-page="3"]').evaluate((e) => e.clientWidth);
  await page.locator('.pdf-page[data-page="3"]').evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await expect(page.locator('.pdf-count')).toHaveText('3 / 3');
  const before = await width();
  await page.getByRole('button', { name: '拡大' }).click();
  expect(await width()).toBeGreaterThan(before * 1.4);
  await expect(page.locator('.pdf-count')).toHaveText('3 / 3');
  await fits(page);
  await page.getByRole('button', { name: '閉じる' }).click();
  await expect(page.locator('.pdf-dialog')).toHaveCount(0);
  await page.getByRole('link', { name: '問題のPDF' }).click();
  await expect(page.locator('.pdf-count')).toHaveText('1 / 1');
  await page.goBack();
  await expect(page.locator('.pdf-dialog')).toHaveCount(0);
  expect(page.url()).toBe(url);
  await expect(page.locator('.problem').first()).toBeVisible();
  expect(page.context().pages()).toHaveLength(1);
});

test('演習の大問に重要度の星が付き、絞り込める', async ({ page }) => {
  await page.goto('/#/s/linear-algebra/past');
  await expect(page.getByRole('combobox', { name: '重要度' })).toHaveCount(0);
  await page.goto('/#/s/linear-algebra/exercise');
  const pick = (value: string) => page.getByRole('combobox', { name: '重要度' }).selectOption(value);
  const total = async () => Number((await page.locator('.result-count').textContent())!.match(/(\d+) 題/)![1]);
  const card = page.locator('.set-card', { hasText: '演習2' });
  await pick('1');
  const one = await total();
  await pick('2');
  expect(one).toBeGreaterThan(await total());
  // 大問は並べず、問題数は条件に合うものだけを数える
  await expect(page.locator('.set-problems')).toHaveCount(0);
  await expect(card.locator('.progress-label')).toHaveText('0 / 3 題');
  await fits(page);
  // 問題ページにも、条件に合う大問だけが出る
  await card.getByRole('link').click();
  await expect(page.locator('.problem h2 .stars')).toHaveText(['★★', '★★', '★★']);
  await expect(page.locator('.set-meta .progress-label')).toHaveText('0 / 3 題');
  await page.getByRole('link', { name: '全5題を表示' }).click();
  await expect(page.locator('.problem')).toHaveCount(5);
  await page.getByRole('link', { name: '戻る', exact: true }).click();
  // 未学習で絞って開いたとき、学習済みを付けてもその場では消えない
  await page.getByLabel('学習状況').selectOption('todo');
  await card.getByRole('link').click();
  await problem(page, 'q3').getByRole('checkbox').check();
  await expect(page.locator('.set-meta .progress-label')).toHaveText('1 / 3 題');
  await expect(page.locator('.problem')).toHaveCount(3);
  await page.getByRole('link', { name: '戻る', exact: true }).click();
  await expect(card.locator('.progress-label')).toHaveText('0 / 2 題');
  await page.goto('/#/s/linear-algebra/set/lm2-ex3');
  await expect(page.locator('.problem h2 .stars')).toHaveText(['★★', '★★', '★★', '★★', '★☆']);
});

test('学習済みの記録が残り、進捗と絞り込みに反映される', async ({ page }) => {
  await page.goto(`/${PAST}`);
  await problem(page, 'q2').getByRole('checkbox').check();
  await page.reload();
  await expect(problem(page, 'q2').getByRole('checkbox')).toBeChecked();
  await expect(page.locator('.set-meta .progress-label')).toHaveText('1 / 3 題');
  await page.goto('/#/s/linear-algebra/past');
  await page.getByLabel('学習状況').selectOption('done');
  await expect(page.locator('.set-card')).toHaveCount(1);
  await page.locator('.set-card').getByRole('link').click();
  await expect(page.locator('.problem h2')).toHaveText([/^大問2/]);
  await page.getByRole('link', { name: '戻る', exact: true }).click();
  await page.getByRole('button', { name: '条件を消す' }).click();
  await page.getByRole('searchbox').fill('サンプル 固有値');
  await expect(page.locator('.set-problems li')).toHaveCount(1);
  await expect(page.locator('.set-problems li')).toContainText('大問1');
  await page.getByRole('searchbox').fill('存在しない語');
  await expect(page.getByText('条件に合う問題はありません')).toBeVisible();
});

test('小問ごとだった古い学習記録を、消さずに大問ごとへ引き継ぐ', async ({ page }) => {
  const id = 'sample-linear-algebra-past';
  const v1 = JSON.stringify({ version: 1, done: { [`${id}/q1-1`]: '2026-01-01', [`${id}/q1-2`]: '2026-01-02', 'mp1b-q01/none': '2026-01-01' } });
  await page.goto('/');
  await page.evaluate((v) => { localStorage.clear(); localStorage.setItem('exam-practice-progress-v1', v); }, v1);
  await page.goto(`/${PAST}`);
  await page.reload();
  await expect(problem(page, 'q1').getByRole('checkbox')).toBeChecked();
  await expect(problem(page, 'q2').getByRole('checkbox')).not.toBeChecked();
  expect(await page.evaluate(() => localStorage.getItem('exam-practice-progress-v1'))).toBe(v1);
  await problem(page, 'q1').getByRole('checkbox').uncheck();
  await page.reload();
  await expect(problem(page, 'q1').getByRole('checkbox')).not.toBeChecked();
});

test('短い小問は横に並び、学習済みのチェックは大問に1つだけある', async ({ page }) => {
  await page.goto('/#/s/calculus/set/calc2-en02');
  const top = async (id: string) => (await problem(page, id).boundingBox())!.y;
  await expect(problem(page, 'q1-1')).toBeVisible();
  expect(Math.abs(await top('q1-1') - await top('q1-2'))).toBeLessThan(12);
  await expect(page.getByRole('checkbox')).toHaveCount(await page.locator('.problem').count());
  await expect(page.locator('.reference .para').first()).toBeHidden();
  await page.locator('.reference summary').first().click();
  await expect(page.locator('.reference .para').first()).toBeVisible();
});

test('公式を単元別に表示し、検索できる', async ({ page }) => {
  for (const s of ['classical-mechanics', 'linear-algebra', 'calculus', 'mathematical-physics']) {
    await page.goto(`/#/s/${s}/formulas`);
    expect(await page.locator('.formula').count()).toBeGreaterThan(10);
    await expect(page.locator('.katex-error')).toHaveCount(0);
    await fits(page);
  }
  await page.getByRole('searchbox').fill('グラフの曲率');
  await expect(page.locator('.formula h3')).toHaveText(['グラフの曲率']);
});

for (const list of ['classical-mechanics/past', 'classical-mechanics/exercise', 'linear-algebra/past', 'linear-algebra/exercise', 'calculus/past', 'calculus/exercise', 'mathematical-physics/past', 'mathematical-physics/exercise']) {
  test(`登録済みの全セットで、数式と図が崩れず、横にはみ出さない: ${list}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto(`/#/s/${list}`);
    await expect(page.locator('.set-title').first()).toBeVisible();
    const links = await page.locator('.set-head').evaluateAll((a) => a.map((e) => e.getAttribute('href')!).filter((h) => !h.includes('/sample-')));
    await fits(page);
    for (const link of links) {
      await page.goto(`/${link}`);
      const toggles = page.locator('.answer-toggle');
      await expect(toggles.first()).toBeVisible();
      await toggles.evaluateAll((all) => all.forEach((b) => (b as HTMLElement).click()));
      await expect(page.locator('.answer')).toHaveCount(await page.locator('.answer-toggle[aria-controls]').count());
      await expect(page.locator('.katex-error')).toHaveCount(0);
      await expect(page.getByText('解答は未登録です')).toHaveCount(0);
      // 画面外の図はスクロールするまで読み込まれないので、ここで読み込ませる
      await page.locator('figure img').evaluateAll((a) => a.forEach((e) => { (e as HTMLImageElement).loading = 'eager'; }));
      await expect.poll(() => page.locator('figure img').evaluateAll((a) => a.every((e) => (e as HTMLImageElement).naturalWidth > 0))).toBe(true);
      await fits(page);
    }
  });
}

test('横にはみ出さない', async ({ page }) => {
  for (const path of ['', '#/s/linear-algebra', '#/s/linear-algebra/past', PAST, EXERCISE]) {
    await page.goto(`/${path}`);
    await expect(page.locator('h1')).toBeVisible();
    const closed = page.locator('.answer-toggle[aria-expanded="false"]');
    while (await closed.count()) await closed.first().click();
    await fits(page);
  }
});

test('設定でデザインと文字の大きさを選べて、保存される', async ({ page }) => {
  const look = () => page.evaluate(() => [getComputedStyle(document.body).backgroundColor, getComputedStyle(document.documentElement).fontSize]);
  const looks = new Set<string>();
  await page.goto('/');
  // 選んでいなければ、どの端末でも「中」
  expect((await look())[1]).toBe('14px');
  await page.getByRole('button', { name: '設定' }).click();
  await expect(page.getByRole('radio', { name: '中' })).toBeChecked();
  await page.getByRole('button', { name: '閉じる' }).click();
  for (const [theme, size, px] of [['ダーク', '小', '12px'], ['クリスマス', '大', '16px'], ['ノーマル', '中', '14px']]) {
    await page.getByRole('button', { name: '設定' }).click();
    await page.getByText(theme, { exact: true }).click();
    await page.getByText(size, { exact: true }).click();
    await page.getByRole('button', { name: '閉じる' }).click();
    const now = await look();
    expect(now[1]).toBe(px);
    looks.add(now[0]);
    await page.reload();
    expect(await look()).toEqual(now);
    await page.getByRole('button', { name: '設定' }).click();
    await expect(page.getByRole('radio', { name: theme })).toBeChecked();
    await expect(page.getByRole('radio', { name: size })).toBeChecked();
    await page.getByRole('button', { name: '閉じる' }).click();
  }
  expect(looks.size).toBe(3);
});

test('クリスマスのデザインでも、横にはみ出さず、解答・学習済み・PDFが使える', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('exam-practice-theme', 'christmas'));
  for (const path of ['', '#/s/linear-algebra', '#/s/linear-algebra/past', '#/s/linear-algebra/formulas', PAST]) {
    await page.goto(`/${path}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.land')).toBeVisible();
    await fits(page);
  }
  await problem(page, 'q1').getByRole('button', { name: '解答を見る' }).click();
  await expect(problem(page, 'q1').locator('.answer')).toBeVisible();
  await problem(page, 'q1').getByRole('checkbox').check();
  await expect(page.locator('.set-meta .progress-label')).toHaveText('1 / 3 題');
  await fits(page);
  await page.goto('/#/s/calculus/set/calc2-en03');
  await page.getByRole('link', { name: '問題のPDF' }).click();
  await expect(page.locator('.pdf-count')).toHaveText('1 / 1');
  await page.getByRole('button', { name: '閉じる' }).click();
  await expect(page.locator('.pdf-dialog')).toHaveCount(0);
});

test('文字が小のとき、文章は 12px で行間を広げ、短い数式を途中で折らない', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('exam-practice-size', 's'));
  await page.goto('/#/s/classical-mechanics/set/cm1-ex1');
  await page.getByRole('button', { name: '解答を見る' }).first().click();
  const para = page.locator('.problem .para').first();
  await expect(para).toHaveCSS('font-size', '12px');
  await expect(para).toHaveCSS('line-height', '22.8px');
  const broken = await page.locator('.tex-inline.short').evaluateAll((all) => all.filter((e) => {
    const bases = [...e.querySelectorAll('.base')].map((b) => b.getBoundingClientRect());
    return bases.some((b) => b.left < bases[0].left - 1);
  }).length);
  expect(broken).toBe(0);
  await fits(page);
  await page.goto('/#/s/classical-mechanics/formulas');
  await expect(page.locator('.condition').first()).toHaveCSS('font-size', '12px');
});

for (const size of ['s', 'm', 'l']) test(`文字が ${size} でも、参考書の文章は左右の端がそろう`, async ({ page }) => {
  await page.addInitScript((s) => localStorage.setItem('exam-practice-size', s), size);
  await page.goto('/#/s/classical-mechanics/notes/4-coupled-oscillation');
  await page.locator('.note h1').waitFor();
  // 数式のない段落で、最後の行を除くすべての行の右端が、段落の右端に来ている
  const gaps = await page.locator('.note .para').evaluateAll((all) => all.filter((e) => !e.querySelector('.katex')).flatMap((e) => {
    const range = document.createRange();
    range.selectNodeContents(e);
    const lines = new Map<number, number>();
    for (const r of range.getClientRects()) { const y = Math.round(r.bottom / 10); lines.set(y, Math.max(lines.get(y) ?? 0, r.right)); }
    return [...lines].sort((a, b) => a[0] - b[0]).slice(0, -1).map(([, right]) => e.getBoundingClientRect().right - right);
  }));
  expect(gaps.length).toBeGreaterThan(0);
  expect(Math.max(...gaps)).toBeLessThan(3);
  await fits(page);
});

test('問題の右上のハートでいいねでき、保存される', async ({ page }) => {
  await page.goto('/#/s/classical-mechanics/set/cm1-ex1');
  const card = page.locator('.problem').first(), like = card.getByRole('button', { name: 'Aにいいね' });
  await expect(like).toHaveAttribute('aria-pressed', 'false');
  await like.click();
  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(card.getByRole('checkbox')).not.toBeChecked();
  const box = (await like.boundingBox())!, frame = (await card.boundingBox())!;
  expect(frame.x + frame.width - box.x - box.width).toBeLessThan(4);
  expect(Math.abs(box.y - frame.y)).toBeLessThan(8);
  await page.reload();
  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.like[aria-pressed=true]')).toHaveCount(1);
  await like.click();
  await page.reload();
  await expect(like).toHaveAttribute('aria-pressed', 'false');
});

test('いいねした問題だけに絞り込める', async ({ page }) => {
  await page.goto('/#/s/linear-algebra/set/lm2-ex2');
  await expect(page.locator('.problem')).toHaveCount(5);
  await page.locator('.like').nth(1).click();
  await page.getByRole('link', { name: '戻る', exact: true }).click();
  const liked = page.getByRole('combobox', { name: 'いいね' });
  await liked.selectOption('1');
  await expect(page.locator('.result-count')).toContainText('該当 1 題');
  await expect(page.locator('.set-card')).toHaveCount(1);
  await fits(page);
  await page.locator('.set-card a').click();
  await expect(page.locator('.problem')).toHaveCount(1);
  // 外しても、開いている間は消えない。一覧に戻ると条件から外れる
  await page.locator('.like').click();
  await expect(page.locator('.problem')).toHaveCount(1);
  await page.getByRole('link', { name: '戻る', exact: true }).click();
  await expect(page.locator('.empty')).toHaveText('条件に合う問題はありません。');
  await page.goto('/#/s/linear-algebra/past');
  await expect(liked).toBeVisible();
});
