import { Button } from '@ep/ui';

/**
 * Hiển thị câu hỏi tương tác: hỗ trợ các dạng chuẩn Cambridge
 * (Multiple Choice, Open Cloze/Fill Blank, Word Formation, Key Word Transformation, Reorder).
 */
export function QuestionRenderer({ question, value, onChange, disabled, feedback }) {
  const { type, payload } = question;

  if (type === 'MULTIPLE_CHOICE') {
    return (
      <div className="ep-stack">
        <div style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.45 }}>{payload.prompt}</div>
        <div className="ep-stack" style={{ gap: 10 }}>
          {payload.options.map((opt, idx) => {
            let cls = 'ep-option';
            if (feedback) {
              if (idx === feedback.correctAnswer) cls += ' ep-option-correct';
              else if (value === idx && !feedback.isCorrect) cls += ' ep-option-wrong';
            } else if (value === idx) {
              cls += ' ep-option-selected';
            }
            return (
              <button
                key={idx}
                type="button"
                className={cls}
                disabled={disabled}
                onClick={() => onChange(idx)}
              >
                <span className="ep-option-key">{String.fromCharCode(65 + idx)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'TRUE_FALSE') {
    return (
      <div className="ep-stack">
        <div style={{ fontWeight: 700, fontSize: 17 }}>{payload.prompt}</div>
        <div className="ep-row" style={{ gap: 12 }}>
          {[{ label: '✓ Đúng (True)', v: true }, { label: '✗ Sai (False)', v: false }].map((o) => {
            let cls = 'ep-option';
            if (feedback) {
              if (o.v === feedback.correctAnswer) cls += ' ep-option-correct';
              else if (value === o.v && !feedback.isCorrect) cls += ' ep-option-wrong';
            } else if (value === o.v) {
              cls += ' ep-option-selected';
            }
            return (
              <button
                key={String(o.v)}
                type="button"
                className={cls}
                style={{ flex: 1, justifyContent: 'center' }}
                disabled={disabled}
                onClick={() => onChange(o.v)}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'FILL_BLANK') {
    const parts = String(payload.prompt).split('___');
    return (
      <div className="ep-stack">
        <div style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.6 }}>
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span style={{ display: 'inline-block', minWidth: 110, borderBottom: '2.5px solid var(--primary)', padding: '0 8px', color: 'var(--primary)' }}>
                {value || '...'}
              </span>
              {parts.slice(1).join('___')}
            </>
          ) : payload.prompt}
        </div>
        <input
          className="ep-input"
          style={{ fontSize: 16, padding: '12px 14px' }}
          placeholder="Gõ từ / cụm từ còn thiếu..."
          value={value ?? ''}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  }

  if (type === 'WORD_FORMATION') {
    const parts = String(payload.prompt).split('___');
    return (
      <div className="ep-stack">
        <div className="ep-between">
          <span className="ep-badge ep-badge-primary">Cambridge Part 3 · Word Formation</span>
          <span className="ep-badge" style={{ background: '#1e1b4b', color: '#fff', letterSpacing: '0.06em' }}>
            Từ gốc: {payload.baseWord}
          </span>
        </div>
        <div style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.6 }}>
          {parts[0]}
          <span style={{ display: 'inline-block', minWidth: 120, borderBottom: '2.5px solid var(--primary)', padding: '0 8px', color: 'var(--primary)' }}>
            {value || '___'}
          </span>
          {parts.slice(1).join('___')}
        </div>
        <input
          className="ep-input"
          style={{ fontSize: 16, padding: '12px 14px' }}
          placeholder={`Biến đổi từ "${payload.baseWord}" cho đúng ngữ cảnh...`}
          value={value ?? ''}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  }

  if (type === 'KEYWORD_TRANSFORM') {
    const typed = String(value ?? '').trim();
    const wordCount = typed ? typed.split(/\s+/).length : 0;
    const kwRegex = new RegExp(`\\b${String(payload.keyWord).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const hasKeyWord = typed ? kwRegex.test(typed) : false;
    const inRange = wordCount >= payload.minWords && wordCount <= payload.maxWords;

    return (
      <div className="ep-stack" style={{ gap: 12 }}>
        <div className="ep-between">
          <span className="ep-badge ep-badge-premium">Cambridge Part 4 · Key Word Transformation</span>
          <span className="ep-muted" style={{ fontSize: 12.5 }}>
            Dùng <strong>{payload.minWords}–{payload.maxWords} từ</strong> · Giữ nguyên từ khóa
          </span>
        </div>

        <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--surface-2)' }}>
          <div className="ep-muted" style={{ fontSize: 12, marginBottom: 4 }}>Câu gốc:</div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>{payload.leadSentence}</div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <span className="ep-badge" style={{ background: '#1e1b4b', color: '#fff', fontSize: 14, padding: '5px 16px', letterSpacing: '0.08em' }}>
            {payload.keyWord}
          </span>
        </div>

        <div style={{ padding: '14px', borderRadius: 12, border: '1.5px solid var(--border)', background: 'var(--surface)' }}>
          <div style={{ fontSize: 16, lineHeight: 1.8 }}>
            {payload.prefix && <span>{payload.prefix} </span>}
            <span style={{ color: 'var(--primary)', fontWeight: 700, borderBottom: '2px dashed var(--primary)', padding: '0 6px' }}>
              {typed || '___________'}
            </span>
            {payload.suffix && <span> {payload.suffix}</span>}
          </div>
          <input
            className="ep-input"
            style={{ marginTop: 12, fontSize: 16 }}
            placeholder={`Điền cụm ${payload.minWords}–${payload.maxWords} từ (bắt buộc có "${payload.keyWord}")...`}
            value={value ?? ''}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="ep-between ep-muted" style={{ fontSize: 12, marginTop: 8 }}>
            <span style={{ color: typed && !hasKeyWord ? 'var(--danger)' : hasKeyWord ? 'var(--success)' : undefined }}>
              {hasKeyWord ? `✓ Đã chứa từ khóa "${payload.keyWord}"` : `• Cần chứa nguyên dạng "${payload.keyWord}"`}
            </span>
            <span style={{ color: typed && !inRange ? 'var(--warning)' : inRange ? 'var(--success)' : undefined }}>
              Số từ: <strong>{wordCount}</strong> / {payload.minWords}–{payload.maxWords}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'REORDER') {
    const selected = Array.isArray(value) ? value : [];
    const add = (t, i) => onChange([...selected, { t, i }]);
    const remove = (idx) => onChange(selected.filter((_, j) => j !== idx));
    return (
      <div className="ep-stack">
        <div style={{ fontWeight: 700, fontSize: 17 }}>{payload.prompt}</div>
        <div
          className="ep-card"
          style={{
            minHeight: 58, padding: 12, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center',
            background: 'var(--surface-2)',
          }}
        >
          {selected.length === 0 && <span className="ep-muted">Bấm chọn từng từ bên dưới để ghép thành câu đúng...</span>}
          {selected.map((s, idx) => (
            <Button key={idx} type="button" size="sm" disabled={disabled} onClick={() => remove(idx)}>
              {s.t}
            </Button>
          ))}
        </div>
        <div className="ep-row">
          {payload.tokens.map((t, i) => {
            const used = selected.some((s) => s.i === i);
            return (
              <Button key={i} type="button" size="sm" variant="secondary" disabled={disabled || used} onClick={() => add(t, i)}>
                {t}
              </Button>
            );
          })}
          {!disabled && selected.length > 0 && (
            <Button type="button" size="sm" variant="ghost" onClick={() => onChange([])}>Làm lại câu</Button>
          )}
        </div>
      </div>
    );
  }

  return <div className="ep-muted">Loại câu hỏi chưa hỗ trợ: {type}</div>;
}
