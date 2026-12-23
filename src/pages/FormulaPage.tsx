import { useState } from 'react';
import { Layout } from '../components/Layout';
import { PdfButton } from '../components/PdfButton';
import { Tex, Text } from '../components/RichText';
import { formulas } from '../data';
import type { Subject } from '../data/types';
import { normalize } from '../lib/problems';
import { splitFormula } from '../lib/richtext';
import { href } from '../lib/router';

export function FormulaPage({ subject }: { subject: Subject }) {
  const [query, setQuery] = useState('');
  const [unit, setUnit] = useState('');
  const all = formulas[subject.id];
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const units = all.filter((u) => !unit || u.unit === unit).map((u) => ({
    ...u,
    formulas: u.formulas.filter((f) => {
      const text = normalize([u.unit, f.name, f.condition, ...f.vars.map((v) => v[1])].join(' '));
      return words.every((w) => text.includes(w));
    }),
  })).filter((u) => u.formulas.length);
  return (
    <Layout crumbs={[{ label: subject.name, to: href('s', subject.id) }, { label: '公式一覧' }]}>
      <h1>公式一覧</h1>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="wide">検索<input type="search" value={query} placeholder="公式名・用語" onChange={(e) => setQuery(e.target.value)} /></label>
        <label>単元<select value={unit} onChange={(e) => setUnit(e.target.value)}><option value="">すべて</option>{all.map((u) => <option key={u.unit}>{u.unit}</option>)}</select></label>
      </form>
      {units.length === 0 && <p className="empty">条件に合う公式はありません。</p>}
      {units.map((u) => <section className="group" key={u.unit}>
        <h2>{u.unit}</h2>
        {u.source && <div className="pdf-buttons"><PdfButton source={u.source} text="元のPDFを見る" /></div>}
        {u.formulas.map((f) => <article className="formula" key={f.name}>
          <h3><Text src={f.name} /></h3>
          <div className="formula-tex">{splitFormula(f.tex).map((t) => <Tex key={t} tex={t} display />)}</div>
          <dl>{f.vars.map(([s, m]) => <div key={s}><dt><Tex tex={s} /></dt><dd><Text src={m} /></dd></div>)}</dl>
          <p className="condition"><strong>成立条件</strong><Text src={f.condition} /></p>
        </article>)}
      </section>)}
    </Layout>
  );
}
