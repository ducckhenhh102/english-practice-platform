import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, LevelBadge, ProgressBar, Spinner, TierBadge, api } from '@ep/ui';

const STAGES = [
  { id: 'L1', label: 'Chặng 1 · A1 (Level 1)', desc: 'Nền tảng giao tiếp cơ bản · Miễn phí Unit 1' },
  { id: 'L2', label: 'Chặng 2 · A2 (Level 2)', desc: 'Sơ cấp nâng cao · Đời sống & Du lịch' },
  { id: 'L3', label: 'Chặng 3 · A2+ (Level 3 KET)', desc: 'Luyện thi Cambridge A2 Key for Schools' },
  { id: 'L4', label: 'Chặng 4 · B1 (Level 4)', desc: 'Trung cấp · Tư duy & Giao tiếp tự tin' },
  { id: 'L5', label: 'Chặng 5 · B1+ (Level 5 PET)', desc: 'Luyện thi Cambridge B1 Preliminary' },
];

export function UnitsPage() {
  const [units, setUnits] = useState(null);
  const [stageTab, setStageTab] = useState('L1');

  useEffect(() => {
    api.get('/api/skills/units').then((rows) => {
      setUnits(rows);
      const current = rows.find((u) => !u.locked && !u.completed) || rows[0];
      if (current?.book) setStageTab(current.book);
    }).catch(() => setUnits([]));
  }, []);

  if (!units) return <Spinner />;

  const completedTotal = units.filter((u) => u.completed).length;
  const nextUnit = units.find((u) => !u.locked && !u.completed) || units.find((u) => !u.locked);
  const activeStage = STAGES.find((s) => s.id === stageTab) || STAGES[0];
  const stageUnits = units.filter((u) => u.book === stageTab);
  const stageDone = stageUnits.filter((u) => u.completed).length;

  return (
    <div className="ep-container ep-stack" style={{ gap: 22 }}>
      {/* Header Lộ trình */}
      <Card style={{ padding: 24, background: 'linear-gradient(135deg, var(--primary-soft) 0%, var(--surface) 100%)', borderColor: 'var(--primary)' }}>
        <div className="ep-between" style={{ flexWrap: 'wrap', gap: 16 }}>
          <div style={{ maxWidth: 640 }}>
            <span className="ep-badge ep-badge-primary" style={{ marginBottom: 8 }}>🧭 LỘ TRÌNH HỌC TUẦN TỰ · A1 → B1+</span>
            <h1 style={{ margin: 0, fontSize: 28 }}>Học theo Lộ trình từng Unit</h1>
            <p className="ep-muted" style={{ margin: '6px 0 0' }}>
              Hoàn thành từng Unit theo đúng thứ tự (Từ vựng + Ngữ pháp + Nghe + Nói) để mở khóa Unit tiếp theo.
              Tài khoản thường được học miễn phí <strong>Unit 1 của A1</strong>; nâng cấp Pro để mở toàn bộ 100 Unit.
            </p>
          </div>

          <div className="ep-stack" style={{ minWidth: 250, gap: 8 }}>
            <div className="ep-between" style={{ fontSize: 13 }}>
              <span className="ep-muted">Tiến độ toàn lộ trình</span>
              <strong>{completedTotal} / {units.length} Unit</strong>
            </div>
            <ProgressBar value={completedTotal} max={units.length || 1} height={8} />
            {nextUnit && (
              <Link to={`/units/${nextUnit.unit}`}>
                <Button style={{ width: '100%' }}>
                  ▶ Học tiếp: {nextUnit.level} Unit {nextUnit.displayUnit} →
                </Button>
              </Link>
            )}
          </div>
        </div>
      </Card>

      {/* Chọn Chặng lộ trình (5 chặng) */}
      <div className="ep-tabs">
        {STAGES.map((s) => {
          const list = units.filter((u) => u.book === s.id);
          const done = list.filter((u) => u.completed).length;
          return (
            <button
              key={s.id}
              type="button"
              className={`ep-tab ${stageTab === s.id ? 'ep-tab-active' : ''}`}
              onClick={() => setStageTab(s.id)}
            >
              {s.label} ({done}/{list.length})
            </button>
          );
        })}
      </div>

      {/* Thông tin chặng đang xem */}
      <div className="ep-between" style={{ padding: '12px 16px', borderRadius: 12, background: 'var(--surface-2)' }}>
        <div>
          <strong>{activeStage.label}</strong>
          <span className="ep-muted" style={{ marginLeft: 10, fontSize: 13.5 }}>{activeStage.desc}</span>
        </div>
        <span className="ep-muted" style={{ fontSize: 13 }}>Đã xong {stageDone}/{stageUnits.length} Unit</span>
      </div>

      {/* Đường lộ trình dọc theo thứ tự 1 -> 20 */}
      <div className="ep-stack" style={{ gap: 14, position: 'relative', paddingLeft: 18, borderLeft: '3px solid var(--border)' }}>
        {stageUnits.map((u) => {
          const num = u.displayUnit || u.unit;
          const isNext = nextUnit?.unit === u.unit;
          const statusColor = u.completed
            ? '#16a34a'
            : isNext
              ? 'var(--primary)'
              : 'var(--border)';

          return (
            <div key={u.unit} style={{ position: 'relative' }}>
              {/* Node tròn trên đường lộ trình */}
              <div
                style={{
                  position: 'absolute',
                  left: -29,
                  top: 22,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: u.completed || isNext ? statusColor : 'var(--surface)',
                  border: `3px solid ${statusColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: 11,
                  fontWeight: 800,
                }}
              >
                {u.completed ? '✓' : ''}
              </div>

              <Card
                hover={!u.locked}
                style={{
                  opacity: u.locked ? 0.78 : 1,
                  borderColor: isNext ? 'var(--primary)' : u.completed ? '#86efac' : undefined,
                  background: isNext ? 'var(--primary-soft)' : undefined,
                }}
              >
                <div className="ep-between" style={{ flexWrap: 'wrap', gap: 14 }}>
                  <div className="ep-stack" style={{ gap: 6, flex: 1, minWidth: 260 }}>
                    <div className="ep-row" style={{ gap: 8, flexWrap: 'wrap' }}>
                      <span className="ep-badge" style={{ fontWeight: 800 }}>Unit {num} / 20</span>
                      <LevelBadge level={u.level} showName />
                      <TierBadge tier={u.accessTier} />
                      {u.completed && <span className="ep-badge ep-badge-free">✓ Đã hoàn thành</span>}
                      {isNext && !u.completed && <span className="ep-badge ep-badge-primary">▶ Bài học tiếp theo</span>}
                    </div>

                    <h3 style={{ margin: '2px 0 0', fontSize: 18.5 }}>{u.title}</h3>
                    <p className="ep-muted" style={{ margin: 0, fontSize: 13.5 }}>{u.description}</p>

                    <div className="ep-row" style={{ gap: 14, flexWrap: 'wrap', fontSize: 13, marginTop: 4 }}>
                      <span>📖 Từ vựng: <strong>{u.topic?.wordCount || 0}</strong></span>
                      <span>✍️ Ngữ pháp: <strong>{u.grammar?.questionCount || 0} câu</strong></span>
                      <span>🎧 Nghe: <strong>{u.listening?.questionCount || 0} câu</strong></span>
                      <span>🎙️ Nói: <strong>{u.speaking?.title.split(':')[0] || 'Speaking'}</strong></span>
                    </div>
                  </div>

                  <div>
                    {u.lockReason === 'PREMIUM_REQUIRED' ? (
                      <Link to="/pricing"><Button size="sm" variant="secondary">🔒 Nâng cấp Pro để mở</Button></Link>
                    ) : u.lockReason === 'SEQUENCE_LOCKED' ? (
                      <Button size="sm" variant="secondary" disabled>⏳ Hoàn thành Unit trước để mở</Button>
                    ) : (
                      <Link to={`/units/${u.unit}`}>
                        <Button size="sm" variant={u.completed ? 'secondary' : 'primary'}>
                          {u.completed ? 'Ôn lại Unit →' : 'Vào học ngay →'}
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
