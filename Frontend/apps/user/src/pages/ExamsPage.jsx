import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Card, ProgressBar, Spinner, api, useAuth } from '@ep/ui';

function formatTime(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function ToeicAudioPlayer({ script, label }) {
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1.0);

  useEffect(() => () => stopSpeech(), [script]);

  function togglePlay() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (playing) {
      stopSpeech();
      setPlaying(false);
      return;
    }
    stopSpeech();
    const u = new SpeechSynthesisUtterance(script);
    u.lang = 'en-US';
    u.rate = rate;
    u.onend = () => setPlaying(false);
    u.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.speak(u);
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        flexWrap: 'wrap',
        padding: '12px 14px',
        borderRadius: 12,
        background: '#eff6ff',
        border: '1px solid #bfdbfe',
      }}
    >
      <div className="ep-row" style={{ gap: 10 }}>
        <Button type="button" size="sm" onClick={togglePlay}>
          {playing ? '⏹ Dừng nghe' : '▶ Nghe Audio'}
        </Button>
        <span style={{ fontWeight: 600, fontSize: 13.5, color: '#1e3a8a' }}>
          🎧 {label || 'TOEIC Listening Audio'}
        </span>
      </div>
      <div className="ep-row" style={{ gap: 6 }}>
        <span className="ep-muted" style={{ fontSize: 12 }}>Tốc độ:</span>
        {[0.85, 1.0, 1.15].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRate(r)}
            style={{
              padding: '3px 8px',
              fontSize: 12,
              borderRadius: 6,
              border: '1px solid #93c5fd',
              background: rate === r ? '#2563eb' : '#fff',
              color: rate === r ? '#fff' : '#1e40af',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {r}x
          </button>
        ))}
      </div>
    </div>
  );
}

/** Xây danh sách "block" hiển thị: gộp các câu chung groupId (Part 3, 4, 6, 7) vào 1 màn hình như đề ETS. */
function buildDisplayBlocks(questions) {
  const blocks = [];
  const seenGroup = new Map();
  questions.forEach((q) => {
    if (q.groupId) {
      if (seenGroup.has(q.groupId)) {
        seenGroup.get(q.groupId).items.push(q);
      } else {
        const blk = { key: q.groupId, part: q.part, label: q.groupLabel, items: [q] };
        seenGroup.set(q.groupId, blk);
        blocks.push(blk);
      }
    } else {
      blocks.push({ key: q.id, part: q.part, label: q.groupLabel, items: [q] });
    }
  });
  return blocks;
}

