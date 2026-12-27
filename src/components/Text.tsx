import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-ini';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-sql';
import type { L10n } from '../lib/schema';
import { useStore } from '../store/store';
import { useT } from '../hooks/useT';
import { Icon } from './Icon';

/**
 * Typeset plain-text maths the way the professor writes it: H0 → H₀ (italic variable + subscript),
 * z0,025 → z₀,₀₂₅, Oi / Ei → Oᵢ / Eᵢ, S1, K5, s0, x1, Q1… Only exact patterns are touched
 * (a letter from a short list directly followed by its index), so ordinary words are left alone.
 */
const MATH_RE = /(?<![\p{L}\d_])(?:(z|t|χ²)(0,\d+(?:\s?;\s?(?:\d+|ν|n\s?[−-]\s?1))?)|([HZTKQSOEpsxyzc]|µ|μ|σ|θ|α|β)(\d{1,2})|([OEx])(i)|(x̄|ȳ|[αβσµμνθχλπ]))(?![\p{L}\d])/gu;
/** exported for the unit test only */
export const MATH_RE_FOR_TEST = MATH_RE;
function mathify(s: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of s.matchAll(MATH_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(s.slice(last, idx));
    const base = m[1] ?? m[3] ?? m[5] ?? m[7];
    const sub = m[2] ?? m[4] ?? m[6];
    out.push(
      <span key={`${key}-m${i++}`} className="math-var">
        {base}
        {sub && <sub>{sub}</sub>}
      </span>
    );
    last = idx + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out.length ? out : [s];
}

/** Inline markdown: **bold**, *italic*, `code`, $tex$, [link](url). */
function inline(s: string, key = 0): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\$[^$]+\$|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(...mathify(s.slice(last, m.index), `${key}-t${i}`));
    const tok = m[0];
    const k = `${key}-${i++}`;
    if (tok.startsWith('**')) out.push(<strong key={k}>{inline(tok.slice(2, -2), i)}</strong>);
    else if (tok.startsWith('`')) out.push(<code key={k}>{tok.slice(1, -1)}</code>);
    else if (tok.startsWith('$')) out.push(<Tex key={k} tex={tok.slice(1, -1)} />);
    else if (tok.startsWith('[')) {
      const mm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok)!;
      out.push(
        <a key={k} href={mm[2]} target={mm[2].startsWith('http') ? '_blank' : undefined} rel="noreferrer">
          {mm[1]}
        </a>
      );
    } else out.push(<em key={k}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < s.length) out.push(...mathify(s.slice(last), `${key}-e`));
  return out;
}

/** Splits on blank lines, but keeps a ``` fenced block in one piece. */
function splitBlocks(text: string): string[] {
  const out: string[] = [];
  for (const part of text.split(/(```[\s\S]*?```)/)) {
    if (part.startsWith('```')) out.push(part);
    else out.push(...part.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean));
  }
  return out;
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

