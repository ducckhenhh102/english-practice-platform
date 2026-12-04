import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Button, Card, LevelBadge, Spinner, TierBadge, api, useAuth } from '@ep/ui';
import { InteractiveQuiz } from '../components/InteractiveQuiz.jsx';
import { MarkdownView } from '../components/MarkdownView.jsx';

export function LessonDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [lesson, setLesson] = useState(null);
  const [tab, setTab] = useState('theory');
  const [err, setErr] = useState('');

  useEffect(() => {
    setErr(''); setLesson(null); setTab('theory');
    api.get(`/api/grammar/lessons/${slug}`)
      .then(setLesson)
      .catch((e) => setErr(e.code === 'PREMIUM_REQUIRED' ? 'PREMIUM_REQUIRED' : e.message));
  }, [slug]);

  async function markDone() {
    await api.post(`/api/grammar/lessons/${slug}/complete`);
    setLesson((prev) => ({ ...prev, completed: true }));
  }

  if (err === 'PREMIUM_REQUIRED') {
    return (
      <div className="ep-container" style={{ maxWidth: 580 }}>
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: 38 }}>🔒</div>
          <h2 style={{ margin: 0 }}>Chuyên đề ngữ pháp thuộc Gói Pro</h2>
          <p className="ep-muted">
            Mở khóa toàn bộ 12 chuyên đề ngữ pháp A1→B2 kèm bảng công thức đối chiếu và bài tập giải thích chi tiết từng câu.
          </p>
          <div className="ep-row" style={{ justifyContent: 'center' }}>
            <Link to="/pricing"><Button>Xem gói Pro</Button></Link>
            <Link to="/grammar"><Button variant="secondary">Quay lại danh sách</Button></Link>
          </div>
        </Card>
      </div>
    );
  }
  if (err) return <div className="ep-container"><Alert>{err}</Alert></div>;
  if (!lesson) return <Spinner />;

  return (
    <div className="ep-container ep-stack" style={{ maxWidth: 880, gap: 20 }}>
      <div className="ep-between">
        <div>
          <div className="ep-row" style={{ marginBottom: 8 }}>
            <Link to="/grammar" className="ep-muted" style={{ fontSize: 13 }}>← Tất cả chuyên đề</Link>
            <LevelBadge level={lesson.level} showName />
            <TierBadge tier={lesson.accessTier} />
            {lesson.completed && <span className="ep-badge ep-badge-free">✓ Đã hoàn thành</span>}
          </div>
          <h1 style={{ margin: 0, fontSize: 28 }}>{lesson.title}</h1>
          {lesson.summary && <div className="ep-muted" style={{ marginTop: 4 }}>{lesson.summary}</div>}
        </div>
        {user && !lesson.completed && (
          <Button variant="secondary" size="sm" onClick={markDone}>✓ Đánh dấu đã nắm bài</Button>
        )}
      </div>

      {/* Thanh chuyển đổi Lý thuyết <-> Bài tập chuẩn Test-English.com */}
      <div className="ep-between">
        <div className="ep-tabs">
          <button
            type="button"
            className={`ep-tab ${tab === 'theory' ? 'ep-tab-active' : ''}`}
            onClick={() => setTab('theory')}
          >
            📖 Giải thích & Bảng công thức
          </button>
          <button
            type="button"
            className={`ep-tab ${tab === 'practice' ? 'ep-tab-active' : ''}`}
            onClick={() => setTab('practice')}
          >
            ✍️ Bài tập thực hành ({lesson.questionCount || 0})
          </button>
        </div>
      </div>

      {tab === 'theory' ? (
        <Card className="ep-stack" style={{ padding: 28 }}>
          <MarkdownView content={lesson.contentMd} />
          <div
            className="ep-between"
            style={{ marginTop: 20, paddingTop: 18, borderTop: '1px solid var(--border)' }}
          >
            <span className="ep-muted">Đã đọc xong công thức? Áp dụng ngay để nhớ lâu!</span>
            <Button onClick={() => setTab('practice')}>Chuyển sang làm Bài tập ({lesson.questionCount}) →</Button>
          </div>
        </Card>
      ) : (
        <div className="ep-stack" style={{ gap: 14 }}>
          <div className="ep-between">
            <span className="ep-muted">Đạt từ 70% số câu đúng trở lên hệ thống sẽ tự động đánh dấu hoàn thành chuyên đề.</span>
            <Button size="sm" variant="ghost" onClick={() => setTab('theory')}>📖 Xem lại công thức</Button>
          </div>
          <InteractiveQuiz
            source={`lesson:${lesson.slug}`}
            onCompleted={() => setLesson((prev) => ({ ...prev, completed: true }))}
          />
        </div>
      )}

      {/* Điều hướng bài trước / bài tiếp theo liền mạch */}
      <div className="ep-between" style={{ marginTop: 8 }}>
        {lesson.prevLesson && !lesson.prevLesson.locked ? (
          <Link to={`/grammar/${lesson.prevLesson.slug}`}>
            <Button variant="secondary" size="sm">← {lesson.prevLesson.level}: {lesson.prevLesson.title}</Button>
          </Link>
        ) : <span />}

        {lesson.nextLesson ? (
          lesson.nextLesson.locked ? (
            <Link to="/pricing">
              <Button variant="secondary" size="sm">🔒 Bài tiếp ({lesson.nextLesson.level}) · Mở khóa Pro</Button>
            </Link>
          ) : (
            <Link to={`/grammar/${lesson.nextLesson.slug}`}>
              <Button variant="secondary" size="sm">Bài tiếp: {lesson.nextLesson.title} →</Button>
            </Link>
          )
        ) : null}
      </div>
    </div>
  );
}
