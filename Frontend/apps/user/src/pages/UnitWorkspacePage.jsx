import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Alert, AudioButton, Button, Card, LevelBadge, Spinner, TierBadge, api, speakEnglish, useAuth,
} from '@ep/ui';
import { InteractiveQuiz } from '../components/InteractiveQuiz.jsx';
import { MarkdownView } from '../components/MarkdownView.jsx';
import { ListeningRunner, SpeakingRunner } from '../components/SkillRunners.jsx';
import { FlashcardDeck, LearnSession, MatchGame } from '../components/StudyModes.jsx';

const SKILL_TABS = [
  { id: 'vocab', label: '📖 1. Từ vựng' },
  { id: 'grammar', label: '✍️ 2. Ngữ pháp & Bài tập' },
  { id: 'listening', label: '🎧 3. Luyện Nghe' },
  { id: 'speaking', label: '🎙️ 4. Luyện Nói' },
];

export function UnitWorkspacePage() {
  const { unit } = useParams();
  const unitNum = Number(unit);
  const { user } = useAuth();

  const [meta, setMeta] = useState(null);
  const [skillTab, setSkillTab] = useState('vocab');
  const [vocabMode, setVocabMode] = useState('list');
  const [topic, setTopic] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');

  const loadUnit = useCallback(async () => {
    setErr(''); setMsg(''); setTopic(null); setLesson(null);
    try {
      const units = await api.get('/api/skills/units');
      const u = units.find((x) => x.unit === unitNum);
      if (!u) { setErr('Không tìm thấy Unit này'); return; }
      setMeta(u);
      if (u.lockReason === 'PREMIUM_REQUIRED') { setErr('PREMIUM_REQUIRED'); return; }
      if (u.lockReason === 'SEQUENCE_LOCKED') { setErr('SEQUENCE_LOCKED'); return; }
      if (u.locked) { setErr('PREMIUM_REQUIRED'); return; }

      const [t, l] = await Promise.all([
        u.topic ? api.get(`/api/vocabulary/topics/${u.topic.slug}`) : null,
        u.grammar ? api.get(`/api/grammar/lessons/${u.grammar.slug}`) : null,
      ]);
      setTopic(t);
      setLesson(l);
    } catch (e) {
      setErr(e.code === 'PREMIUM_REQUIRED' ? 'PREMIUM_REQUIRED' : e.message);
    }
  }, [unitNum]);

  useEffect(() => {
    setSkillTab('vocab');
    setVocabMode('list');
    loadUnit();
  }, [loadUnit]);

  const displayNum = meta?.displayUnit || (((unitNum - 1) % 20) + 1);
  const levelLabel = unitNum <= 20
    ? 'A1 · Level 1'
    : unitNum <= 40
      ? 'A2 · Level 2'
      : unitNum <= 60
        ? 'A2 · Level 3'
        : unitNum <= 80
          ? 'B1 · Level 4'
          : 'B1+ · Level 5';

  async function addToReview() {
    if (!topic || !user) return;
    const r = await api.post('/api/flashcards/learn', { topicSlug: topic.slug });
    setMsg(`Đã lưu ${r.total} từ của ${levelLabel} Unit ${displayNum} vào lịch ôn tập SRS.`);
  }

  async function completeUnit() {
    if (!user) return;
    await api.post(`/api/skills/units/${unitNum}/complete`);
    setMsg(`Đã hoàn thành ${levelLabel} Unit ${displayNum}! Unit tiếp theo đã được mở khóa trên lộ trình.`);
    await loadUnit();
  }

  if (err === 'PREMIUM_REQUIRED') {
    return (
      <div className="ep-container" style={{ maxWidth: 580 }}>
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: 40 }}>🔒</div>
          <h2 style={{ margin: 0 }}>{levelLabel} Unit {displayNum} thuộc Gói Pro</h2>
          <p className="ep-muted">Gói thường chỉ miễn phí Unit 1 của A1. Nâng cấp Pro để mở khóa toàn bộ 100 Unit lộ trình A1 → B1+.</p>
          <div className="ep-row" style={{ justifyContent: 'center' }}>
            <Link to="/pricing"><Button>★ Mở khóa Gói Pro</Button></Link>
            <Link to="/units"><Button variant="secondary">← Lộ trình Unit</Button></Link>
          </div>
        </Card>
      </div>
    );
  }
  if (err === 'SEQUENCE_LOCKED') {
    return (
      <div className="ep-container" style={{ maxWidth: 580 }}>
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: 40 }}>⏳</div>
          <h2 style={{ margin: 0 }}>Cần hoàn thành bài trước theo lộ trình</h2>
          <p className="ep-muted">Bạn phải học xong Unit trước đó mới có thể mở khóa {levelLabel} Unit {displayNum}.</p>
          <div className="ep-row" style={{ justifyContent: 'center' }}>
            {unitNum > 1 && <Link to={`/units/${unitNum - 1}`}><Button>← Quay lại học bài trước</Button></Link>}
            <Link to="/units"><Button variant="secondary">Xem Lộ trình</Button></Link>
          </div>
        </Card>
      </div>
    );
  }
  if (err) return <div className="ep-container"><Alert>{err}</Alert></div>;
  if (!meta) return <Spinner />;

  const prevInLevel = displayNum > 1 ? unitNum - 1 : null;
  const nextInLevel = displayNum < 20 ? unitNum + 1 : null;

  return (
    <div className="ep-container ep-stack" style={{ gap: 20 }}>
      {/* Header Unit */}
      <div className="ep-between">
        <div>
          <div className="ep-row" style={{ marginBottom: 6 }}>
            <Link to="/units" className="ep-muted" style={{ fontSize: 13 }}>← Danh sách Unit Prepare</Link>
            <LevelBadge level={meta.level} showName />
            <TierBadge tier={meta.accessTier} />
          </div>
          <h1 style={{ margin: 0, fontSize: 28 }}>{meta.title}</h1>
          <div className="ep-muted" style={{ marginTop: 4 }}>{meta.description}</div>
        </div>

        <div className="ep-row">
          {user && !meta.completed && (
            <Button size="sm" onClick={completeUnit}>✓ Hoàn thành Unit {displayNum} (+10 XP)</Button>
          )}
          {meta.completed && <span className="ep-badge ep-badge-free">✓ Đã hoàn thành</span>}
          {prevInLevel && <Link to={`/units/${prevInLevel}`}><Button size="sm" variant="secondary">← Unit {displayNum - 1}</Button></Link>}
          {nextInLevel && <Link to={`/units/${nextInLevel}`}><Button size="sm" variant="secondary">Unit {displayNum + 1} →</Button></Link>}
        </div>
      </div>

      {/* 4 Tab Kỹ năng trong 1 Unit */}
      <div className="ep-tabs">
        {SKILL_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`ep-tab ${skillTab === t.id ? 'ep-tab-active' : ''}`}
            onClick={() => setSkillTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: TỪ VỰNG */}
      {skillTab === 'vocab' && topic && (
        <div className="ep-stack" style={{ gap: 16 }}>
          <div className="ep-between">
            <div className="ep-tabs">
              {[
                { id: 'list', label: `Sổ từ (${topic.words.length})` },
                { id: 'flashcards', label: 'Thẻ lật 3D' },
                { id: 'learn', label: 'Học chủ động' },
                { id: 'match', label: 'Ghép thẻ tốc độ' },
              ].map((m) => (
                <button key={m.id} type="button" className={`ep-tab ${vocabMode === m.id ? 'ep-tab-active' : ''}`} onClick={() => setVocabMode(m.id)}>
                  {m.label}
                </button>
              ))}
            </div>
            {user && <Button size="sm" variant="secondary" onClick={addToReview}>+ Lưu vào SRS</Button>}
          </div>

          <Alert type="ok">{msg}</Alert>

          {vocabMode === 'list' && (
            <div className="ep-stack" style={{ gap: 10 }}>
              {topic.words.map((w, i) => (
                <Card key={w.id} className="ep-stack" style={{ gap: 6, padding: '16px 20px' }}>
                  <div className="ep-between">
                    <div className="ep-row">
                      <span className="ep-muted" style={{ fontWeight: 700, width: 24 }}>{i + 1}.</span>
                      <strong style={{ fontSize: 19 }}>{w.term}</strong>
                      {w.ipa && <span className="ep-muted">{w.ipa}</span>}
                      {w.partOfSpeech && <span className="ep-badge">{w.partOfSpeech}</span>}
                      <AudioButton audioUrl={w.audioUrl} text={w.term} />
                    </div>
                    <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{w.meaningVi}</span>
                  </div>
                  {w.example && (
                    <div className="ep-between ep-muted" style={{ paddingLeft: 34, fontSize: 13.5 }}>
                      <span><em>"{w.example}"</em>{w.exampleVi ? ` — ${w.exampleVi}` : ''}</span>
                      <Button type="button" size="sm" variant="ghost" onClick={() => speakEnglish(w.example)}>🔊</Button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {vocabMode === 'flashcards' && <FlashcardDeck words={topic.words} />}
          {vocabMode === 'learn' && <LearnSession topicSlug={topic.slug} words={topic.words} />}
          {vocabMode === 'match' && <MatchGame topicSlug={topic.slug} words={topic.words} />}
        </div>
      )}

      {/* TAB 2: NGỮ PHÁP & BÀI TẬP */}
      {skillTab === 'grammar' && lesson && (
        <div className="ep-stack" style={{ gap: 18 }}>
          <Card style={{ padding: 26 }}>
            <h2 style={{ marginTop: 0 }}>{lesson.title}</h2>
            <MarkdownView content={lesson.contentMd} />
          </Card>
          <h3 style={{ margin: 0 }}>Bài tập Ngữ pháp Unit {unitNum}</h3>
          <InteractiveQuiz source={`lesson:${lesson.slug}`} />
        </div>
      )}

      {/* TAB 3: NGHE */}
      {skillTab === 'listening' && meta.listening && (
        <ListeningRunner slug={meta.listening.slug} />
      )}

      {/* TAB 4: NÓI */}
      {skillTab === 'speaking' && meta.speaking && (
        <SpeakingRunner slug={meta.speaking.slug} />
      )}
    </div>
  );
}
