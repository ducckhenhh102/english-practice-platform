import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Alert, AudioButton, Button, Card, LevelBadge, Spinner, TierBadge, api, speakEnglish, useAuth,
} from '@ep/ui';
import { InteractiveQuiz } from '../components/InteractiveQuiz.jsx';
import { FlashcardDeck, LearnSession, MatchGame } from '../components/StudyModes.jsx';

const MODES = [
  { id: 'list', label: '📖 Sổ từ vựng' },
  { id: 'flashcards', label: '🗂 Thẻ lật 3D' },
  { id: 'learn', label: '🧠 Học chủ động' },
  { id: 'match', label: '⚡ Ghép thẻ tốc độ' },
  { id: 'quiz', label: '✍️ Kiểm tra' },
];

export function TopicDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [topic, setTopic] = useState(null);
  const [mode, setMode] = useState('list');
  const [filter, setFilter] = useState('');
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');

  const loadTopic = useCallback(() => {
    setErr('');
    api.get(`/api/vocabulary/topics/${slug}`)
      .then(setTopic)
      .catch((e) => setErr(e.code === 'PREMIUM_REQUIRED' ? 'PREMIUM_REQUIRED' : e.message));
  }, [slug]);

  useEffect(() => {
    setTopic(null);
    setMode('list');
    loadTopic();
  }, [loadTopic]);

  async function addToReview() {
    if (!user) { nav('/login'); return; }
    const r = await api.post('/api/flashcards/learn', { topicSlug: slug });
    setMsg(`Đã đưa ${r.total} từ của chủ đề vào lịch ôn tập SRS hằng ngày (${r.added} từ mới).`);
    loadTopic();
  }

  if (err === 'PREMIUM_REQUIRED') {
    return (
      <div className="ep-container" style={{ maxWidth: 580 }}>
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: 38 }}>🔒</div>
          <h2 style={{ margin: 0 }}>Chủ đề thuộc lộ trình Nâng cao (Pro)</h2>
          <p className="ep-muted">
            Nâng cấp tài khoản Pro để mở khóa toàn bộ 120+ từ vựng A1→B2 kèm chế độ Học chủ động, Ghép thẻ tốc độ và Ôn tập SRS không giới hạn.
          </p>
          <div className="ep-row" style={{ justifyContent: 'center' }}>
            <Link to="/pricing"><Button>Xem gói Pro</Button></Link>
            <Link to="/topics"><Button variant="secondary">Quay lại danh sách</Button></Link>
          </div>
        </Card>
      </div>
    );
  }
  if (err) return <div className="ep-container"><Alert>{err}</Alert></div>;
  if (!topic) return <Spinner />;

  const filteredWords = topic.words.filter((w) =>
    !filter.trim() ||
    w.term.toLowerCase().includes(filter.toLowerCase()) ||
    w.meaningVi.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className="ep-container ep-stack" style={{ gap: 20 }}>
      {/* Header chủ đề */}
      <div className="ep-between">
        <div>
          <div className="ep-row" style={{ marginBottom: 6 }}>
            <Link to="/topics" className="ep-muted" style={{ fontSize: 13 }}>← Chủ đề từ vựng</Link>
            <LevelBadge level={topic.level} showName />
            <TierBadge tier={topic.accessTier} />
          </div>
          <h1 style={{ margin: 0, fontSize: 28 }}>{topic.name}</h1>
          {topic.description && <div className="ep-muted" style={{ marginTop: 4 }}>{topic.description}</div>}
        </div>
        <div className="ep-row">
          <Button variant="secondary" onClick={addToReview}>+ Lưu vào Ôn tập SRS</Button>
          <Button onClick={() => setMode('learn')}>Bắt đầu Học chủ động →</Button>
        </div>
      </div>

      <Alert type="ok">{msg}</Alert>

      {/* Thanh chọn 5 chế độ học kiểu Quizlet */}
      <div className="ep-between">
        <div className="ep-tabs">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`ep-tab ${mode === m.id ? 'ep-tab-active' : ''}`}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        {mode === 'list' && (
          <input
            className="ep-input"
            style={{ width: 220 }}
            placeholder="Lọc từ trong chủ đề..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        )}
      </div>

      {/* Nội dung từng chế độ */}
      {mode === 'list' && (
        <div className="ep-stack" style={{ gap: 12 }}>
          {filteredWords.map((w, i) => {
            const p = w.progress;
            const statusBadge = !p
              ? <span className="ep-badge">Chưa học</span>
              : (p.intervalDays >= 21
                  ? <span className="ep-badge ep-badge-free">✓ Nhớ dài hạn</span>
                  : <span className="ep-badge ep-badge-primary">Đang ôn ({p.repetitions} lần)</span>);
            return (
              <Card key={w.id} className="ep-stack" style={{ gap: 8 }}>
                <div className="ep-between">
                  <div className="ep-row">
                    <span className="ep-muted" style={{ fontWeight: 700, width: 24 }}>{i + 1}.</span>
                    <strong style={{ fontSize: 20 }}>{w.term}</strong>
                    {w.ipa && <span className="ep-muted">{w.ipa}</span>}
                    {w.partOfSpeech && <span className="ep-badge">{w.partOfSpeech}</span>}
                    <AudioButton audioUrl={w.audioUrl} text={w.term} />
                  </div>
                  {statusBadge}
                </div>
                <div style={{ paddingLeft: 34 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--primary)' }}>{w.meaningVi}</div>
                  {w.definitionEn && <div className="ep-muted" style={{ fontSize: 13.5, marginTop: 2 }}>{w.definitionEn}</div>}
                  {w.example && (
                    <div
                      style={{
                        marginTop: 8, padding: '8px 12px', borderRadius: 10,
                        background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 500 }}><em>"{w.example}"</em></span>
                        {w.exampleVi && <span className="ep-muted"> — {w.exampleVi}</span>}
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => speakEnglish(w.example)}>🔊 Nghe câu</Button>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {mode === 'flashcards' && <FlashcardDeck words={topic.words} />}
      {mode === 'learn' && <LearnSession topicSlug={topic.slug} words={topic.words} onFinished={loadTopic} />}
      {mode === 'match' && <MatchGame topicSlug={topic.slug} words={topic.words} />}
      {mode === 'quiz' && <InteractiveQuiz source={`topic:${topic.slug}`} />}
    </div>
  );
}