export function ExamsPage() {
  const { user } = useAuth();
  const [exams, setExams] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [categoryTab, setCategoryTab] = useState('ALL');
  const [search, setSearch] = useState('');
  const [onlyFree, setOnlyFree] = useState(false);
  const [activeExam, setActiveExam] = useState(null);
  const [blockIdx, setBlockIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [reviewFilter, setReviewFilter] = useState('ALL');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const startedAtRef = useRef(0);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const loadCatalog = useCallback(() => {
    api.get('/api/quizzes/exams').then(setExams).catch((e) => setErr(e.message));
    if (user) {
      api.get('/api/quizzes/attempts')
        .then((rows) => setAttempts(rows.filter((r) => r.source.startsWith('toeic:'))))
        .catch(() => {});
    }
  }, [user]);

  useEffect(() => { loadCatalog(); }, [loadCatalog]);
  useEffect(() => () => stopSpeech(), []);

  const submitCurrentExam = useCallback(async (examObj) => {
    if (!examObj || busy) return;
    stopSpeech();
    setBusy(true);
    setErr('');
    const elapsed = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    try {
      const payload = {
        answers: examObj.questions.map((q) => ({
          questionId: q.id,
          response: answersRef.current[q.id] ?? null,
        })),
        durationSeconds: elapsed,
      };
      const res = await api.post(`/api/quizzes/exams/${examObj.id}/submit`, payload);
      setResult(res);
      setReviewFilter('ALL');
      loadCatalog();
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }, [busy, loadCatalog]);

  useEffect(() => {
    if (!activeExam || result) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitCurrentExam(activeExam);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeExam, result, submitCurrentExam]);

  async function startExam(examId) {
    stopSpeech();
    setErr('');
    setBusy(true);
    try {
      const data = await api.get(`/api/quizzes/exams/${examId}`);
      setActiveExam(data);
      setAnswers({});
      setFlagged({});
      setBlockIdx(0);
      setResult(null);
      setSecondsLeft((data.durationMinutes || 20) * 60);
      startedAtRef.current = Date.now();
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  const examTitleMap = useMemo(
    () => Object.fromEntries((exams || []).map((e) => [e.id, e.title])),
    [exams],
  );

  const blocks = useMemo(
    () => (activeExam ? buildDisplayBlocks(activeExam.questions) : []),
    [activeExam],
  );

  const questionToBlock = useMemo(() => {
    const map = {};
    blocks.forEach((b, bi) => b.items.forEach((q) => { map[q.id] = bi; }));
    return map;
  }, [blocks]);

  // ─────────── 1. BẢNG ĐIỂM & CHI TIẾT ĐÁP ÁN CHUẨN TOEIC ───────────
  if (activeExam && result) {
    const resultById = new Map(result.results.map((r) => [r.questionId, r]));
    const filteredQs = activeExam.questions.filter((q) => {
      const r = resultById.get(q.id);
      if (reviewFilter === 'WRONG') return !r?.isCorrect;
      if (reviewFilter === 'CORRECT') return r?.isCorrect;
      return true;
    });

    return (
      <div className="ep-container ep-stack" style={{ maxWidth: 920, gap: 20 }}>
        <Card className="ep-stack" style={{ padding: 28, textAlign: 'center', gap: 14 }}>
          <div style={{ fontSize: 42 }}>{result.passed ? '🏆' : '📘'}</div>
          <h2 style={{ margin: 0 }}>{result.title}</h2>
          <div style={{ fontSize: 44, fontWeight: 900, color: 'var(--primary)', lineHeight: 1.1 }}>
            {result.toeicTotal} <span style={{ fontSize: 20, fontWeight: 600, color: 'var(--muted)' }}>/ {result.toeicMax} TOEIC</span>
          </div>

          <div className="ep-row" style={{ justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            {result.listeningTotal > 0 && (
              <span className="ep-badge ep-badge-primary">
                🎧 Listening: {result.listeningScore}/495 ({result.listeningCorrect}/{result.listeningTotal} câu)
              </span>
            )}
            {result.readingTotal > 0 && (
              <span className="ep-badge ep-badge-primary">
                📖 Reading: {result.readingScore}/495 ({result.readingCorrect}/{result.readingTotal} câu)
              </span>
            )}
            <span className="ep-badge ep-badge-free">
              ✓ Tổng đúng: {result.score}/{result.total} ({result.percentage}% · {result.score10}/10)
            </span>
            {result.cefrEstimate && <span className="ep-badge ep-badge-premium">Trình độ ước lượng: {result.cefrEstimate}</span>}
            {result.durationSeconds != null && <span className="ep-badge">⏱ {formatTime(result.durationSeconds)}</span>}
          </div>

          {!user && (
            <p className="ep-muted" style={{ margin: 0, fontSize: 13 }}>
              <Link to="/login">Đăng nhập</Link> để lưu bảng điểm TOEIC và theo dõi tiến độ qua từng đề.
            </p>
          )}

          <div className="ep-row" style={{ justifyContent: 'center', gap: 12 }}>
            <Button onClick={() => startExam(activeExam.id)}>↻ Thi lại đề này</Button>
            <Button variant="secondary" onClick={() => { setActiveExam(null); setResult(null); }}>
              ← Kho đề thi TOEIC
            </Button>
          </div>
        </Card>

        <Card className="ep-stack" style={{ gap: 12 }}>
          <h3 style={{ margin: 0 }}>Phân tích độ chính xác theo từng Part</h3>
          <div className="ep-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))' }}>
            {result.partBreakdown.map((p) => {
              const pct = p.total ? Math.round((p.correct / p.total) * 100) : 0;
              return (
                <div key={p.part} style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border)' }}>
                  <div className="ep-between" style={{ marginBottom: 6 }}>
                    <strong>Part {p.part}</strong>
                    <span className="ep-muted" style={{ fontSize: 13 }}>{p.correct}/{p.total} ({pct}%)</span>
                  </div>
                  <ProgressBar value={p.correct} max={p.total} color={pct >= 60 ? 'var(--success)' : 'var(--warning)'} />
                </div>
              );
            })}
          </div>
        </Card>

        <div className="ep-between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <h3 style={{ margin: 0 }}>Xem lại đáp án, Tapescript & Giải thích</h3>
          <div className="ep-tabs">
            {[
              { id: 'ALL', label: `Tất cả (${activeExam.questions.length})` },
              { id: 'WRONG', label: `Câu sai (${result.total - result.score})` },
              { id: 'CORRECT', label: `Câu đúng (${result.score})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`ep-tab ${reviewFilter === t.id ? 'ep-tab-active' : ''}`}
                onClick={() => setReviewFilter(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQs.map((q) => {
          const r = resultById.get(q.id);
          return (
            <Card key={q.id} className="ep-stack" style={{ gap: 10, borderColor: r?.isCorrect ? '#bbf7d0' : '#fecaca' }}>
              <div className="ep-between">
                <div className="ep-row" style={{ gap: 8 }}>
                  <strong>Câu {q.number}</strong>
                  <span className="ep-badge">Part {q.part}</span>
                </div>
                <span className={`ep-badge ${r?.isCorrect ? 'ep-badge-free' : 'ep-badge-danger'}`}>
                  {r?.isCorrect ? '✓ Đúng' : '✕ Sai'}
                </span>
              </div>

              {q.passageText && (
                <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, whiteSpace: 'pre-line', fontSize: 13.5, border: '1px solid var(--border)' }}>
                  {q.passageTitle && <div style={{ fontWeight: 700, marginBottom: 4 }}>{q.passageTitle}</div>}
                  {q.passageText}
                </div>
              )}

              {r?.audioScript && (
                <div className="ep-stack" style={{ gap: 8 }}>
                  <ToeicAudioPlayer script={r.audioScript} label={`Nghe lại Câu ${q.number} (Part ${q.part})`} />
                  <div style={{ background: '#fffbeb', padding: 10, borderRadius: 8, fontSize: 13.5, border: '1px solid #fde68a' }}>
                    <strong>🎙️ Tapescript:</strong> {r.audioScript}
                  </div>
                </div>
              )}

              <div style={{ fontWeight: 600 }}>{q.prompt}</div>
              <div className="ep-stack" style={{ gap: 6 }}>
                {q.options.map((opt, oi) => {
                  const isRight = oi === r?.correctAnswer;
                  const isUserPick = oi === r?.response;
                  let bg = '#fff';
                  let border = 'var(--border)';
                  if (isRight) { bg = '#dcfce7'; border = '#22c55e'; }
                  else if (isUserPick && !r?.isCorrect) { bg = '#fee2e2'; border = '#ef4444'; }
                  return (
                    <div key={oi} style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${border}`, background: bg, fontSize: 14 }}>
                      <strong>({String.fromCharCode(65 + oi)})</strong> {opt}
                      {isRight && ' ✓'}
                      {isUserPick && !isRight && ' (Bạn chọn)'}
                    </div>
                  );
                })}
              </div>

              {r?.explanation && (
                <div style={{ background: '#f8fafc', padding: 10, borderRadius: 8, fontSize: 13.5 }}>
                  💡 <strong>Giải thích:</strong> {r.explanation}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    );
  }

  // ─────────── 2. PHÒNG THI TOEIC ONLINE (2 CỘT + ANSWER SHEET) ───────────
  if (activeExam) {
    const qs = activeExam.questions;
    const blk = blocks[blockIdx];
    const firstItem = blk?.items[0];
    const answeredCount = qs.filter((q) => typeof answers[q.id] === 'number').length;
    const partsInExam = [...new Set(qs.map((q) => q.part))];

    return (
      <div className="ep-container ep-stack" style={{ gap: 16 }}>
        <Card className="ep-between ep-exam-topbar" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div className="ep-stack" style={{ gap: 4 }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{activeExam.title}</div>
            <div className="ep-row" style={{ gap: 6, flexWrap: 'wrap' }}>
              {partsInExam.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    const firstQ = qs.find((x) => x.part === p);
                    if (firstQ) { stopSpeech(); setBlockIdx(questionToBlock[firstQ.id]); }
                  }}
                  style={{
                    padding: '2px 9px',
                    fontSize: 12,
                    borderRadius: 999,
                    border: '1px solid var(--border)',
                    background: blk?.part === p ? 'var(--primary)' : '#fff',
                    color: blk?.part === p ? '#fff' : 'var(--text)',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Part {p}
                </button>
              ))}
            </div>
          </div>

          <div className="ep-row" style={{ gap: 10 }}>
            <span
              className="ep-badge"
              style={{
                fontSize: 15,
                fontWeight: 800,
                background: secondsLeft <= 60 ? '#fee2e2' : '#eef2ff',
                color: secondsLeft <= 60 ? '#b91c1c' : '#3730a3',
              }}
            >
              ⏱ {formatTime(secondsLeft)}
            </span>
            <Button
              disabled={busy}
              onClick={() => {
                const unanswered = qs.length - answeredCount;
                const msg = unanswered > 0
                  ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Vẫn nộp bài và chấm điểm TOEIC ngay?`
                  : 'Nộp bài và chấm điểm TOEIC ngay?';
                if (window.confirm(msg)) submitCurrentExam(activeExam);
              }}
            >
              {busy ? 'Đang chấm...' : 'Nộp bài'}
            </Button>
          </div>
        </Card>

        <Alert>{err}</Alert>

        <div className="ep-exam-layout">
          {/* Cột trái: Đề thi hiện tại */}
          <Card className="ep-stack" style={{ gap: 16 }}>
            <div className="ep-between">
              <span className="ep-badge ep-badge-primary">
                Part {blk?.part} · {blk?.items.length > 1 ? `Câu ${blk.items[0].number}–${blk.items[blk.items.length - 1].number}` : `Câu ${firstItem?.number}`}
              </span>
              <span className="ep-muted" style={{ fontSize: 12.5 }}>{blk?.label}</span>
            </div>

            {firstItem?.audioScript && (
              <ToeicAudioPlayer
                script={firstItem.audioScript}
                label={blk.items.length > 1 ? `Nghe đoạn hội thoại / bài nói (Câu ${blk.items[0].number}–${blk.items[blk.items.length - 1].number})` : `Nghe câu ${firstItem.number}`}
              />
            )}

            {firstItem?.passageText && (
              <div
                style={{
                  background: '#f8fafc',
                  padding: 16,
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.65,
                  fontSize: 14.5,
                }}
              >
                {firstItem.passageTitle && (
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: 'var(--primary)' }}>
                    {firstItem.passageTitle}
                  </div>
                )}
                {firstItem.passageText}
              </div>
            )}

            <div className="ep-stack" style={{ gap: 18 }}>
              {blk?.items.map((q) => (
                <div
                  key={q.id}
                  className="ep-stack"
                  style={{ gap: 10, paddingTop: blk.items.length > 1 ? 12 : 0, borderTop: blk.items.length > 1 ? '1px dashed var(--border)' : 'none' }}
                >
                  <div className="ep-between">
                    <div style={{ fontWeight: 700, fontSize: 15.5, lineHeight: 1.5 }}>
                      <span style={{ color: 'var(--primary)', marginRight: 6 }}>Câu {q.number}.</span>
                      {q.prompt}
                    </div>
                    <button
                      type="button"
                      onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                      style={{
                        border: 'none',
                        background: flagged[q.id] ? '#fef3c7' : 'transparent',
                        color: flagged[q.id] ? '#b45309' : 'var(--muted)',
                        borderRadius: 6,
                        padding: '4px 8px',
                        fontSize: 12,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {flagged[q.id] ? '🚩 Đã đánh dấu' : '⚑ Đánh dấu'}
                    </button>
                  </div>

                  <div className="ep-stack" style={{ gap: 8 }}>
                    {q.options.map((opt, oi) => {
                      const selected = answers[q.id] === oi;
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={`ep-option ${selected ? 'ep-option-selected' : ''}`}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                        >
                          <span className="ep-option-key">{String.fromCharCode(65 + oi)}</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="ep-between" style={{ paddingTop: 10, borderTop: '1px solid var(--border)' }}>
              <Button
                variant="secondary"
                disabled={blockIdx === 0}
                onClick={() => { stopSpeech(); setBlockIdx((i) => i - 1); }}
              >
                ← Phần trước
              </Button>
              {blockIdx + 1 < blocks.length ? (
                <Button onClick={() => { stopSpeech(); setBlockIdx((i) => i + 1); }}>
                  Tiếp theo →
                </Button>
              ) : (
                <Button
                  disabled={busy}
                  onClick={() => {
                    const unanswered = qs.length - answeredCount;
                    const msg = unanswered > 0
                      ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Vẫn nộp bài và chấm điểm TOEIC ngay?`
                      : 'Nộp bài và chấm điểm TOEIC ngay?';
                    if (window.confirm(msg)) submitCurrentExam(activeExam);
                  }}
                >
                  Nộp bài & Chấm điểm
                </Button>
              )}
            </div>
          </Card>

          {/* Cột phải: Phiếu trả lời (Answer Sheet) */}
          <Card className="ep-stack ep-exam-sidebar" style={{ gap: 12 }}>
            <div className="ep-between">
              <strong style={{ fontSize: 14 }}>Phiếu trả lời</strong>
              <span className="ep-muted" style={{ fontSize: 12.5 }}>{answeredCount}/{qs.length} câu</span>
            </div>
            <ProgressBar value={answeredCount} max={qs.length} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
              {qs.map((q) => {
                const done = typeof answers[q.id] === 'number';
                const isCur = questionToBlock[q.id] === blockIdx;
                const isFlag = flagged[q.id];
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => { stopSpeech(); setBlockIdx(questionToBlock[q.id]); }}
                    style={{
                      position: 'relative',
                      height: 34,
                      borderRadius: 7,
                      border: isCur ? '2px solid var(--primary)' : '1px solid var(--border)',
                      background: done ? '#dcfce7' : isCur ? '#eef2ff' : '#fff',
                      color: done ? '#166534' : 'var(--text)',
                      fontWeight: 700,
                      fontSize: 12.5,
                      cursor: 'pointer',
                    }}
                  >
                    {q.number}
                    {isFlag && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 2,
                          right: 3,
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: '#f59e0b',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="ep-muted" style={{ fontSize: 11.5, lineHeight: 1.5 }}>
              🟢 Đã chọn · 🟠 Đánh dấu · Bấm số câu để chuyển nhanh.
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (window.confirm('Thoát khỏi phòng thi? Tiến độ bài đang làm sẽ không được lưu.')) {
                  stopSpeech();
                  setActiveExam(null);
                }
              }}
            >
              Thoát phòng thi
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  // ─────────── 3. THƯ VIỆN 60 ĐỀ THI TOEIC ONLINE ───────────
  if (!exams) return <Spinner text="Đang tải kho đề thi TOEIC..." />;

  const qNorm = search.trim().toLowerCase();
  const filteredExams = exams.filter((e) => {
    if (categoryTab !== 'ALL' && e.category !== categoryTab) return false;
    if (onlyFree && e.tier !== 'FREE') return false;
    if (qNorm && !`${e.title} ${e.level} ${e.description}`.toLowerCase().includes(qNorm)) return false;
    return true;
  });

  return (
    <div className="ep-container ep-stack" style={{ gap: 22 }}>
      <div className="ep-between" style={{ flexWrap: 'wrap', gap: 14 }}>
        <div className="ep-stack" style={{ gap: 6 }}>
          <span className="ep-badge ep-badge-primary" style={{ alignSelf: 'flex-start' }}>
            📝 Hệ thống thi thử TOEIC Online · Thang điểm 990
          </span>
          <h1 style={{ margin: 0, fontSize: 28 }}>Kho {exams.length} Đề thi TOEIC Online</h1>
          <p className="ep-muted" style={{ margin: 0 }}>
            Cấu trúc chuẩn TOEIC Listening (Part 2, 3, 4) & Reading (Part 5, 6, 7), có phiếu tô trắc nghiệm, đếm giờ và chấm điểm tức thì.
          </p>
        </div>

        <div className="ep-tabs">
          {[
            { id: 'ALL', label: `Tất cả (${exams.length})` },
            { id: 'FULL', label: `Đề Full Test (${exams.filter((x) => x.category === 'FULL').length})` },
            { id: 'PART', label: `Luyện theo Part (${exams.filter((x) => x.category === 'PART').length})` },
            { id: 'MINI', label: `Mini Sprint (${exams.filter((x) => x.category === 'MINI').length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`ep-tab ${categoryTab === t.id ? 'ep-tab-active' : ''}`}
              onClick={() => setCategoryTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="ep-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <input
          className="ep-input"
          style={{ width: '100%', maxWidth: 340 }}
          placeholder="Tìm theo tên đề (ETS, Economy, Hacker, Part 5...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label className="ep-row" style={{ gap: 8, cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
          <input type="checkbox" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} />
          Chỉ hiện đề miễn phí ({exams.filter((e) => e.tier === 'FREE').length} đề)
        </label>
      </div>

      <Alert>{err}</Alert>

      <div className="ep-grid">
        {filteredExams.map((exam) => (
          <Card key={exam.id} hover className="ep-stack" style={{ justifyContent: 'space-between', gap: 14 }}>
            <div className="ep-stack" style={{ gap: 8 }}>
              <div className="ep-between">
                <span className="ep-badge ep-badge-primary">{exam.level}</span>
                <span className={`ep-badge ${exam.tier === 'FREE' ? 'ep-badge-free' : 'ep-badge-premium'}`}>
                  {exam.tier === 'FREE' ? 'Miễn phí' : '★ Pro'}
                </span>
              </div>
              <h3 style={{ margin: 0, fontSize: 17 }}>{exam.title}</h3>
              <p className="ep-muted" style={{ margin: 0, fontSize: 13.5 }}>{exam.description}</p>
            </div>

            <div className="ep-stack" style={{ gap: 10 }}>
              <div className="ep-row" style={{ gap: 6, flexWrap: 'wrap' }}>
                {exam.hasListening && <span className="ep-badge">🎧 Listening</span>}
                {exam.hasReading && <span className="ep-badge">📖 Reading</span>}
                <span className="ep-muted" style={{ fontSize: 12.5 }}>
                  📋 {exam.availableQuestions} câu · ⏱ {exam.durationMinutes} phút
                </span>
              </div>

              {exam.locked ? (
                <Link to="/pricing">
                  <Button variant="secondary" style={{ width: '100%' }}>🔒 Nâng cấp Pro để làm đề</Button>
                </Link>
              ) : (
                <Button disabled={busy} onClick={() => startExam(exam.id)}>
                  Bắt đầu thi ngay
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {user && attempts.length > 0 && (
        <Card className="ep-stack" style={{ gap: 12 }}>
          <h3 style={{ margin: 0 }}>Lịch sử thi TOEIC gần đây</h3>
          <div className="ep-table-wrap">
            <table className="ep-table">
              <thead>
                <tr><th>Đề thi</th><th>Số câu đúng</th><th>Tỉ lệ</th><th>Ngày thi</th></tr>
              </thead>
              <tbody>
                {attempts.map((a) => {
                  const examId = a.source.slice(6);
                  const pct = a.total ? Math.round((a.score / a.total) * 100) : 0;
                  return (
                    <tr key={a.id}>
                      <td>{examTitleMap[examId] || examId}</td>
                      <td><strong>{a.score}/{a.total}</strong></td>
                      <td>{pct}%</td>
                      <td>{new Date(a.createdAt).toLocaleString('vi-VN')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
