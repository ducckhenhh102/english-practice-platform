import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Card, Spinner, api, mediaUrl, speakEnglish } from '@ep/ui';

/* ─────────────────────────────────────────────────────────
 * 1. TRÌNH LUYỆN NGHE (Dùng cho cả /listening và /units/:unit)
 * ───────────────────────────────────────────────────────── */
export function ListeningRunner({ slug }) {
  const [detail, setDetail] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setErr(''); setDetail(null); setAnswers({}); setResult(null);
    api.get(`/api/skills/listening/${slug}`)
      .then(setDetail)
      .catch((e) => setErr(e.code === 'PREMIUM_REQUIRED' ? 'PREMIUM_REQUIRED' : e.code === 'SEQUENCE_LOCKED' ? 'SEQUENCE_LOCKED' : e.message));
  }, [slug]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr('');
    try {
      setResult(await api.post(`/api/skills/listening/${slug}/submit`, { answers }));
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(false);
    }
  }

  if (err === 'PREMIUM_REQUIRED') {
    return (
      <Card className="ep-stack" style={{ textAlign: 'center', padding: 32 }}>
        <div style={{ fontSize: 36 }}>🔒</div>
        <h3 style={{ margin: 0 }}>Bài nghe này thuộc Gói Pro</h3>
        <p className="ep-muted" style={{ margin: 0 }}>Gói thường chỉ miễn phí Unit 1 của A1. Nâng cấp Pro để mở khóa toàn bộ lộ trình.</p>
        <div><Link to="/pricing"><Button>★ Mở khóa Gói Pro</Button></Link></div>
      </Card>
    );
  }
  if (err === 'SEQUENCE_LOCKED') {
    return (
      <Card className="ep-stack" style={{ textAlign: 'center', padding: 32 }}>
        <div style={{ fontSize: 36 }}>⏳</div>
        <h3 style={{ margin: 0 }}>Chưa mở khóa theo lộ trình</h3>
        <p className="ep-muted" style={{ margin: 0 }}>Bạn cần hoàn thành Unit trước đó để mở khóa bài nghe này.</p>
        <div><Link to="/units"><Button variant="secondary">Xem Lộ trình Unit</Button></Link></div>
      </Card>
    );
  }
  if (err) return <Alert>{err}</Alert>;
  if (!detail) return <Spinner />;

  return (
    <form className="ep-stack" onSubmit={submit} style={{ gap: 16 }}>
      <Card className="ep-stack">
        <h2 style={{ margin: 0 }}>{detail.title}</h2>
        <p className="ep-muted" style={{ margin: 0 }}>{detail.summary}</p>
      </Card>

      {result && (
        <Card style={{ background: 'var(--primary-soft)', borderColor: 'var(--primary)' }} className="ep-stack">
          <div style={{ fontSize: 20, fontWeight: 800 }}>Kết quả Nghe: {result.score} / {result.total} câu đúng</div>
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface)' }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>📜 Tapescript (Lời thoại chuẩn):</div>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'inherit', lineHeight: 1.6 }}>{result.transcript}</pre>
          </div>
        </Card>
      )}

      {detail.questions.map((q, idx) => {
        const resItem = result?.results?.find((r) => r.id === q.id);
        return (
          <Card key={q.id} className="ep-stack" style={resItem ? { borderColor: resItem.isCorrect ? 'var(--success)' : 'var(--danger)' } : undefined}>
            <div className="ep-between">
              <span className="ep-badge ep-badge-primary">Câu {idx + 1}</span>
              <audio controls preload="metadata" src={mediaUrl(q.audioUrl || detail.audioUrl)} style={{ height: 38, minWidth: 220, maxWidth: '100%' }} />
            </div>

            <div style={{ fontWeight: 700, fontSize: 16 }}>{q.prompt}</div>

            {q.type === 'MULTIPLE_CHOICE' ? (
              <div className="ep-row" style={{ gap: 10 }}>
                {q.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={Boolean(result)}
                    className={`ep-option ${Number(answers[q.id]) === oIdx ? 'ep-option-selected' : ''}`}
                    style={{ flex: '1 1 200px' }}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                  >
                    <span className="ep-option-key">{String.fromCharCode(65 + oIdx)}</span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            ) : (
              <input
                className="ep-input"
                placeholder="Gõ từ bạn nghe được..."
                disabled={Boolean(result)}
                value={answers[q.id] ?? ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              />
            )}

            {resItem && (
              <div className={resItem.isCorrect ? 'ep-ok' : 'ep-error'}>
                <strong>{resItem.isCorrect ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án: ${resItem.correctAnswer}`}</strong>
                {resItem.explanation && <div style={{ marginTop: 4 }}>{resItem.explanation}</div>}
              </div>
            )}
          </Card>
        );
      })}

      {!result && (
        <div>
          <Button size="lg" disabled={busy}>{busy ? 'Đang chấm...' : 'Nộp bài Nghe & Xem Tapescript'}</Button>
        </div>
      )}
    </form>
  );
}

/* ─────────────────────────────────────────────────────────
 * 2. TRÌNH LUYỆN NÓI (Dùng cho cả /speaking và /units/:unit)
 * ───────────────────────────────────────────────────────── */
function cleanWords(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9'\s]/g, '').trim().split(/\s+/).filter(Boolean);
}

function scoreSpeech(target, spoken) {
  const targetWords = cleanWords(target);
  const spokenSet = new Set(cleanWords(spoken));
  const wordMatches = targetWords.map((w) => ({ word: w, matched: spokenSet.has(w) }));
  const hits = wordMatches.filter((m) => m.matched).length;
  return { pct: targetWords.length ? Math.round((hits / targetWords.length) * 100) : 0, wordMatches };
}

export function SpeakingRunner({ slug }) {
  const [detail, setDetail] = useState(null);
  const [err, setErr] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [speechResults, setSpeechResults] = useState({});
  const [recordedUrls, setRecordedUrls] = useState({});
  const [completedMsg, setCompletedMsg] = useState('');
  const recorderRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!slug) return;
    setErr(''); setDetail(null); setSpeechResults({}); setRecordedUrls({}); setCompletedMsg('');
    api.get(`/api/skills/speaking/${slug}`)
      .then(setDetail)
      .catch((e) => setErr(e.code === 'PREMIUM_REQUIRED' ? 'PREMIUM_REQUIRED' : e.message));
  }, [slug]);

  async function startSpeaking(item) {
    setErr('');
    if (activeId === item.id) {
      stopSpeaking();
      return;
    }
    setActiveId(item.id);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setRecordedUrls((prev) => ({ ...prev, [item.id]: URL.createObjectURL(blob) }));
      };
      rec.start();
      recorderRef.current = rec;
    } catch {
      /* không có micro hoặc chưa cấp quyền */
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const sr = new SR();
      sr.lang = 'en-US';
      sr.interimResults = false;
      sr.maxAlternatives = 1;
      sr.onresult = (event) => {
        const spoken = event.results[0][0].transcript;
        setSpeechResults((prev) => ({ ...prev, [item.id]: { spoken, ...scoreSpeech(item.targetEn, spoken) } }));
      };
      sr.onerror = () => {};
      sr.onend = () => {
        if (recorderRef.current && recorderRef.current.state === 'recording') recorderRef.current.stop();
        setActiveId(null);
      };
      sr.start();
      recognitionRef.current = sr;
    } else {
      setSpeechResults((prev) => ({
        ...prev,
        [item.id]: { spoken: '(Trình duyệt không hỗ trợ chấm giọng tự động — bấm Dừng để nghe lại bản ghi âm)', pct: null, wordMatches: [] },
      }));
    }
  }

  function stopSpeaking() {
    if (recognitionRef.current) { try { recognitionRef.current.stop(); } catch {} }
    if (recorderRef.current && recorderRef.current.state === 'recording') recorderRef.current.stop();
    setActiveId(null);
  }

  async function markCompleted() {
    const r = await api.post(`/api/skills/speaking/${slug}/complete`);
    setCompletedMsg(`Đã hoàn thành bài luyện Nói${r.xpEarned ? ` (+${r.xpEarned} XP)` : ''}!`);
  }

  if (err === 'PREMIUM_REQUIRED') {
    return (
      <Card className="ep-stack" style={{ textAlign: 'center', padding: 32 }}>
        <div style={{ fontSize: 36 }}>🔒</div>
        <h3 style={{ margin: 0 }}>Bài luyện Nói này thuộc Gói Pro</h3>
        <p className="ep-muted" style={{ margin: 0 }}>Nâng cấp Pro để mở toàn bộ 5 chủ đề Speaking Prepare Level 1.</p>
        <div><Link to="/pricing"><Button>★ Mở khóa Gói Pro</Button></Link></div>
      </Card>
    );
  }
  if (err) return <Alert>{err}</Alert>;
  if (!detail) return <Spinner />;

  return (
    <div className="ep-stack" style={{ gap: 18 }}>
      <Card className="ep-stack">
        <h2 style={{ margin: 0 }}>{detail.title}</h2>
        <div className="ep-grid">
          {(detail.keyLanguage || []).map((grp) => (
            <div key={grp.group} style={{ padding: 14, borderRadius: 12, background: 'var(--surface-2)' }}>
              <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: 8 }}>{grp.group}</div>
              <div className="ep-stack" style={{ gap: 6 }}>
                {grp.phrases.map((ph, idx) => (
                  <div key={idx} className="ep-between" style={{ fontSize: 14 }}>
                    <span>{ph}</span>
                    <Button type="button" size="sm" variant="ghost" onClick={() => speakEnglish(ph.replace(/…/g, ''))}>🔊</Button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="ep-stack">
        <div className="ep-between">
          <strong>📖 {detail.sampleTitle}</strong>
          <Button type="button" size="sm" variant="secondary" onClick={() => speakEnglish(detail.sampleText)}>🔊 Nghe cả đoạn mẫu</Button>
        </div>
        <p style={{ margin: 0, lineHeight: 1.7 }}>{detail.sampleText}</p>
      </Card>

      <h3 style={{ margin: '4px 0 0' }}>Thực hành Nói từng câu</h3>
      {(detail.practiceItems || []).map((item, idx) => {
        const recording = activeId === item.id;
        const res = speechResults[item.id];
        const recUrl = recordedUrls[item.id];
        return (
          <Card key={item.id} className="ep-stack" style={{ gap: 10 }}>
            <div className="ep-between">
              <span className="ep-badge ep-badge-primary">Câu {idx + 1}</span>
              {item.hint && <span className="ep-muted" style={{ fontSize: 12.5 }}>💡 {item.hint}</span>}
            </div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{item.promptVi}</div>
            <div style={{ padding: '10px 14px', borderRadius: 10, background: 'var(--surface-2)', fontWeight: 600, color: 'var(--primary)' }}>
              "{item.targetEn}"
            </div>

            <div className="ep-row">
              <Button type="button" size="sm" variant="secondary" onClick={() => speakEnglish(item.targetEn)}>🔊 Nghe mẫu</Button>
              <Button type="button" size="sm" variant={recording ? 'danger' : 'primary'} onClick={() => startSpeaking(item)}>
                {recording ? '⏹ Dừng ghi âm' : '🎙️ Bấm để Nói'}
              </Button>
              {recUrl && <audio controls src={recUrl} style={{ height: 34 }} />}
            </div>

            {res && (
              <div className={res.pct === null ? 'ep-callout' : res.pct >= 70 ? 'ep-ok' : 'ep-error'}>
                {res.pct !== null && (
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    Độ khớp phát âm: {res.pct}% {res.pct >= 70 ? '— Rất tốt!' : '— Hãy nghe mẫu và thử nói chậm lại nhé.'}
                  </div>
                )}
                <div>Bạn đã nói: <em>"{res.spoken}"</em></div>
                {res.wordMatches?.length > 0 && (
                  <div className="ep-row" style={{ gap: 6, marginTop: 6 }}>
                    {res.wordMatches.map((m, i) => (
                      <span key={i} className="ep-badge" style={{ background: m.matched ? '#bbf7d0' : '#fecaca', color: m.matched ? '#166534' : '#991b1b' }}>
                        {m.word}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Card>
        );
      })}

      <Alert type="ok">{completedMsg}</Alert>
      <div>
        <Button type="button" variant="success" size="lg" onClick={markCompleted}>✓ Hoàn thành bài luyện Nói</Button>
      </div>
    </div>
  );
}
