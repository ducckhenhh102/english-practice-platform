import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Card, LevelBadge, Spinner, TierBadge, api, mediaUrl } from '@ep/ui';

export function CultureVideosPage() {
  const [list, setList] = useState(null);
  const [selectedSlug, setSelectedSlug] = useState('');
  const [detail, setDetail] = useState(null);
  const [err, setErr] = useState('');
  const [levelTab, setLevelTab] = useState('ALL');
  const [withSubtitles, setWithSubtitles] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [doneMsg, setDoneMsg] = useState('');
  const playerRef = useRef(null);
  const videoElRef = useRef(null);

  useEffect(() => {
    api.get('/api/skills/videos').then((rows) => {
      setList(rows);
      const firstOpen = rows.find((r) => !r.locked) || rows[0];
      if (firstOpen) setSelectedSlug(firstOpen.slug);
    }).catch(() => setList([]));
  }, []);

  useEffect(() => {
    if (!selectedSlug) return;
    setErr(''); setDetail(null); setDoneMsg('');
    api.get(`/api/skills/videos/${selectedSlug}`)
      .then(setDetail)
      .catch((e) => setErr(e.code === 'PREMIUM_REQUIRED' ? 'PREMIUM_REQUIRED' : e.message));
  }, [selectedSlug]);

  useEffect(() => {
    if (videoElRef.current) videoElRef.current.playbackRate = speed;
  }, [speed, detail, withSubtitles]);

  function openVideo(slug) {
    setSelectedSlug(slug);
    setTimeout(() => playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  }

  async function markWatched() {
    if (!detail) return;
    try {
      const r = await api.post(`/api/skills/videos/${detail.slug}/complete`);
      setDoneMsg(r.xpEarned > 0 ? `Đã hoàn thành video! +${r.xpEarned} XP.` : 'Đã đánh dấu xem xong video!');
    } catch (e) {
      setErr(e.message);
    }
  }

  if (!list) return <Spinner />;

  const filtered = levelTab === 'ALL' ? list : list.filter((x) => x.book === levelTab);
  const activeSrc = detail ? mediaUrl(withSubtitles ? detail.subtitleVideoUrl : detail.videoUrl) : '';

  return (
    <div className="ep-container ep-stack" style={{ gap: 22 }}>
      <div className="ep-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="ep-badge ep-badge-primary" style={{ marginBottom: 8 }}>🎬 Cambridge Prepare · Culture Videos (Level 1 → 5)</span>
          <h1 style={{ margin: 0, fontSize: 28 }}>Video Văn hóa Bản xứ ({list.length} Video)</h1>
          <div className="ep-muted" style={{ marginTop: 4 }}>
            Xem video văn hóa thực tế kèm chế độ bật/tắt phụ đề tiếng Anh, chỉnh tốc độ phát và câu hỏi thảo luận.
          </div>
        </div>

        <div className="ep-tabs">
          {[
            { id: 'ALL', label: `Tất cả (${list.length})` },
            { id: 'L1', label: `A1 · Level 1 (${list.filter((x) => x.book === 'L1').length})` },
            { id: 'L2', label: `A2 · Level 2 (${list.filter((x) => x.book === 'L2').length})` },
            { id: 'L3', label: `A2 · Level 3 (${list.filter((x) => x.book === 'L3').length})` },
            { id: 'L4', label: `B1 · Level 4 (${list.filter((x) => x.book === 'L4').length})` },
            { id: 'L5', label: `B1+ · Level 5 (${list.filter((x) => x.book === 'L5').length})` },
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

      {/* Trình phát Video đang chọn */}
      <div ref={playerRef} style={{ scrollMarginTop: 80 }}>
        {err === 'PREMIUM_REQUIRED' && (
          <Card className="ep-stack" style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 36 }}>🔒</div>
            <h3 style={{ margin: 0 }}>Video này thuộc Gói Pro</h3>
            <p className="ep-muted" style={{ margin: 0 }}>Nâng cấp Pro để mở khóa toàn bộ 25 Video Văn hóa từ A1 đến B1+.</p>
            <div><Link to="/pricing"><Button>★ Mở khóa Gói Pro</Button></Link></div>
          </Card>
        )}
        {err && err !== 'PREMIUM_REQUIRED' && <Alert>{err}</Alert>}
        {!err && selectedSlug && !detail && <Spinner />}
        {detail && (
          <Card className="ep-stack" style={{ gap: 14 }}>
            <div className="ep-between" style={{ flexWrap: 'wrap', gap: 10 }}>
              <div>
                <div className="ep-row" style={{ marginBottom: 6 }}>
                  <LevelBadge level={detail.level} showName />
                  <TierBadge tier={detail.accessTier} />
                </div>
                <h2 style={{ margin: 0 }}>{detail.title}</h2>
                <p className="ep-muted" style={{ margin: '4px 0 0' }}>{detail.summary}</p>
              </div>

              <div className="ep-row" style={{ flexWrap: 'wrap', gap: 8 }}>
                <Button
                  type="button"
                  size="sm"
                  variant={withSubtitles ? 'primary' : 'secondary'}
                  onClick={() => setWithSubtitles((v) => !v)}
                >
                  {withSubtitles ? '💬 Đang bật phụ đề EN' : '🔇 Đang tắt phụ đề'}
                </Button>
                {[0.75, 1, 1.25].map((r) => (
                  <Button
                    key={r}
                    type="button"
                    size="sm"
                    variant={speed === r ? 'primary' : 'secondary'}
                    onClick={() => setSpeed(r)}
                  >
                    {r}x
                  </Button>
                ))}
              </div>
            </div>

            <video
              ref={videoElRef}
              key={activeSrc}
              src={activeSrc}
              controls
              preload="metadata"
              style={{ width: '100%', maxHeight: 460, borderRadius: 12, background: '#000' }}
            />

            {Array.isArray(detail.questions) && detail.questions.length > 0 && (
              <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface-2)' }} className="ep-stack">
                <strong>💡 Câu hỏi gợi ý khi xem video:</strong>
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {detail.questions.map((q, idx) => (
                    <li key={idx} style={{ marginBottom: 4 }}>{q}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="ep-between">
              {doneMsg ? <span style={{ color: 'var(--success, #16a34a)', fontWeight: 600 }}>✓ {doneMsg}</span> : <span />}
              <Button type="button" size="sm" onClick={markWatched}>✓ Đã xem xong (+10 XP)</Button>
            </div>
          </Card>
        )}
      </div>

      {/* Danh sách Video */}
      <div className="ep-grid">
        {filtered.map((item) => {
          const active = selectedSlug === item.slug;
          return (
            <Card
              key={item.slug}
              hover
              onClick={() => openVideo(item.slug)}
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
                  {item.locked ? '🔒 Gói Pro' : '🎬 Có bản phụ đề EN'}
                </span>
                <Button size="sm" variant={active ? 'primary' : 'secondary'} type="button">
                  {active ? 'Đang phát ↑' : 'Xem video →'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
