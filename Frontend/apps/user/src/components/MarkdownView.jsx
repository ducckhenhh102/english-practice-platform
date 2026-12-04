import { speakEnglish } from '@ep/ui';

/**
 * Hiển thị bài giảng ngữ pháp phong cách Test-English / British Council:
 * hỗ trợ tiêu đề, bảng công thức, hộp mẹo/cảnh báo (> 💡 / > ⚠️) và nút đọc câu ví dụ.
 */
export function MarkdownView({ content = '' }) {
  const lines = content.split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.startsWith('## ')) {
      blocks.push(
        <h2 key={i} style={{ marginTop: blocks.length ? 26 : 4, marginBottom: 10, fontSize: 20, color: 'var(--text)' }}>
          {inline(line.slice(3))}
        </h2>,
      );
      i++;
    } else if (line.startsWith('### ')) {
      blocks.push(<h3 key={i} style={{ marginTop: 18, marginBottom: 8, fontSize: 17 }}>{inline(line.slice(4))}</h3>);
      i++;
    } else if (line.startsWith('> ')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      const joined = quoteLines.join(' ');
      const isWarn = joined.includes('⚠️');
      blocks.push(
        <div key={`q-${i}`} className={`ep-callout ${isWarn ? 'ep-callout-warn' : ''}`}>
          {quoteLines.map((ql, idx) => <div key={idx} style={{ marginTop: idx ? 6 : 0 }}>{inline(ql)}</div>)}
        </div>,
      );
    } else if (line.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(<li key={i} style={{ marginBottom: 6 }}>{inline(lines[i].slice(2))}</li>);
        i++;
      }
      blocks.push(<ul key={`ul-${i}`} style={{ paddingLeft: 20, margin: '10px 0' }}>{items}</ul>);
    } else if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        const cells = lines[i].split('|').slice(1, -1).map((c) => c.trim());
        if (!cells.every((c) => /^[-:]+$/.test(c))) rows.push(cells);
        i++;
      }
      if (rows.length) {
        blocks.push(
          <div key={`tbl-${i}`} style={{ overflowX: 'auto', margin: '14px 0', border: '1px solid var(--border)', borderRadius: 12 }}>
            <table className="ep-table">
              <thead><tr>{rows[0].map((c, idx) => <th key={idx}>{inline(c)}</th>)}</tr></thead>
              <tbody>
                {rows.slice(1).map((r, rIdx) => (
                  <tr key={rIdx}>{r.map((c, cIdx) => <td key={cIdx}>{inline(c)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
    } else {
      blocks.push(<p key={i} style={{ margin: '10px 0' }}>{inline(line)}</p>);
      i++;
    }
  }
  return <div>{blocks}</div>;
}

function stripMd(s) {
  return s.replace(/\*\*/g, '').replace(/\*/g, '').trim();
}

function inline(text) {
  // Tách các cụm in đậm, hoặc cụm câu ví dụ in nghiêng (*...*) có thể chứa **từ nhấn mạnh** bên trong
  const tokens = [];
  let rest = text;
  let key = 0;

  const regex = /(\*(?!\*)([^*]|\*\*[^*]+\*\*)+\*(?!\*)|\*\*[^*]+\*\*)/g;
  let last = 0;
  let m;
  while ((m = regex.exec(rest)) !== null) {
    if (m.index > last) tokens.push(rest.slice(last, m.index));
    const raw = m[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push(<strong key={key++}>{raw.slice(2, -2)}</strong>);
    } else {
      const inner = raw.slice(1, -1);
      const plain = stripMd(inner);
      const canSpeak = plain.split(/\s+/).length >= 3 && /[a-zA-Z]/.test(plain);
      tokens.push(
        <span key={key++} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
          <em style={{ color: '#1e293b' }}>{renderBoldOnly(inner)}</em>
          {canSpeak && (
            <button
              type="button"
              onClick={() => speakEnglish(plain)}
              title="Nghe câu ví dụ"
              style={{ border: 'none', background: 'var(--surface-2)', borderRadius: 6, padding: '1px 6px', cursor: 'pointer', fontSize: 12 }}
            >
              🔊
            </button>
          )}
        </span>,
      );
    }
    last = m.index + raw.length;
  }
  if (last < rest.length) tokens.push(rest.slice(last));
  return tokens;
}

function renderBoldOnly(s) {
  return s.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith('**') && p.endsWith('**') ? <strong key={i} style={{ color: 'var(--primary)' }}>{p.slice(2, -2)}</strong> : p,
  );
}
