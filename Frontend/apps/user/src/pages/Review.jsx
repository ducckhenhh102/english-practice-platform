import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, AudioButton, Button, Card, ProgressBar, Spinner, api, speakEnglish } from '@ep/ui';

export function ReviewPage() {
  const [data, setData] = useState(null);
  const [initialDue, setInitialDue] = useState(0);
  const [doneInSession, setDoneInSession] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    setErr('');
    api.get('/api/flashcards/due?limit=25')
      .then((d) => {
        setData(d);
        setInitialDue((prev) => (prev === 0 ? d.dueCount : prev));
        setFlipped(false);
      })
      .catch((e) => setErr(e.message));
  }, []);

  useEffect(load, [load]);

  const card = data?.cards?.[0];

  useEffect(() => {
    if (card && !flipped) speakEnglish(card.term, card.audioUrl);
  }, [card, flipped]);

  const grade = useCallback(async (g) => {
    if (!card || busy) return;
    setBusy(true); setErr('');
    try {
      const r = await api.post('/api/flashcards/review', { wordId: card.id, grade: g });
      setFlipped(false);
      if (g >= 3) setDoneInSession((c) => c + 1);
      setData((prev) => ({
        ...prev,
        dueCount: g >= 3 ? Math.max(0, prev.dueCount - 1) : prev.dueCount,
        remainingToday: r.remainingToday,
        cards: prev.cards.slice(1),
      }));
      if (data.cards.length <= 1) load();
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }, [card, busy, data, load]);

  useEffect(() => {
    function onKey(e) {
      if (!card || busy) return;
      if (e.code === 'Space') { e.preventDefault(); setFlipped((f) => !f); }
      if (e.key.toLowerCase() === 'r') speakEnglish(card.term, card.audioUrl);
      if (flipped) {
        if (e.key === '1') grade(0);
        if (e.key === '2') grade(3);
        if (e.key === '3') grade(4);
        if (e.key === '4') grade(5);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [card, flipped, busy, grade]);

  if (!data && !err) return <Spinner />;

  return (
    <div className="ep-container ep-stack" style={{ maxWidth: 680, gap: 18 }}>
      <div className="ep-between">
        <div>
          <h2 style={{ margin: 0 }}>Ôn tập ngắt quãng thông minh (SRS)</h2>
          {data && (
            <div className="ep-muted" style={{ fontSize: 13.5 }}>
              Sổ từ của bạn: <strong>{data.totalSaved || 0}</strong> từ · Nhớ dài hạn: <strong>{data.masteredCount || 0}</strong> từ
              {data.remainingToday !== null && ` · Còn ${data.remainingToday} lượt miễn phí hôm nay`}
            </div>
          )}
        </div>
        {data && <span className="ep-badge ep-badge-primary">Còn {data.dueCount} thẻ đến hạn</span>}
      </div>

      {initialDue > 0 && <ProgressBar value={doneInSession} max={initialDue} />}

      <Alert>{err}</Alert>
      {err && err.includes('Nâng cấp') && <Link to="/pricing"><Button>★ Nâng cấp Pro để ôn không giới hạn</Button></Link>}

      {data && !card && (
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 44 }}>🎉</div>
          <h3 style={{ margin: 0, fontSize: 22 }}>Tuyệt vời! Bạn đã ôn hết các thẻ đến hạn hôm nay</h3>
          <p className="ep-muted" style={{ maxWidth: 460, margin: '0 auto' }}>
            Thuật toán SM-2 đã lên lịch nhắc lại vào đúng thời điểm tối ưu tiếp theo. Bạn có thể học thêm từ mới trong các chủ đề A1–B2.
          </p>
          <div className="ep-row" style={{ justifyContent: 'center', marginTop: 8 }}>
            <Link to="/topics"><Button>Khám phá chủ đề mới</Button></Link>
            <Link to="/"><Button variant="secondary">Về lộ trình</Button></Link>
          </div>
        </Card>
      )}

      {card && (
        <>
          <div className="ep-flip-scene" onClick={() => setFlipped((f) => !f)}>
            <div className={`ep-flip-card ${flipped ? 'is-flipped' : ''}`}>
              <div className="ep-flip-face">
                <span className="ep-badge">{card.partOfSpeech || 'word'} · đã ôn {card.repetitions} lần</span>
                <div style={{ fontSize: 38, fontWeight: 800 }}>{card.term}</div>
                {card.ipa && <div className="ep-muted" style={{ fontSize: 17 }}>{card.ipa}</div>}
                <div style={{ marginTop: 8 }}>
                  <AudioButton audioUrl={card.audioUrl} text={card.term} label="Phát âm (R)" />
                </div>
                <div className="ep-muted" style={{ fontSize: 12.5, marginTop: 14 }}>
                  Hãy nhẩm nghĩa trong đầu rồi nhấn <span className="ep-kbd">Space</span> hoặc bấm vào thẻ để kiểm tra
                </div>
              </div>

              <div className="ep-flip-face ep-flip-back">
                <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--primary)' }}>{card.meaningVi}</div>
                {card.definitionEn && <div className="ep-muted" style={{ fontSize: 13.5 }}>{card.definitionEn}</div>}
                {card.example && (
                  <div style={{ marginTop: 8, padding: '10px 14px', background: 'var(--surface-2)', borderRadius: 10 }}>
                    <div><em>"{card.example}"</em></div>
                    {card.exampleVi && <div className="ep-muted" style={{ fontSize: 13 }}>{card.exampleVi}</div>}
                  </div>
                )}
              </div>
            </div>
          </div>

          {!flipped ? (
            <Button size="lg" onClick={() => setFlipped(true)}>Lật xem đáp án (Space)</Button>
          ) : (
            <Card className="ep-stack" style={{ padding: 16 }}>
              <div className="ep-muted" style={{ textAlign: 'center', fontSize: 13 }}>
                Bạn nhớ từ <strong>"{card.term}"</strong> ở mức nào?
              </div>
              <div className="ep-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                <Button variant="danger" disabled={busy} onClick={() => grade(0)}>1 · Quên (10p)</Button>
                <Button variant="secondary" disabled={busy} onClick={() => grade(3)}>2 · Hơi khó</Button>
                <Button disabled={busy} onClick={() => grade(4)}>3 · Nhớ rõ</Button>
                <Button variant="success" disabled={busy} onClick={() => grade(5)}>4 · Quá dễ</Button>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
