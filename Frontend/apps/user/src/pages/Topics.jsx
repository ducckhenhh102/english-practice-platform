import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AudioButton, Button, CEFR_LEVELS, Card, LevelBadge, LEVEL_MAP, ProgressBar, Spinner, TierBadge, api, qs, useAuth,
} from '@ep/ui';

export function TopicsPage() {
  const [sp, setSp] = useSearchParams();
  const level = sp.get('level') || '';
  const { user } = useAuth();
  const [topics, setTopics] = useState(null);
  const [subBook, setSubBook] = useState('ALL');
  const [q, setQ] = useState('');
  const [hits, setHits] = useState(null);

  function selectLevel(lv) {
    setSubBook('ALL');
    if (lv) setSp({ level: lv });
    else setSp({});
  }

  useEffect(() => {
    setTopics(null);
    api.get(`/api/vocabulary/topics${qs({ level })}`).then(setTopics).catch(() => setTopics([]));
  }, [level]);

  async function search(e) {
    e.preventDefault();
    if (!q.trim()) { setHits(null); return; }
    setHits(await api.get(`/api/vocabulary/search${qs({ q: q.trim() })}`));
  }

  const activeMeta = level ? LEVEL_MAP[level] : null;

  return (
    <div className="ep-container ep-stack" style={{ gap: 22 }}>
      <div className="ep-between">
        <div>
          <h1 style={{ margin: 0, fontSize: 28 }}>Kho Từ vựng theo Chủ đề (A1 → B2)</h1>
          <div className="ep-muted" style={{ marginTop: 4 }}>
            Mỗi chủ đề gồm bộ từ cốt lõi có phát âm bản xứ, ví dụ song ngữ, thẻ lật 3D và trò chơi ghép thẻ.
          </div>
        </div>
        <form className="ep-row" onSubmit={search}>
          <input
            className="ep-input"
            style={{ width: 240 }}
            placeholder="Tra nhanh từ tiếng Anh / Việt..."
            value={q}
            onChange={(e) => { setQ(e.target.value); if (!e.target.value) setHits(null); }}
          />
          <Button variant="secondary">Tra từ</Button>
        </form>
      </div>

      {/* Bộ lọc cấp độ chuẩn A1 -> B2 */}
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
          <strong>Cấp độ {activeMeta.code} ({activeMeta.en}):</strong> {activeMeta.desc}
        </div>
      )}

      {(level === 'A2' || level === 'B1') && topics && (
        <div className="ep-tabs">
          {(level === 'A2'
            ? [
                { id: 'ALL', label: `Tất cả A2 (${topics.length})` },
                { id: 'P1', label: `A2 · Level 2 (${topics.filter((t) => t.order <= 40).length})` },
                { id: 'P2', label: `A2 · Level 3 KET (${topics.filter((t) => t.order > 40).length})` },
              ]
            : [
                { id: 'ALL', label: `Tất cả B1 (${topics.length})` },
                { id: 'P1', label: `B1 · Level 4 (${topics.filter((t) => t.order <= 80).length})` },
                { id: 'P2', label: `B1+ · Level 5 PET (${topics.filter((t) => t.order > 80).length})` },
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

      {hits && (
        <Card className="ep-stack">
          <div className="ep-between">
            <strong>Từ điển nhanh ({hits.length} kết quả)</strong>
            <Button size="sm" variant="secondary" onClick={() => setHits(null)}>Đóng</Button>
          </div>
          {hits.length === 0 ? (
            <div className="ep-muted">Không tìm thấy từ phù hợp trong các chủ đề bạn đang có quyền truy cập.</div>
          ) : (
            <div className="ep-stack" style={{ gap: 10 }}>
              {hits.map((w) => (
                <div key={w.id} className="ep-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>
                  <div className="ep-row">
                    <strong>{w.term}</strong>
                    {w.ipa && <span className="ep-muted">{w.ipa}</span>}
                    {w.partOfSpeech && <span className="ep-badge">{w.partOfSpeech}</span>}
                    <AudioButton audioUrl={w.audioUrl} text={w.term} />
                  </div>
                  <div style={{ fontWeight: 500 }}>{w.meaningVi}</div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {!topics ? <Spinner /> : (
        <div className="ep-grid">
          {((level === 'A2' || level === 'B1') && subBook !== 'ALL'
            ? topics.filter((t) => {
                const split = level === 'A2' ? 40 : 80;
                return subBook === 'P1' ? t.order <= split : t.order > split;
              })
            : topics
          ).map((t) => {
            const lvColor = LEVEL_MAP[t.level]?.color || 'var(--primary)';
            return (
              <Card key={t.id} hover className="ep-stack" style={{ justifyContent: 'space-between' }}>
                <div className="ep-stack" style={{ gap: 8 }}>
                  <div className="ep-between">
                    <LevelBadge level={t.level} showName />
                    <TierBadge tier={t.accessTier} />
                  </div>
                  <h3 style={{ margin: '4px 0 0', fontSize: 19 }}>{t.name}</h3>
                  <p className="ep-muted" style={{ margin: 0, fontSize: 13.5 }}>{t.description}</p>
                </div>

                <div className="ep-stack" style={{ gap: 10, marginTop: 10 }}>
                  {user && !t.locked && (
                    <div>
                      <div className="ep-between ep-muted" style={{ fontSize: 12, marginBottom: 4 }}>
                        <span>Đã học</span>
                        <strong>{t.learnedCount || 0}/{t.wordCount} từ</strong>
                      </div>
                      <ProgressBar value={t.learnedCount || 0} max={t.wordCount || 1} color={lvColor} height={6} />
                    </div>
                  )}

                  <div className="ep-between">
                    <span className="ep-muted" style={{ fontSize: 13 }}>📚 {t.wordCount} từ vựng cốt lõi</span>
                    {t.lockReason === 'PREMIUM_REQUIRED' ? (
                      <Link to="/pricing"><Button size="sm" variant="secondary">🔒 Mở khóa Pro</Button></Link>
                    ) : t.lockReason === 'SEQUENCE_LOCKED' || t.locked ? (
                      <Button size="sm" variant="secondary" disabled>⏳ Học bài trước</Button>
                    ) : (
                      <Link to={`/topics/${t.slug}`}><Button size="sm">Vào học →</Button></Link>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
