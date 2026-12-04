import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Card, ProgressBar, Spinner, api, qs, useAuth } from '@ep/ui';
import { QuestionRenderer } from './QuestionRenderer.jsx';

function formatCorrect(q, correctAnswer) {
  if (Array.isArray(correctAnswer)) return correctAnswer.join(' / ');
  if (q.type === 'MULTIPLE_CHOICE') return q.payload.options[correctAnswer];
  if (q.type === 'TRUE_FALSE') return correctAnswer ? 'Đúng (True)' : 'Sai (False)';
  return String(correctAnswer);
}

function hasAnswer(q, val) {
  if (val === undefined || val === null) return false;
  if (q.type === 'FILL_BLANK') return String(val).trim().length > 0;
  if (q.type === 'REORDER') return Array.isArray(val) && val.length > 0;
  return true;
}

function serializeResponse(q, val) {
  if (q.type === 'REORDER' && Array.isArray(val)) return val.map((x) => x.t);
  return val ?? null;
}

/**
 * Trình làm bài tập tương tác từng câu phong cách Test-English & Busuu:
 * - Bấm "Kiểm tra" để biết đúng/sai & đọc giải thích ngay lập tức cho từng câu.
 * - Cuối bài tự lưu điểm (nếu đã đăng nhập), cho phép làm lại riêng các câu sai.
 */
