import { useEffect, useMemo, useState } from 'react';
import { Alert, AudioButton, Button, Card, ProgressBar, api, speakEnglish, useAuth } from '@ep/ui';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ─────────────────────────────────────────────────────────
 * 1. CHẾ ĐỘ THẺ LẬT 3D (Quizlet Flashcards + phím tắt)
 * ───────────────────────────────────────────────────────── */
export function FlashcardDeck({ words }) {
  const [deck, setDeck] = useState(words);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => { setDeck(words); setIdx(0); setFlipped(false); }, [words]);

  const card = deck[idx];

  useEffect(() => {
    if (card && autoPlay && !flipped) speakEnglish(card.term, card.audioUrl);
  }, [idx, card, autoPlay, flipped]);

  useEffect(() => {
    function onKey(e) {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); setFlipped((f) => !f); }
      if (e.key === 'ArrowRight') { setFlipped(false); setIdx((i) => (i + 1) % deck.length); }
      if (e.key === 'ArrowLeft') { setFlipped(false); setIdx((i) => (i - 1 + deck.length) % deck.length); }
      if (e.key.toLowerCase() === 'a' && card) speakEnglish(card.term, card.audioUrl);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length, card]);

  if (!card) return null;

  return (
    <div className="ep-stack" style={{ maxWidth: 680, margin: '0 auto', gap: 16 }}>
      <div className="ep-between">
        <span className="ep-muted" style={{ fontWeight: 600 }}>Thẻ {idx + 1} / {deck.length}</span>
        <div className="ep-row">
          <label className="ep-muted" style={{ fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} />
            Tự động phát âm
          </label>
          <Button size="sm" variant="secondary" onClick={() => { setDeck(shuffle(words)); setIdx(0); setFlipped(false); }}>
            🔀 Xáo thẻ
          </Button>
        </div>
      </div>

      <ProgressBar value={idx + 1} max={deck.length} height={6} />

      <div className="ep-flip-scene" onClick={() => setFlipped((f) => !f)}>
        <div className={`ep-flip-card ${flipped ? 'is-flipped' : ''}`}>
          <div className="ep-flip-face">
            <span className="ep-badge">{card.partOfSpeech || 'word'}</span>
            <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em' }}>{card.term}</div>
            {card.ipa && <div className="ep-muted" style={{ fontSize: 17 }}>{card.ipa}</div>}
            <div style={{ marginTop: 8 }}>
              <AudioButton audioUrl={card.audioUrl} text={card.term} label="Phát âm" />
            </div>
            <div className="ep-muted" style={{ fontSize: 12, marginTop: 14 }}>
              Nhấp vào thẻ hoặc nhấn <span className="ep-kbd">Space</span> để lật mặt sau
            </div>
          </div>

          <div className="ep-flip-face ep-flip-back">
            <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--primary)' }}>{card.meaningVi}</div>
            {card.definitionEn && <div className="ep-muted" style={{ maxWidth: 500 }}>{card.definitionEn}</div>}
            {card.example && (
              <div style={{ marginTop: 10, padding: '10px 14px', background: 'var(--surface-2)', borderRadius: 10, maxWidth: 520 }}>
                <div style={{ fontWeight: 600 }}>"{card.example}"</div>
                {card.exampleVi && <div className="ep-muted" style={{ fontSize: 13, marginTop: 3 }}>{card.exampleVi}</div>}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="ep-between">
        <Button variant="secondary" onClick={() => { setFlipped(false); setIdx((i) => (i - 1 + deck.length) % deck.length); }}>
          ← Thẻ trước
        </Button>
        <span className="ep-muted" style={{ fontSize: 12 }}>
          Phím tắt: <span className="ep-kbd">←</span> <span className="ep-kbd">→</span> chuyển thẻ · <span className="ep-kbd">A</span> nghe lại
        </span>
        <Button onClick={() => { setFlipped(false); setIdx((i) => (i + 1) % deck.length); }}>
          Thẻ tiếp →
        </Button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
 * 2. CHẾ ĐỘ HỌC CHỦ ĐỘNG (Memrise / Quizlet Learn Mode)
 * Xen kẽ: Chọn nghĩa -> Nghe chọn từ -> Gõ lại chính tả
 * ───────────────────────────────────────────────────────── */
export function LearnSession({ topicSlug, words, onFinished }) {
  const { user } = useAuth();

  const initialQueue = useMemo(() => {
    const tasks = [];
    words.forEach((w) => {
      const distractors = shuffle(words.filter((o) => o.id !== w.id)).slice(0, 3);
      tasks.push({
        kind: 'MEANING',
        word: w,
        options: shuffle([w, ...distractors]),
      });
      tasks.push({
        kind: 'SPELL',
        word: w,
      });
    });
    return tasks;
  }, [words]);

  const [queue, setQueue] = useState(initialQueue);
  const [completed, setCompleted] = useState(0);
  const [picked, setPicked] = useState(null);
  const [typed, setTyped] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [savedMsg, setSavedMsg] = useState('');

  const totalSteps = initialQueue.length;
  const current = queue[0];

  useEffect(() => {
    if (current?.kind === 'MEANING') speakEnglish(current.word.term, current.word.audioUrl);
  }, [current]);

  function answerChoice(opt) {
    if (feedback) return;
    const ok = opt.id === current.word.id;
    setPicked(opt.id);
    setFeedback({ ok, expected: current.word.meaningVi });
    speakEnglish(current.word.term, current.word.audioUrl);
  }

  function submitSpell(e) {
    e.preventDefault();
    if (feedback || !typed.trim()) return;
    const ok = typed.trim().toLowerCase() === current.word.term.toLowerCase();
    setFeedback({ ok, expected: current.word.term });
    speakEnglish(current.word.term, current.word.audioUrl);
  }

  async function nextTask() {
    const rest = queue.slice(1);
    const nextQueue = feedback?.ok ? rest : [...rest, current];
    if (feedback?.ok) setCompleted((c) => c + 1);
    setPicked(null);
    setTyped('');
    setFeedback(null);
    setQueue(nextQueue);

    if (nextQueue.length === 0 && user) {
      try {
        const r = await api.post('/api/flashcards/complete-session', { topicSlug });
        setSavedMsg(`Đã cộng +${r.xpEarned} XP và lên lịch ôn tập thông minh SRS cho ${r.total} từ!`);
        if (onFinished) onFinished();
      } catch {
        /* ignore */
      }
    }
  }

  if (!current) {
    return (
      <Card className="ep-stack" style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', padding: 36 }}>
        <div style={{ fontSize: 44 }}>🎉</div>
        <h2 style={{ margin: 0 }}>Bạn đã thuộc trọn bộ {words.length} từ trong chủ đề!</h2>
        <p className="ep-muted" style={{ margin: 0 }}>
          Bạn vừa vượt qua cả hai vòng Nhận diện nghĩa và Gõ chính tả chuẩn xác 100%.
        </p>
        {savedMsg && <Alert type="ok">{savedMsg}</Alert>}
        <div className="ep-row" style={{ justifyContent: 'center', marginTop: 8 }}>
          <Button onClick={() => { setQueue(initialQueue); setCompleted(0); setSavedMsg(''); }}>
            Luyện lại một vòng nữa
          </Button>
        </div>
      </Card>
    );
  }

  const w = current.word;
  const maskedExample = w.example
    ? w.example.replace(new RegExp(w.term, 'gi'), '_____')
    : null;

  return (
    <Card className="ep-stack" style={{ maxWidth: 660, margin: '0 auto', gap: 18 }}>
      <div className="ep-between">
        <span className="ep-badge ep-badge-primary">
          {current.kind === 'MEANING' ? 'Bước 1 · Nhận diện nghĩa' : 'Bước 2 · Gõ chính tả tiếng Anh'}
        </span>
        <span className="ep-muted" style={{ fontWeight: 600 }}>{completed} / {totalSteps} bước hoàn tất</span>
      </div>
      <ProgressBar value={completed} max={totalSteps} />

      {current.kind === 'MEANING' ? (
        <div className="ep-stack" style={{ gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800 }}>{w.term}</div>
              {w.ipa && <div className="ep-muted">{w.ipa} ({w.partOfSpeech})</div>}
            </div>
            <AudioButton audioUrl={w.audioUrl} text={w.term} label="Nghe" />
          </div>

          <div className="ep-stack" style={{ gap: 10 }}>
            {current.options.map((opt, i) => {
              let cls = 'ep-option';
              if (feedback) {
                if (opt.id === w.id) cls += ' ep-option-correct';
                else if (opt.id === picked) cls += ' ep-option-wrong';
              }
              return (
                <button key={opt.id} type="button" className={cls} disabled={Boolean(feedback)} onClick={() => answerChoice(opt)}>
                  <span className="ep-option-key">{i + 1}</span>
                  <span>{opt.meaningVi}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <form className="ep-stack" style={{ gap: 14 }} onSubmit={submitSpell}>
          <div>
            <div className="ep-muted" style={{ fontSize: 13 }}>Gõ từ tiếng Anh ({w.partOfSpeech}) có nghĩa là:</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)', marginTop: 4 }}>{w.meaningVi}</div>
            {maskedExample && <div className="ep-muted" style={{ marginTop: 6 }}>Ví dụ: <em>"{maskedExample}"</em></div>}
          </div>

          <div className="ep-row">
            <input
              className="ep-input"
              style={{ flex: 1, fontSize: 17, fontWeight: 600 }}
              autoFocus
              disabled={Boolean(feedback)}
              placeholder={`Gợi ý: bắt đầu bằng "${w.term[0]}" (${w.term.length} ký tự)`}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
            />
            {!feedback && <Button>Kiểm tra</Button>}
          </div>
        </form>
      )}

      {feedback && (
        <div className={feedback.ok ? 'ep-ok' : 'ep-error'}>
          <div style={{ fontWeight: 700 }}>
            {feedback.ok ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án là: ${w.term} (${w.meaningVi})`}
          </div>
          {w.example && <div style={{ marginTop: 4, fontSize: 13.5 }}><em>{w.example}</em> — {w.exampleVi}</div>}
          <div style={{ marginTop: 10 }}>
            <Button size="sm" variant={feedback.ok ? 'success' : 'primary'} onClick={nextTask}>
              {feedback.ok ? 'Tiếp tục →' : 'Đã hiểu, ôn lại sau →'}
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

/* ─────────────────────────────────────────────────────────
 * 3. TRÒ CHƠI GHÉP THẺ TỐC ĐỘ (Quizlet Match Game)
 * ───────────────────────────────────────────────────────── */
export function MatchGame({ topicSlug, words }) {
  const bestKey = `ep_match_best_${topicSlug}`;
  const [best, setBest] = useState(() => Number(localStorage.getItem(bestKey) || 0));
  const [tiles, setTiles] = useState([]);
  const [selected, setSelected] = useState(null);
  const [wrongPair, setWrongPair] = useState([]);
  const [matchedIds, setMatchedIds] = useState(new Set());
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  function startNew() {
    const pick = shuffle(words).slice(0, Math.min(6, words.length));
    const items = shuffle(
      pick.flatMap((w) => [
        { key: `en-${w.id}`, wordId: w.id, side: 'en', text: w.term, word: w },
        { key: `vi-${w.id}`, wordId: w.id, side: 'vi', text: w.meaningVi, word: w },
      ]),
    );
    setTiles(items);
    setSelected(null);
    setWrongPair([]);
    setMatchedIds(new Set());
    setElapsed(0);
    setRunning(true);
  }

  useEffect(() => { startNew(); }, [topicSlug]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((t) => +(t + 0.1).toFixed(1)), 100);
    return () => clearInterval(id);
  }, [running]);

  function clickTile(tile) {
    if (!running || matchedIds.has(tile.wordId) || wrongPair.length) return;
    if (!selected) {
      setSelected(tile);
      if (tile.side === 'en') speakEnglish(tile.word.term, tile.word.audioUrl);
      return;
    }
    if (selected.key === tile.key) {
      setSelected(null);
      return;
    }
    if (selected.wordId === tile.wordId && selected.side !== tile.side) {
      speakEnglish(tile.word.term, tile.word.audioUrl);
      const next = new Set(matchedIds);
      next.add(tile.wordId);
      setMatchedIds(next);
      setSelected(null);
      if (next.size * 2 === tiles.length) {
        setRunning(false);
        if (!best || elapsed < best) {
          setBest(elapsed);
          localStorage.setItem(bestKey, String(elapsed));
        }
      }
    } else {
      setWrongPair([selected.key, tile.key]);
      setElapsed((t) => +(t + 1).toFixed(1)); // phạt +1s giống Quizlet Match
      setTimeout(() => {
        setWrongPair([]);
        setSelected(null);
      }, 420);
    }
  }

  const finished = tiles.length > 0 && matchedIds.size * 2 === tiles.length;

  return (
    <div className="ep-stack" style={{ gap: 16 }}>
      <Card className="ep-between" style={{ padding: '14px 20px' }}>
        <div className="ep-row" style={{ gap: 20 }}>
          <div>⏱ Thời gian: <strong style={{ fontSize: 20, color: 'var(--primary)' }}>{elapsed.toFixed(1)}s</strong></div>
          {best > 0 && <div className="ep-muted">🏆 Kỷ lục của bạn: <strong>{best.toFixed(1)}s</strong></div>}
        </div>
        <Button size="sm" variant="secondary" onClick={startNew}>Chơi ván mới</Button>
      </Card>

      {finished ? (
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: 44 }}>⚡</div>
          <h2 style={{ margin: 0 }}>Ghép sạch trong {elapsed.toFixed(1)} giây!</h2>
          <p className="ep-muted" style={{ margin: 0 }}>
            {elapsed <= best ? 'Kỷ lục mới! Phản xạ từ vựng của bạn rất nhạy.' : `Kỷ lục hiện tại của bạn là ${best.toFixed(1)}s — thử phá kỷ lục nhé!`}
          </p>
          <div style={{ marginTop: 8 }}><Button onClick={startNew}>Phá kỷ lục ngay</Button></div>
        </Card>
      ) : (
        <div className="ep-match-grid">
          {tiles.map((t) => {
            const isDone = matchedIds.has(t.wordId);
            const isSel = selected?.key === t.key;
            const isWrong = wrongPair.includes(t.key);
            const cls = [
              'ep-match-tile',
              isDone ? 'ep-match-done' : '',
              isSel ? 'ep-match-selected' : '',
              isWrong ? 'ep-match-wrong' : '',
            ].join(' ');
            return (
              <button key={t.key} type="button" className={cls} onClick={() => clickTile(t)}>
                <span>{t.text}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
