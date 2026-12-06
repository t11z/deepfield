import { React, cx, reg } from './util.js';

export function Table({ columns = [], rows = [], rowKey = 'id', selectedKey, onSelect, caption, size, className, ...rest }) {
  const cell = (c) => cx(c.lead && 'ts-table__lead', c.mono && 'ts-table__mono', c.align === 'right' && 'ts-table__right');
  return (
    <table className={cx('ts-table', onSelect && 'ts-table--selectable', reg(size), className)} {...rest}>
      {caption ? <caption style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{caption}</caption> : null}
      <thead><tr>{columns.map((c) => <th key={c.key} scope="col" className={c.align === 'right' ? 'ts-table__right' : undefined} style={c.width ? { width: c.width } : undefined}>{c.label}</th>)}</tr></thead>
      <tbody>
        {rows.map((row, i) => {
          const k = row[rowKey] !== undefined ? row[rowKey] : i, sel = selectedKey !== undefined && selectedKey === k;
          return (
            <tr key={k} aria-selected={selectedKey !== undefined ? sel : undefined} tabIndex={onSelect ? 0 : undefined}
              onClick={onSelect ? () => onSelect(k, row) : undefined}
              onKeyDown={onSelect ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(k, row); } } : undefined}>
              {columns.map((c) => <td key={c.key} className={cell(c) || undefined}>{c.render ? c.render(row[c.key], row) : row[c.key]}</td>)}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function Stat({ label, value, unit, delta, deltaTone, size, className, ...rest }) {
  return (
    <div className={cx('ts-stat', reg(size), className)} {...rest}>
      <div className="ts-label">{label}</div>
      <div className="ts-stat__value">{value}{unit ? <span className="ts-stat__unit">{unit}</span> : null}</div>
      {delta ? <div className={cx('ts-stat__delta', deltaTone && 'ts-stat__delta--' + deltaTone)}>{delta}</div> : null}
    </div>
  );
}

export function StatGroup({ size, className, children, ...rest }) {
  return <div className={cx('ts-statgroup', reg(size), className)} {...rest}>{children}</div>;
}

export function KeyValue({ items = [], className, ...rest }) {
  return (
    <dl className={cx('ts-kv', className)} {...rest}>
      {items.map((it, i) => { const k = Array.isArray(it) ? it[0] : it.label, v = Array.isArray(it) ? it[1] : it.value;
        return <React.Fragment key={i}><dt>{k}</dt><dd>{v}</dd></React.Fragment>; })}
    </dl>
  );
}

export function Sparkline({ values = [], width = 96, height = 28, end = true, label, className, ...rest }) {
  if (values.length < 2) return null;
  const min = Math.min.apply(null, values), max = Math.max.apply(null, values), span = max - min || 1, pad = 3;
  const pts = values.map((v, i) => [pad + (i / (values.length - 1)) * (width - pad * 2), pad + (1 - (v - min) / span) * (height - pad * 2)]);
  const last = pts[pts.length - 1];
  return (
    <svg className={cx('ts-spark', className)} width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label || 'Trend'} {...rest}>
      <polyline className="ts-spark__line" points={pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')} />
      {end ? <circle className="ts-spark__end" cx={last[0]} cy={last[1]} r="2.2" /> : null}
    </svg>
  );
}

// A deliberately small highlighter: comments, YAML/JSON keys, quoted strings, the command word in shell lines.
function paint(line, lang, i) {
  const c = /^(\s*)(#|\/\/)(.*)$/.exec(line);
  if (c) return <span key={i} className="ts-code__c">{line + '\n'}</span>;
  if (lang === 'yaml' || lang === 'json') {
    const m = /^(\s*-?\s*)("?[\w.-]+"?)(\s*:)(.*)$/.exec(line);
    if (m) return <span key={i}>{m[1]}<span className="ts-code__k">{m[2]}</span>{m[3]}{m[4].trim() ? <span className="ts-code__s">{m[4]}</span> : m[4]}{'\n'}</span>;
  }
  if (lang === 'bash' || lang === 'sh') {
    const m = /^(\s*\$?\s*)(\S+)(.*)$/.exec(line);
    if (m) return <span key={i}>{m[1]}<span className="ts-code__k">{m[2]}</span>{m[3]}{'\n'}</span>;
  }
  return <span key={i}>{line + '\n'}</span>;
}

export function CodeBlock({ title, lang = 'text', code = '', copy = true, className, ...rest }) {
  const [done, setDone] = React.useState(false);
  const onCopy = () => { try { navigator.clipboard.writeText(code); } catch (e) { /* clipboard unavailable */ } setDone(true); setTimeout(() => setDone(false), 1400); };
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <div className={cx('ts-code', className)} {...rest}>
      {title || copy ? (
        <div className="ts-code__head">
          <span className="ts-label">{title || lang}</span>
          {copy ? <button type="button" className="ts-code__copy ts-label" onClick={onCopy}>{done ? 'Copied' : 'Copy'}</button> : null}
        </div>
      ) : null}
      <pre><code>{lines.map((l, i) => paint(l, lang, i))}</code></pre>
    </div>
  );
}

export function InlineCode({ className, children, ...rest }) { return <code className={cx('ts-icode', className)} {...rest}>{children}</code>; }
