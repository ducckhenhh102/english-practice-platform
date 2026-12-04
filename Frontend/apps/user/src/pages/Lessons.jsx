import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Button, CEFR_LEVELS, Card, LevelBadge, LEVEL_MAP, ProgressBar, Spinner, TierBadge, api, qs, useAuth,
} from '@ep/ui';

export function LessonsPage() {
  const [sp, setSp] = useSearchParams();
  const level = sp.get('level') || '';
  const { user } = useAuth();
  const [lessons, setLessons] = useState(null);
  const [subBook, setSubBook] = useState('ALL');

  function selectLevel(lv) {
    setSubBook('ALL');
    if (lv) setSp({ level: lv });
    else setSp({});
  }

  useEffect(() => {
    setLessons(null);
    api.get(`/api/grammar/lessons${qs({ level })}`).then(setLessons).catch(() => setLessons([]));
  }, [level]);

  const doneCount = lessons ? lessons.filter((l) => l.completed).length : 0;
  const activeMeta = level ? LEVEL_MAP[level] : null;

  return (
    <div className="ep-container ep-stack" style={{ gap: 22 }}>
      <div className="ep-between">
        <div>
          <h1 style={{ margin: 0, fontSize: 28 }}>Ngữ pháp trọng tâm A1 → B2</h1>
          <div className="ep-muted" style={{ marginTop: 4 }}>
            Lý thuyết trình bày bằng bảng đối chiếu trực quan kèm hộp cảnh báo lỗi sai và bài tập giải thích từng câu.
          </div>
        </div>
        {user && lessons && lessons.length > 0 && (
          <Card style={{ padding: '12px 18px', minWidth: 230 }}>
            <div className="ep-between" style={{ fontSize: 13, marginBottom: 6 }}>
              <span className="ep-muted">Tiến độ hoàn thành</span>
              <strong>{doneCount}/{lessons.length} bài</strong>
            </div>
            <ProgressBar value={doneCount} max={lessons.length} />
          </Card>
        )}
      </div>

      <div className="ep-tabs">
        <button type="button" className={`ep-tab ${level === '' ? 'ep-tab-active' : ''}`} onClick={() => selectLevel('')}>
          Tất cả (A1–B2)
        </button>
        {CEFR_LEVELS.map((lv) => (
          <button
            key={lv.code}
            type="button"
            className={`ep-tab ${level === lv.code ? 'ep-tab-active' : ''}`}
            onClick={() => selectLevel(lv.code)}
          >
            <strong>{lv.code}</strong> · {lv.name}
          </button>
        ))}
      </div>

      {activeMeta && (
        <div className="ep-callout" style={{ margin: 0, borderLeftColor: activeMeta.color }}>
          <strong>Ngữ pháp {activeMeta.code} ({activeMeta.en}):</strong> {activeMeta.desc}
        </div>
      )}

      {(level === 'A2' || level === 'B1') && lessons && (
        <div className="ep-tabs">
          {(level === 'A2'
            ? [
                { id: 'ALL', label: `Tất cả A2 (${lessons.length})` },
                { id: 'P1', label: `A2 · Level 2 (${lessons.filter((l) => l.order <= 40).length})` },
                { id: 'P2', label: `A2 · Level 3 KET (${lessons.filter((l) => l.order > 40).length})` },
              ]
            : [
                { id: 'ALL', label: `Tất cả B1 (${lessons.length})` },
                { id: 'P1', label: `B1 · Level 4 (${lessons.filter((l) => l.order <= 80).length})` },
                { id: 'P2', label: `B1+ · Level 5 PET (${lessons.filter((l) => l.order > 80).length})` },
              ]
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              className={`ep-tab ${subBook === b.id ? 'ep-tab-active' : ''}`}
              onClick={() => setSubBook(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>
      )}

      {!lessons ? <Spinner /> : (
        <div className="ep-grid">
          {((level === 'A2' || level === 'B1') && subBook !== 'ALL'
            ? lessons.filter((l) => {
                const split = level === 'A2' ? 40 : 80;
                return subBook === 'P1' ? l.order <= split : l.order > split;
              })
            : lessons
          ).map((l, idx) => (
            <Card key={l.id} hover className="ep-stack" style={{ justifyContent: 'space-between' }}>
              <div className="ep-stack" style={{ gap: 8 }}>
                <div className="ep-between">
                  <div className="ep-row" style={{ gap: 6 }}>
                    <LevelBadge level={l.level} showName />
                    {l.completed && <span className="ep-badge ep-badge-free">✓ Đã hoàn thành</span>}
                  </div>
                  <TierBadge tier={l.accessTier} />
                </div>
                <div className="ep-muted" style={{ fontSize: 12, fontWeight: 700 }}>CHUYÊN ĐỀ {idx + 1}</div>
                <h3 style={{ margin: 0, fontSize: 18.5 }}>{l.title}</h3>
                <p className="ep-muted" style={{ margin: 0, fontSize: 13.5 }}>{l.summary}</p>
              </div>

              <div className="ep-between" style={{ marginTop: 12 }}>
                <span className="ep-muted" style={{ fontSize: 13 }}>✍️ {l.questionCount} câu hỏi thực hành</span>
                {l.lockReason === 'PREMIUM_REQUIRED' ? (
                  <Link to="/pricing"><Button size="sm" variant="secondary">🔒 Mở khóa Pro</Button></Link>
                ) : l.lockReason === 'SEQUENCE_LOCKED' || l.locked ? (
                  <Button size="sm" variant="secondary" disabled>⏳ Học bài trước</Button>
                ) : (
                  <Link to={`/grammar/${l.slug}`}><Button size="sm">{l.completed ? 'Ôn lại bài' : 'Học bài →'}</Button></Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
