import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Alert, Button, CEFR_LEVELS, Card, LevelBadge, ProgressBar, Spinner, api,
} from '@ep/ui';
import { QuestionRenderer } from '../components/QuestionRenderer.jsx';

function serialize(q, val) {
  if (q.type === 'REORDER' && Array.isArray(val)) return val.map((x) => x.t);
  return val ?? null;
}

function hasAnswer(q, val) {
  if (val === undefined || val === null) return false;
  if (q.type === 'FILL_BLANK') return String(val).trim().length > 0;
  if (q.type === 'REORDER') return Array.isArray(val) && val.length > 0;
  return true;
}

/** Bài kiểm tra xếp lớp 12 câu chuẩn CEFR A1 -> B2 (phong cách Test-English / Busuu). */
export function PlacementTestPage() {
  const [quiz, setQuiz] = useState(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get('/api/quizzes/placement').then(setQuiz).catch((e) => setErr(e.message));
  }, []);

  async function finish() {
    setBusy(true); setErr('');
    try {
      const payload = quiz.questions.map((q) => ({ questionId: q.id, response: serialize(q, answers[q.id]) }));
      setResult(await api.post('/api/quizzes/placement', { answers: payload }));
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (err) return <div className="ep-container"><Alert>{err}</Alert></div>;
  if (!quiz) return <Spinner text="Đang tạo đề đánh giá năng lực A1–B2..." />;

  if (result) {
    const rec = CEFR_LEVELS.find((l) => l.code === result.recommendedLevel) || CEFR_LEVELS[0];
    return (
      <div className="ep-container ep-stack" style={{ maxWidth: 760, gap: 22 }}>
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 36, borderTop: `5px solid ${rec.color}` }}>
          <span className="ep-badge ep-badge-primary" style={{ alignSelf: 'center' }}>Kết quả đánh giá năng lực CEFR</span>
          <h1 style={{ margin: '6px 0 0', fontSize: 32 }}>
            Trình độ gợi ý của bạn: <span style={{ color: rec.color }}>{rec.code} — {rec.name}</span>
          </h1>
          <p className="ep-muted" style={{ maxWidth: 540, margin: '0 auto' }}>
            Bạn trả lời đúng <strong>{result.score}/{result.total}</strong> câu. {rec.desc}
          </p>

          <div className="ep-grid-4" style={{ marginTop: 12, textAlign: 'left' }}>
            {CEFR_LEVELS.map((lv) => {
              const b = result.breakdown[lv.code] || { correct: 0, total: 0 };
              return (
                <div key={lv.code} style={{ padding: 14, borderRadius: 12, background: 'var(--surface-2)' }}>
                  <div className="ep-between" style={{ marginBottom: 6 }}>
                    <LevelBadge level={lv.code} />
                    <strong>{b.correct}/{b.total}</strong>
                  </div>
                  <ProgressBar value={b.correct} max={b.total || 1} color={lv.color} />
                </div>
              );
            })}
          </div>

          <div className="ep-row" style={{ justifyContent: 'center', marginTop: 12 }}>
            <Link to={`/topics?level=${rec.code}`}><Button size="lg">Học từ vựng {rec.code} ngay</Button></Link>
            <Link to={`/grammar?level=${rec.code}`}><Button size="lg" variant="secondary">Học ngữ pháp {rec.code}</Button></Link>
          </div>
        </Card>
      </div>
    );
  }

  const q = quiz.questions[idx];

  return (
    <div className="ep-container ep-stack" style={{ maxWidth: 720, gap: 18 }}>
      <div className="ep-between">
        <div>
          <h2 style={{ margin: 0 }}>Kiểm tra trình độ đầu vào (A1 → B2)</h2>
          <div className="ep-muted">12 câu hỏi tăng dần độ khó giúp xác định đúng chặng xuất phát cho bạn</div>
        </div>
        <LevelBadge level={q.level} showName />
      </div>

      <Card className="ep-stack" style={{ gap: 18 }}>
        <div className="ep-between">
          <span className="ep-muted" style={{ fontWeight: 600 }}>Câu {idx + 1} / {quiz.questions.length}</span>
          <span className="ep-muted" style={{ fontSize: 13 }}>Chuyên đề: {q.topicTitle}</span>
        </div>
        <ProgressBar value={idx + 1} max={quiz.questions.length} />

        <QuestionRenderer
          question={q}
          value={answers[q.id]}
          onChange={(val) => setAnswers((prev) => ({ ...prev, [q.id]: val }))}
        />

        <div className="ep-between" style={{ marginTop: 6 }}>
          <Button variant="secondary" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>
            ← Câu trước
          </Button>
          <div className="ep-row">
            {idx + 1 < quiz.questions.length ? (
              <>
                <Button variant="ghost" onClick={() => setIdx((i) => i + 1)}>Chưa chắc, bỏ qua</Button>
                <Button disabled={!hasAnswer(q, answers[q.id])} onClick={() => setIdx((i) => i + 1)}>
                  Câu tiếp theo →
                </Button>
              </>
            ) : (
              <Button variant="success" disabled={busy} onClick={finish}>
                {busy ? 'Đang chấm kết quả...' : 'Xem kết quả xếp lớp ✓'}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
