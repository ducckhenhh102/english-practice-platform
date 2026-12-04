import { useEffect, useRef, useState } from 'react';
import { Button, Card, LevelBadge, Spinner, TierBadge, api } from '@ep/ui';
import { ListeningRunner } from '../components/SkillRunners.jsx';

export function ListeningPage() {
  const [list, setList] = useState(null);
  const [selectedSlug, setSelectedSlug] = useState('');
  const [levelTab, setLevelTab] = useState('ALL');
  const runnerRef = useRef(null);

  useEffect(() => {
    api.get('/api/skills/listening').then((rows) => {
      setList(rows);
      const firstOpen = rows.find((r) => !r.locked) || rows[0];
      if (firstOpen) setSelectedSlug(firstOpen.slug);
    }).catch(() => setList([]));
  }, []);

  function openLesson(slug) {
    setSelectedSlug(slug);
    setTimeout(() => runnerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  }

  if (!list) return <Spinner />;

  const filtered = levelTab === 'ALL'
    ? list
    : levelTab === 'L1'
      ? list.filter((x) => x.order <= 20)
      : levelTab === 'L2'
        ? list.filter((x) => x.order > 20 && x.order <= 40)
        : levelTab === 'L3'
          ? list.filter((x) => x.order > 40 && x.order <= 60)
          : levelTab === 'L4'
            ? list.filter((x) => x.order > 60 && x.order <= 80)
            : list.filter((x) => x.order > 80);

  return (
    <div className="ep-container ep-stack" style={{ gap: 22 }}>
      <div className="ep-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="ep-badge ep-badge-primary" style={{ marginBottom: 8 }}>🎧 Cambridge Prepare · Listening (Level 1 → 5)</span>
          <h1 style={{ margin: 0, fontSize: 28 }}>Luyện Nghe đủ {list.length} Unit với Audio Bản xứ</h1>
          <div className="ep-muted" style={{ marginTop: 4 }}>
            Nghe trực tiếp file audio từ đề thi & bài tập Cambridge Prepare, trả lời câu hỏi và đối chiếu Tapescript sau khi nộp bài.
          </div>
        </div>

        <div className="ep-tabs">
          {[
            { id: 'ALL', label: `Tất cả (${list.length})` },
            { id: 'L1', label: `A1 · Level 1 (${list.filter((x) => x.order <= 20).length})` },
            { id: 'L2', label: `A2 · Level 2 (${list.filter((x) => x.order > 20 && x.order <= 40).length})` },
            { id: 'L3', label: `A2 · Level 3 (${list.filter((x) => x.order > 40 && x.order <= 60).length})` },
            { id: 'L4', label: `B1 · Level 4 (${list.filter((x) => x.order > 60 && x.order <= 80).length})` },
            { id: 'L5', label: `B1+ · Level 5 (${list.filter((x) => x.order > 80).length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`ep-tab ${levelTab === t.id ? 'ep-tab-active' : ''}`}
              onClick={() => setLevelTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={runnerRef} style={{ scrollMarginTop: 80 }}>
        {selectedSlug && <ListeningRunner slug={selectedSlug} />}
      </div>

      <div className="ep-grid">
        {filtered.map((item) => {
          const active = selectedSlug === item.slug;
          return (
            <Card
              key={item.slug}
              hover
              onClick={() => openLesson(item.slug)}
              style={{
                cursor: 'pointer',
                borderColor: active ? 'var(--primary)' : undefined,
                background: active ? 'var(--primary-soft)' : undefined,
              }}
            >
              <div className="ep-between" style={{ marginBottom: 6 }}>
                <LevelBadge level={item.level} />
                <TierBadge tier={item.accessTier} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{item.title}</div>
              <div className="ep-muted" style={{ fontSize: 13, marginTop: 4 }}>{item.summary}</div>
              <div className="ep-between" style={{ marginTop: 10 }}>
                <span className="ep-muted" style={{ fontSize: 12.5 }}>
                  {item.lockReason === 'PREMIUM_REQUIRED'
                    ? '🔒 Gói Pro'
                    : item.lockReason === 'SEQUENCE_LOCKED'
                      ? '⏳ Học bài trước để mở'
                      : `🎧 ${item.questionCount} câu hỏi`}
                </span>
                <Button size="sm" variant={active ? 'primary' : 'secondary'} type="button">
                  {active ? 'Đang mở ↑' : item.locked ? 'Đã khóa' : 'Nghe bài này →'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