/** Block markdown: paragraphs, - lists, 1. lists, | tables |, ``` code ```. */
export function Md({ text, className = '' }: { text: string; className?: string }) {
  const blocks = useMemo(() => splitBlocks(text), [text]);
  return (
    <div className={`prose-rev ${className}`}>
      {blocks.map((b, i) => {
        if (b.startsWith('```'))
          return (
            <pre key={i} className="scroll-thin my-3 overflow-x-auto rounded-lg border border-line bg-surface2/70 px-3 py-2 font-mono text-[12.5px] leading-relaxed lg:text-[14px]">
              {b.replace(/^```\w*\n?/, '').replace(/\n?```$/, '')}
            </pre>
          );
        const lines = b.split('\n');
        if (lines.length >= 2 && lines.every((l) => l.trim().startsWith('|'))) {
          const rows = lines.filter((l) => !/^\s*\|?[\s:|-]+\|?\s*$/.test(l)).map(cells);
          const [head, ...body] = rows;
          return (
            <div key={i} className="my-3 overflow-x-auto">
              <table className="min-w-[280px] border-collapse text-center text-sm lg:text-[15px]">
                <tbody>
                  {[head, ...body].map((r, ri) => (
                    <tr key={ri} className={ri === 0 ? 'bg-surface2 font-semibold' : 'border-t border-line'}>
                      {r.map((c, ci) => (
                        <td key={ci} className={`border border-line px-3 py-1.5 ${ci === 0 ? 'text-left font-semibold' : 'tabular-nums'}`}>
                          {inline(c, ci)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (lines.every((l) => /^\s*[-•]\s/.test(l)))
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\s*[-•]\s/, ''), j)}</li>
              ))}
            </ul>
          );
        if (lines.every((l) => /^\s*\d+[.)]\s/.test(l)))
          return (
            <ol key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\s*\d+[.)]\s/, ''), j)}</li>
              ))}
            </ol>
          );
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {inline(l, j)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

/** Localised text. In bilingual mode, French is shown alongside the chosen language. */
export function L({ v, md = false, className = '', inlineOnly = false }: { v: L10n | string | undefined; md?: boolean; className?: string; inlineOnly?: boolean }) {
  const lang = useStore((s) => s.lang);
  const bilingual = useStore((s) => s.bilingual);
  const { t } = useT();
  if (v === undefined) return null;
  if (typeof v === 'string') return md ? <Md text={v} className={className} /> : <span className={className}>{inlineOnly ? inline(v) : v}</span>;
  const main = v[lang] || v.fr;
  const fallback = lang !== 'fr' && !v[lang];
  const render = (s: string) => (md ? <Md text={s} /> : <>{inline(s)}</>);
  if (bilingual && lang !== 'fr' && !fallback) {
    return (
      <span className={`grid gap-1 ${md ? 'sm:grid-cols-2 sm:gap-4' : ''} ${className}`}>
        <span lang="fr" className="block">
          {render(v.fr)}
        </span>
        <span lang={lang === 'dar' ? 'ar-Latn' : 'en'} className="block border-l-2 border-accent2/60 pl-2 text-muted">
          {render(main)}
        </span>
      </span>
    );
  }
  const Tag = md ? 'div' : 'span';
  return (
    <Tag className={className} title={bilingual && lang === 'fr' ? undefined : undefined}>
      {render(main)}
      {fallback && (
        <span className="chip ml-1 !px-1.5 !py-0 align-middle" title={t('lang.fallback')}>
          FR
        </span>
      )}
    </Tag>
  );
}

type Katex = typeof import('katex');
let katexLib: Katex | null = null;
let katexLoading: Promise<Katex> | null = null;
/** KaTeX (≈260 KB) is loaded only when a formula is first displayed. */
function loadKatex(): Promise<Katex> {
  katexLoading ??= Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(([m]) => (katexLib = (m as unknown as { default: Katex }).default ?? m));
  return katexLoading;
}

export function Tex({ tex, block = false }: { tex: string; block?: boolean }) {
  const [k, setK] = useState<Katex | null>(katexLib);
  useEffect(() => {
    if (!k) loadKatex().then(setK);
  }, [k]);
  const html = useMemo(() => {
    if (!k) return null;
    try {
      return k.renderToString(tex, { displayMode: block, throwOnError: false, strict: false });
    } catch {
      return tex;
    }
  }, [tex, block, k]);
  if (html === null) return block ? <div className="my-2 font-mono text-sm text-muted">{tex}</div> : <span className="font-mono text-muted">{tex}</span>;
  return block ? <div className="my-2 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Guesses the language of a code snippet that has none (worked steps, exercise solutions). */
export function guessLang(code: string, fallback: string): string {
  if (/^\s*(<|\/\/ Dans .*\.xml)/.test(code)) return 'xml';
  if (/\b(setContentView|findViewById|@Override|R\.(layout|id|string)|public class|protected void|super\.on|getIntent|putExtra|startActivity|setResult|new Intent)\b|@Override/.test(code)) return 'java';
  return fallback;
}

/** Code block: copy button, and a line-wrap switch on phones when a line is too long for the screen. */
export function Code({ code, lang = 'bash', className = '' }: { code: string; lang?: string; className?: string }) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);
  const [wrap, setWrap] = useState(false);
  const html = useMemo(() => {
    const g = Prism.languages[lang === 'text' ? 'plain' : lang];
    return g ? Prism.highlight(code, g, lang) : code.replace(/[<&]/g, (c) => (c === '<' ? '&lt;' : '&amp;'));
  }, [code, lang]);
  const long = useMemo(() => code.split('\n').some((l) => l.length > 38), [code]);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(id);
  }, [copied]);
  const copy = () => {
    navigator.clipboard?.writeText(code).then(
      () => setCopied(true),
      () => undefined
    );
  };
  const btn = 'inline-flex min-h-[32px] items-center gap-1 rounded-md px-2 text-[11.5px] font-semibold text-muted transition hover:bg-surface hover:text-fg';
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface2 text-[13px] leading-relaxed lg:text-[14.5px] ${className}`}>
      <div className="flex items-center justify-end gap-1 border-b border-line/70 px-1.5 font-sans print:hidden">
        <span className="mr-auto pl-1.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">{lang === 'text' ? '' : lang}</span>
        {long && (
          <button type="button" className={`${btn} sm:hidden`} onClick={() => setWrap(!wrap)} aria-pressed={wrap}>
            <Icon name="list" size={13} /> {t(wrap ? 'code.scroll' : 'code.wrap')}
          </button>
        )}
        <button type="button" className={`${btn} ${copied ? '!text-ok' : ''}`} onClick={copy} data-testid="copy-code">
          <Icon name={copied ? 'check' : 'copy'} size={13} /> <span aria-live="polite">{t(copied ? 'code.copied' : 'code.copy')}</span>
        </button>
      </div>
      <pre className={`p-3 ${wrap ? 'whitespace-pre-wrap [overflow-wrap:anywhere]' : 'scroll-thin overflow-x-auto'}`}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}
