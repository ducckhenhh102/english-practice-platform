import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, CEFR_LEVELS, Card, LevelBadge, Spinner, api } from '@ep/ui';
import { InteractiveQuiz } from '../components/InteractiveQuiz.jsx';

const PARTS = [
  { id: '', label: 'Tất cả dạng bài' },
  { id: 'MULTIPLE_CHOICE', label: 'Part 1 · Ngữ cảnh' },
  { id: 'FILL_BLANK', label: 'Part 2 · Open Cloze' },
  { id: 'WORD_FORMATION', label: 'Part 3 · Word Formation' },
  { id: 'KEYWORD_TRANSFORM', label: 'Part 4 · Key Word Transformation' },
];

export function CambridgePage() {
  const [overview, setOverview] = useState(null);
  const [level, setLevel] = useState('A2');
  const [part, setPart] = useState('');

  useEffect(() => {
    api.get('/api/quizzes/cambridge-overview').then(setOverview).catch(() => setOverview([]));
  }, []);

  if (!overview) return <Spinner />;

  const active = overview.find((o) => o.level === level) || overview[0];

  return (
    <div className="ep-container ep-stack" style={{ gap: 22 }}>
      <div className="ep-between">
        <div>
          <span className="ep-badge ep-badge-primary" style={{ marginBottom: 8 }}>Phương pháp Cambridge English</span>
          <h1 style={{ margin: 0, fontSize: 28 }}>Luyện Use of English (A1 → B2 First)</h1>
          <div className="ep-muted" style={{ marginTop: 4 }}>
            Rèn phản xạ ngữ pháp & từ vựng trong ngữ cảnh thật qua các dạng bài chuẩn kỳ thi Cambridge: Open Cloze, Word Formation & Key Word Transformation.
          </div>
        </div>
        <Link to="/placement-test"><Button variant="secondary">🎯 Kiểm tra trình độ CEFR</Button></Link>
      </div>

      {/* 4 thẻ kỳ thi Cambridge */}
      <div className="ep-grid-4">
        {overview.map((o) => {
          const meta = CEFR_LEVELS.find((c) => c.code === o.level);
          const selected = level === o.level;
          return (
            <Card
              key={o.level}
              hover
              onClick={() => { setLevel(o.level); setPart(''); }}
              style={{
                cursor: 'pointer',
                borderTop: `4px solid ${meta?.color}`,
                borderColor: selected ? meta?.color : undefined,
                background: selected ? 'var(--primary-soft)' : undefined,
              }}
            >
              <div className="ep-between" style={{ marginBottom: 8 }}>
                <LevelBadge level={o.level} />
                {o.locked ? <span className="ep-badge ep-badge-premium">★ Pro</span> : <span className="ep-badge ep-badge-free">Mở</span>}
              </div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{o.examName}</div>
              <div className="ep-muted" style={{ fontSize: 13, marginTop: 4 }}>
                {o.totalQuestions} câu luyện tập · {o.byType.KEYWORD_TRANSFORM} câu Transformation
              </div>
            </Card>
          );
        })}
      </div>

      {/* Chọn dạng bài Use of English */}
      {active && (
        <div className="ep-between">
          <div className="ep-tabs">
            {PARTS.map((p) => {
              const count = p.id ? active.byType[p.id] : active.totalQuestions;
              if (p.id && count === 0) return null;
              return (
                <button
                  key={p.id || 'all'}
                  type="button"
                  className={`ep-tab ${part === p.id ? 'ep-tab-active' : ''}`}
                  onClick={() => setPart(p.id)}
                >
                  {p.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Trình làm bài Cambridge */}
      <InteractiveQuiz source={`cambridge:${level}`} type={part || undefined} />
    </div>
  );
}