export function InteractiveQuiz({ source, type, onCompleted }) {
  const { user } = useAuth();
  const [allQuestions, setAllQuestions] = useState(null);
  const [deck, setDeck] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [summary, setSummary] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setErr(''); setAllQuestions(null); setSummary(null); setAnswers({}); setChecked({}); setIdx(0);
    api.get(`/api/quizzes${qs({ source, type })}`)
      .then((d) => {
        setAllQuestions(d.questions);
        setDeck(d.questions);
      })
      .catch((e) => setErr(e.code === 'PREMIUM_REQUIRED' ? 'PREMIUM_REQUIRED' : e.message));
  }, [source, type]);

  if (err === 'PREMIUM_REQUIRED') {
    return (
      <Card className="ep-stack" style={{ textAlign: 'center', padding: 32 }}>
        <div style={{ fontSize: 34 }}>🔒</div>
        <h3 style={{ margin: 0 }}>Bộ bài luyện cấp độ này thuộc Gói Pro</h3>
        <p className="ep-muted" style={{ margin: 0 }}>Nâng cấp Pro để mở khóa toàn bộ Use of English B1 Preliminary & B2 First.</p>
        <div><Link to="/pricing"><Button>★ Mở khóa Gói Pro</Button></Link></div>
      </Card>
    );
  }
  if (err) return <Alert>{err}</Alert>;
  if (!allQuestions) return <Spinner text="Đang chuẩn bị câu hỏi..." />;
  if (allQuestions.length === 0) return <Card className="ep-muted">Nội dung này hiện chưa có bài tập.</Card>;

  const current = deck[idx];
  const currentFeedback = current ? checked[current.id] : null;

  async function checkCurrent() {
    if (!current || !hasAnswer(current, answers[current.id])) return;
    setBusy(true); setErr('');
    try {
      const r = await api.post('/api/quizzes/check-one', {
        source,
        questionId: current.id,
        response: serializeResponse(current, answers[current.id]),
      });
      setChecked((prev) => ({ ...prev, [current.id]: r }));
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function nextStep() {
    if (idx + 1 < deck.length) {
      setIdx(idx + 1);
      return;
    }
    // Đã xong câu cuối: tính kết quả & gửi lưu lên server nếu đã đăng nhập
    const correctCount = deck.filter((q) => checked[q.id]?.isCorrect).length;
    let serverResult = null;
    if (user && deck.length === allQuestions.length) {
      try {
        serverResult = await api.post('/api/quizzes/submit', {
          source,
          answers: allQuestions.map((q) => ({ questionId: q.id, response: serializeResponse(q, answers[q.id]) })),
        });
        if (serverResult.autoCompleted && onCompleted) onCompleted();
      } catch {
        /* không chặn màn hình tổng kết nếu mạng chập chờn */
      }
    }
    setSummary({
      score: correctCount,
      total: deck.length,
      autoCompleted: serverResult?.autoCompleted || false,
    });
  }

  function retryWrong() {
    const wrong = deck.filter((q) => !checked[q.id]?.isCorrect);
    const nextAnswers = { ...answers };
    const nextChecked = { ...checked };
    wrong.forEach((q) => {
      delete nextAnswers[q.id];
      delete nextChecked[q.id];
    });
    setAnswers(nextAnswers);
    setChecked(nextChecked);
    setDeck(wrong);
    setIdx(0);
    setSummary(null);
  }

  function restartAll() {
    setAnswers({});
    setChecked({});
    setDeck(allQuestions);
    setIdx(0);
    setSummary(null);
  }

  if (summary) {
    const pct = Math.round((summary.score / summary.total) * 100);
    const wrongCount = summary.total - summary.score;
    return (
      <Card className="ep-stack" style={{ textAlign: 'center', padding: 32 }}>
        <div style={{ fontSize: 42 }}>{pct >= 80 ? '🏆' : pct >= 60 ? '🎯' : '💪'}</div>
        <h2 style={{ margin: 0 }}>Hoàn thành bài luyện tập: {summary.score}/{summary.total} ({pct}%)</h2>
        <p className="ep-muted" style={{ margin: 0 }}>
          {pct >= 70
            ? 'Tuyệt vời! Bạn đã nắm vững kiến thức trọng tâm của bài này.'
            : 'Hãy xem lại bảng công thức và làm lại những câu chưa đúng để nhớ sâu hơn.'}
        </p>
        {summary.autoCompleted && (
          <Alert type="ok">Đã tự động đánh dấu hoàn thành bài học và cộng XP vào lộ trình của bạn!</Alert>
        )}
        {!user && (
          <div className="ep-muted">
            <Link to="/register"><strong>Đăng ký tài khoản miễn phí</strong></Link> để lưu điểm số và theo dõi lộ trình A1→B2.
          </div>
        )}
        <div className="ep-row" style={{ justifyContent: 'center', marginTop: 8 }}>
          {wrongCount > 0 && (
            <Button onClick={retryWrong}>Làm lại {wrongCount} câu sai</Button>
          )}
          <Button variant="secondary" onClick={restartAll}>Làm lại từ đầu</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="ep-stack" style={{ gap: 18 }}>
      <div className="ep-between">
        <span className="ep-muted" style={{ fontWeight: 600 }}>
          Câu {idx + 1} / {deck.length}
        </span>
        <span className="ep-muted" style={{ fontSize: 13 }}>
          Đúng: <strong>{Object.values(checked).filter((c) => c.isCorrect).length}</strong>
        </span>
      </div>
      <ProgressBar value={idx + (currentFeedback ? 1 : 0)} max={deck.length} />

      <QuestionRenderer
        question={current}
        value={answers[current.id]}
        disabled={Boolean(currentFeedback)}
        feedback={currentFeedback}
        onChange={(val) => setAnswers((prev) => ({ ...prev, [current.id]: val }))}
      />

      {currentFeedback && (
        <div className={currentFeedback.isCorrect ? 'ep-ok' : 'ep-error'}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>
            {currentFeedback.isCorrect ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án chuẩn: ${formatCorrect(current, currentFeedback.correctAnswer)}`}
          </div>
          {currentFeedback.diagnostic && (
            <div style={{ marginTop: 6, fontWeight: 600 }}>⚠️ {currentFeedback.diagnostic}</div>
          )}
          {currentFeedback.explanation && (
            <div style={{ marginTop: 6, lineHeight: 1.5 }}>💡 <strong>Giải thích:</strong> {currentFeedback.explanation}</div>
          )}
        </div>
      )}

      <div className="ep-between" style={{ marginTop: 4 }}>
        <span className="ep-muted" style={{ fontSize: 12 }}>
          Kiểm tra từng câu để hiểu bản chất ngay lập tức
        </span>
        {!currentFeedback ? (
          <Button disabled={busy || !hasAnswer(current, answers[current.id])} onClick={checkCurrent}>
            {busy ? 'Đang chấm...' : 'Kiểm tra đáp án'}
          </Button>
        ) : (
          <Button variant={currentFeedback.isCorrect ? 'success' : 'primary'} onClick={nextStep}>
            {idx + 1 < deck.length ? 'Câu tiếp theo →' : 'Xem tổng kết →'}
          </Button>
        )}
      </div>
    </Card>
  );
}
