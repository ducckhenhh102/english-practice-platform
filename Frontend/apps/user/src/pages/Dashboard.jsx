import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AudioButton, Button, CEFR_LEVELS, Card, LevelBadge, ProgressBar, Spinner, api, hasPremium, speakEnglish, useAuth,
} from '@ep/ui';

function StatTile({ icon, iconBg, iconColor, label, value, sub, action }) {
  return (
    <Card className="ep-stack" style={{ justifyContent: 'space-between', gap: 10 }}>
      <div className="ep-between">
        <span className="ep-muted" style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
        <span
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: iconBg,
            color: iconColor,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          {icon}
        </span>
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>{value}</div>
      {action ? action : <div className="ep-muted" style={{ fontSize: 12.5 }}>{sub}</div>}
    </Card>
  );
}

function GuestLanding() {
  const [flipped, setFlipped] = useState(false);
  const [demoAnswer, setDemoAnswer] = useState(null);

  const coreLevels = CEFR_LEVELS.filter((lv) => lv.code !== 'B2');

  return (
    <div className="ep-container ep-stack" style={{ gap: 34 }}>
      {/* Hero */}
      <section className="ep-hero">
        <div className="ep-between" style={{ alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 460px', maxWidth: 620 }}>
            <span className="ep-badge" style={{ background: 'rgba(255,255,255,0.14)', color: '#e0e7ff', marginBottom: 14 }}>
              ✨ Lộ trình CEFR A1 → B1+ & Kho 60 Đề thi TOEIC Online
            </span>
            <h1 style={{ fontSize: 40, lineHeight: 1.16, margin: '0 0 14px', letterSpacing: '-0.03em' }}>
              Học Tiếng Anh bài bản từ mất gốc đến giao tiếp & TOEIC 990
            </h1>
            <p className="ep-muted" style={{ fontSize: 16, marginBottom: 24, lineHeight: 1.65 }}>
              Kết hợp <strong>100 Unit</strong> từ vựng – ngữ pháp – nghe – nói chuẩn Cambridge, thuật toán ôn tập thông minh <strong>SRS</strong> và phòng thi thử <strong>60 đề TOEIC</strong> chấm điểm tức thì.
            </p>
            <div className="ep-row" style={{ gap: 12, flexWrap: 'wrap' }}>
              <Link to="/placement-test">
                <Button size="lg" style={{ background: '#10b981', boxShadow: '0 6px 18px rgba(16,185,129,0.35)' }}>
                  🎯 Test trình độ miễn phí
                </Button>
              </Link>
              <Link to="/exams">
                <Button size="lg" style={{ background: 'rgba(255,255,255,0.16)', borderColor: 'rgba(255,255,255,0.28)', boxShadow: 'none' }}>
                  📝 Thi thử TOEIC (60 đề)
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="secondary">Tạo tài khoản</Button>
              </Link>
            </div>
          </div>

          {/* Mini Demo Flashcard */}
          <div
            onClick={() => { setFlipped((f) => !f); speakEnglish('achievement'); }}
            style={{
              flex: '1 1 280px',
              maxWidth: 350,
              background: 'rgba(255,255,255,0.98)',
              color: 'var(--text)',
              borderRadius: 20,
              padding: 24,
              cursor: 'pointer',
              boxShadow: '0 22px 44px rgba(0,0,0,0.28)',
              border: '1px solid rgba(255,255,255,0.4)',
            }}
          >
            <div className="ep-between" style={{ marginBottom: 12 }}>
              <LevelBadge level="B1" showName />
              <span className="ep-muted" style={{ fontSize: 12 }}>Chạm để lật thẻ ↻</span>
            </div>
            {!flipped ? (
              <div style={{ padding: '16px 0', textAlign: 'center' }}>
                <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>achievement</div>
                <div className="ep-muted" style={{ marginTop: 4 }}>/əˈtʃiːv.mənt/ · danh từ</div>
                <div style={{ marginTop: 14 }}>
                  <AudioButton text="achievement" label="Nghe phát âm" />
                </div>
              </div>
            ) : (
              <div style={{ padding: '12px 0' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>thành tựu, đạt được</div>
                <div className="ep-muted" style={{ fontSize: 13.5, marginTop: 8, lineHeight: 1.55 }}>
                  <em>"Winning the music prize was a huge achievement."</em>
                </div>
                <div className="ep-muted" style={{ fontSize: 12.5, marginTop: 4 }}>
                  Giành giải âm nhạc là một thành tựu lớn.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Strip 4 điểm nổi bật */}
      <div className="ep-grid-4">
        {[
          { icon: '🧭', num: '100 Unit', desc: 'Lộ trình nối tiếp từ mất gốc A1 đến B1+' },
          { icon: '📚', num: '1.380+ Từ', desc: 'Từ vựng kèm IPA, Audio bản xứ & ví dụ' },
          { icon: '📝', num: '60 Đề TOEIC', desc: 'Đủ Part 2–7, đếm giờ & chấm thang 990' },
          { icon: '🧠', num: 'Thuật toán SRS', desc: 'Tự động nhắc ôn đúng lúc sắp quên' },
        ].map((item) => (
          <Card key={item.num} style={{ padding: '18px 20px' }}>
            <div className="ep-row" style={{ gap: 12, alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: 'var(--primary-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17 }}>{item.num}</div>
                <div className="ep-muted" style={{ fontSize: 13, lineHeight: 1.45 }}>{item.desc}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Lộ trình 3 cấp độ cân đối 3 cột */}
      <section className="ep-stack" style={{ gap: 16 }}>
        <div className="ep-between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 24 }}>Lộ trình 3 cấp độ tinh gọn: A1 → A2 → B1</h2>
            <div className="ep-muted" style={{ marginTop: 4 }}>
              Tập trung vào từ vựng, ngữ pháp và phản xạ nghe nói dùng được ngay trong học tập & công việc.
            </div>
          </div>
          <Link to="/units"><Button variant="secondary" size="sm">Xem toàn bộ lộ trình →</Button></Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
          {coreLevels.map((lv, i) => (
            <Card key={lv.code} hover className="ep-stack" style={{ justifyContent: 'space-between', borderTop: `4px solid ${lv.color}` }}>
              <div className="ep-stack" style={{ gap: 10 }}>
                <div className="ep-between">
                  <LevelBadge level={lv.code} showName />
                  <span className="ep-muted" style={{ fontSize: 12, fontWeight: 600 }}>Chặng {i + 1}/3</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: 18 }}>{lv.en}</div>
                <p className="ep-muted" style={{ margin: 0, fontSize: 14, lineHeight: 1.55 }}>{lv.desc}</p>
              </div>
              <div className="ep-row" style={{ marginTop: 14, gap: 8 }}>
                <Link to={`/topics?level=${lv.code}`}><Button size="sm" variant="secondary">Từ vựng {lv.code}</Button></Link>
                <Link to={`/grammar?level=${lv.code}`}><Button size="sm" variant="ghost">Ngữ pháp →</Button></Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Thử sức nhanh + TOEIC Online */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20 }}>
        <Card className="ep-stack" style={{ gap: 14 }}>
          <span className="ep-badge ep-badge-primary" style={{ alignSelf: 'flex-start' }}>⚡ Chấm & giải thích tức thì</span>
          <h3 style={{ margin: 0, fontSize: 20 }}>Thử sức nhanh 1 câu ngữ pháp B1</h3>
          <div style={{ fontWeight: 600, fontSize: 16 }}>If I ___ you, I would apply for that scholarship immediately.</div>
          <div className="ep-stack" style={{ gap: 8 }}>
            {['am', 'were', 'will be', 'have been'].map((opt, i) => {
              let cls = 'ep-option';
              if (demoAnswer !== null) {
                if (i === 1) cls += ' ep-option-correct';
                else if (i === demoAnswer) cls += ' ep-option-wrong';
              }
              return (
                <button key={opt} type="button" className={cls} onClick={() => setDemoAnswer(i)}>
                  <span className="ep-option-key">{String.fromCharCode(65 + i)}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          {demoAnswer !== null && (
            <div className={demoAnswer === 1 ? 'ep-ok' : 'ep-error'}>
              <strong>{demoAnswer === 1 ? '✓ Chính xác!' : '✗ Chưa đúng — Đáp án là B (were).'}</strong>
              <div style={{ marginTop: 4 }}>💡 Câu điều kiện loại 2 giả định trái hiện tại: dùng <strong>were</strong> cho mọi ngôi trong mẫu <em>"If I were you..."</em></div>
            </div>
          )}
        </Card>

        <Card className="ep-stack" style={{ justifyContent: 'space-between', gap: 16 }}>
          <div className="ep-stack" style={{ gap: 12 }}>
            <span className="ep-badge ep-badge-free" style={{ alignSelf: 'flex-start' }}>🎯 Luyện thi & Học thông minh</span>
            <h3 style={{ margin: 0, fontSize: 20 }}>Học chắc kiến thức, thi thử chuẩn TOEIC</h3>
            <div className="ep-stack" style={{ gap: 10, fontSize: 14.5, lineHeight: 1.55 }}>
              <div><strong>1. Học từ đa giác quan:</strong> Nghe audio bản xứ, phiên âm IPA, thẻ lật 3D, gõ chính tả & ghép thẻ tốc độ.</div>
              <div><strong>2. Ôn tập SRS (SM-2):</strong> Hệ thống tự canh thời điểm sắp quên để nhắc ôn đúng lúc (1 ngày → 6 ngày → dài hạn).</div>
              <div><strong>3. Phòng thi 60 đề TOEIC Online:</strong> Đủ Part 2–7, có audio Listening, phiếu tô trắc nghiệm và chấm thang 990 ngay.</div>
            </div>
          </div>
          <div className="ep-row" style={{ gap: 10, flexWrap: 'wrap' }}>
            <Link to="/exams"><Button>📝 Vào phòng thi TOEIC</Button></Link>
            <Link to="/topics"><Button variant="secondary">Học từ vựng miễn phí</Button></Link>
          </div>
        </Card>
      </section>
    </div>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    if (user) api.get('/api/progress').then(setProgress).catch(() => {});
  }, [user]);

  if (!user) return <GuestLanding />;
  if (!progress) return <Spinner />;

  const goal = user.dailyGoal || 20;
  const todayActions = progress.today.reviews + Math.round(progress.today.xp / 3);
  const goalPct = Math.min(100, Math.round((todayActions / goal) * 100));
  const coreProgress = (progress.levels || []).filter((lv) => lv.level !== 'B2');

  return (
    <div className="ep-container ep-stack" style={{ gap: 24 }}>
      {/* Banner chào mừng hiện đại */}
      <section
        style={{
          background: 'linear-gradient(135deg, #312e81 0%, #4338ca 55%, #0284c7 100%)',
          color: '#fff',
          borderRadius: 22,
          padding: '26px 28px',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div className="ep-between" style={{ flexWrap: 'wrap', gap: 18 }}>
          <div className="ep-row" style={{ gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                background: 'rgba(255,255,255,0.18)',
                border: '1px solid rgba(255,255,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="ep-row" style={{ gap: 8, flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: 24 }}>Chào {user.displayName} 👋</h2>
                <span
                  className="ep-badge"
                  style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)' }}
                >
                  {user.role === 'ADMIN' ? '⚡ Quản trị viên' : hasPremium(user) ? '★ Thành viên Pro' : 'Gói Miễn phí'}
                </span>
              </div>
              <div style={{ color: '#dbeafe', fontSize: 14, marginTop: 4 }}>
                {hasPremium(user)
                  ? (user.role === 'ADMIN'
                      ? 'Mở khóa toàn bộ lộ trình 100 Unit A1–B1+ & 60 đề thi TOEIC Online'
                      : `Gói Pro đang hoạt động${user.plan?.expiresAt ? ` · Hiệu lực đến ${new Date(user.plan.expiresAt).toLocaleDateString('vi-VN')}` : ''}`)
                  : 'Nâng cấp Pro để mở khóa trọn bộ 100 Unit, 60 đề TOEIC & ôn tập SRS không giới hạn'}
              </div>
            </div>
          </div>

          <div className="ep-row" style={{ gap: 10, flexWrap: 'wrap' }}>
            <Link to="/units">
              <Button size="sm" style={{ background: '#10b981', boxShadow: '0 4px 12px rgba(16,185,129,0.35)' }}>
                ▶ Tiếp tục học Unit
              </Button>
            </Link>
            <Link to="/exams">
              <Button size="sm" style={{ background: 'rgba(255,255,255,0.16)', borderColor: 'rgba(255,255,255,0.28)', boxShadow: 'none' }}>
                📝 Thi TOEIC (60 đề)
              </Button>
            </Link>
            {!hasPremium(user) && (
              <Link to="/pricing">
                <Button size="sm" variant="secondary">★ Nâng cấp Pro</Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 4 chỉ số cốt lõi */}
      <div className="ep-grid-4">
        <StatTile
          icon="🎯"
          iconBg="var(--primary-soft)"
          iconColor="var(--primary)"
          label="Mục tiêu hôm nay"
          value={`${goalPct}%`}
          action={(
            <div className="ep-stack" style={{ gap: 6 }}>
              <ProgressBar value={goalPct} max={100} />
              <div className="ep-muted" style={{ fontSize: 12.5 }}>{progress.today.xp} XP · {progress.today.reviews} thẻ đã ôn</div>
            </div>
          )}
        />
        <StatTile
          icon="🔥"
          iconBg="var(--warning-soft)"
          iconColor="var(--warning)"
          label="Chuỗi học liên tiếp"
          value={`${progress.streak} ngày`}
          sub={<>Tổng tích lũy: <strong>{progress.totalXp} XP</strong></>}
        />
        <StatTile
          icon="🧠"
          iconBg="var(--lv-a2-soft)"
          iconColor="var(--lv-a2)"
          label="Cần ôn tập SRS ngay"
          value={`${progress.dueNow} thẻ`}
          action={(
            <div className="ep-between">
              <span className="ep-muted" style={{ fontSize: 12.5 }}>Chuẩn SM-2</span>
              <Link to="/review"><Button size="sm">{progress.dueNow > 0 ? 'Ôn ngay →' : 'Sổ từ'}</Button></Link>
            </div>
          )}
        />
        <StatTile
          icon="🏆"
          iconBg="var(--success-soft)"
          iconColor="var(--success)"
          label="Kiến thức đã tích lũy"
          value={`${progress.wordsLearning} từ`}
          sub={<><strong>{progress.lessonsCompleted}</strong> bài ngữ pháp · <strong>{progress.wordsMastered}</strong> từ nhớ sâu</>}
        />
      </div>

      {/* Lối tắt nhanh 4 tính năng chính */}
      <div className="ep-grid-4">
        {[
          { to: '/units', icon: '🗺️', title: 'Lộ trình 100 Unit', desc: 'Học nối tiếp Từ vựng, Ngữ pháp, Nghe & Nói' },
          { to: '/exams', icon: '📝', title: '60 Đề thi TOEIC', desc: 'Phòng thi đếm giờ & chấm điểm thang 990' },
          { to: '/listening', icon: '🎧', title: 'Luyện Nghe – Nói', desc: '100 bài Audio bản xứ & thực hành phát âm' },
          { to: '/placement-test', icon: '🎯', title: 'Test trình độ', desc: 'Đánh giá nhanh năng lực A1 → B1+ trong 2 phút' },
        ].map((q) => (
          <Link key={q.to} to={q.to} style={{ color: 'inherit' }}>
            <Card hover className="ep-row" style={{ gap: 12, padding: '16px 18px', height: '100%' }}>
              <div style={{ fontSize: 26, flexShrink: 0 }}>{q.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{q.title}</div>
                <div className="ep-muted" style={{ fontSize: 12.5, lineHeight: 1.4 }}>{q.desc}</div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Lộ trình 3 cấp A1 -> B1 cân đối 3 cột */}
      <section className="ep-stack" style={{ gap: 14 }}>
        <div className="ep-between" style={{ flexWrap: 'wrap', gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: 20 }}>Tiến độ lộ trình A1 → B1+ của bạn</h3>
          <span className="ep-muted" style={{ fontSize: 13 }}>Hoàn thành từ vựng & ngữ pháp từng bậc để thăng cấp vững chắc</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
          {coreProgress.map((lv) => {
            const meta = CEFR_LEVELS.find((c) => c.code === lv.level) || CEFR_LEVELS[0];
            return (
              <Card key={lv.level} hover className="ep-stack" style={{ justifyContent: 'space-between', borderTop: `4px solid ${meta.color}` }}>
                <div className="ep-stack" style={{ gap: 10 }}>
                  <div className="ep-between">
                    <LevelBadge level={lv.level} showName />
                    <strong style={{ color: meta.color, fontSize: 16 }}>{lv.percent}%</strong>
                  </div>
                  <ProgressBar value={lv.percent} max={100} color={meta.color} />
                  <div className="ep-muted" style={{ fontSize: 13.5 }}>
                    📘 Từ vựng: <strong>{lv.wordsLearned}/{lv.wordsTotal}</strong> từ ({lv.topicsTotal} chủ đề)
                  </div>
                  <div className="ep-muted" style={{ fontSize: 13.5 }}>
                    ✍️ Ngữ pháp: <strong>{lv.lessonsDone}/{lv.lessonsTotal}</strong> chuyên đề
                  </div>
                </div>
                <div className="ep-row" style={{ marginTop: 10, gap: 8 }}>
                  <Link to={`/topics?level=${lv.level}`}><Button size="sm" variant="secondary">Học từ</Button></Link>
                  <Link to={`/grammar?level=${lv.level}`}><Button size="sm" variant="ghost">Ngữ pháp →</Button></Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Thống kê trí nhớ SRS & Lịch sử bài làm / thi TOEIC */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20 }}>
        <Card className="ep-stack" style={{ justifyContent: 'space-between', gap: 14 }}>
          <div className="ep-stack" style={{ gap: 10 }}>
            <div className="ep-between">
              <h3 style={{ margin: 0 }}>Sức mạnh trí nhớ từ vựng (SRS)</h3>
              <span className="ep-badge ep-badge-primary">SM-2</span>
            </div>
            <p className="ep-muted" style={{ margin: 0, fontSize: 13.5 }}>
              Từ vựng bạn học được phân loại tự động theo mức độ ghi nhớ:
            </p>
            <div className="ep-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 4 }}>
              <div style={{ padding: 14, borderRadius: 12, background: 'var(--warning-soft)', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--warning)' }}>{progress.srsStages?.learning ?? 0}</div>
                <div className="ep-muted" style={{ fontSize: 12 }}>Mới làm quen</div>
              </div>
              <div style={{ padding: 14, borderRadius: 12, background: 'var(--primary-soft)', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)' }}>{progress.srsStages?.reviewing ?? 0}</div>
                <div className="ep-muted" style={{ fontSize: 12 }}>Đang củng cố</div>
              </div>
              <div style={{ padding: 14, borderRadius: 12, background: 'var(--success-soft)', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--success)' }}>{progress.srsStages?.mastered ?? 0}</div>
                <div className="ep-muted" style={{ fontSize: 12 }}>Nhớ dài hạn</div>
              </div>
            </div>
          </div>
          <div className="ep-row" style={{ gap: 8 }}>
            <Link to="/topics"><Button variant="secondary" size="sm">+ Học chủ đề mới</Button></Link>
            <Link to="/review"><Button size="sm">Ôn tập SRS</Button></Link>
          </div>
        </Card>

        <Card className="ep-stack" style={{ gap: 12 }}>
          <div className="ep-between">
            <h3 style={{ margin: 0 }}>Bài luyện & Đề thi gần đây</h3>
            <Link to="/exams" className="ep-muted" style={{ fontSize: 13, fontWeight: 600 }}>Thi TOEIC →</Link>
          </div>
          {progress.recentAttempts.length === 0 ? (
            <div className="ep-muted" style={{ lineHeight: 1.55 }}>
              Bạn chưa nộp bài kiểm tra hay đề TOEIC nào. Hãy vào mục <strong>Thi TOEIC</strong> hoặc mở bài ngữ pháp để thử sức!
            </div>
          ) : (
            <div className="ep-stack" style={{ gap: 8 }}>
              {progress.recentAttempts.slice(0, 5).map((a) => {
                const isToeic = a.source.startsWith('toeic:');
                const isLesson = a.source.startsWith('lesson:');
                const slug = isToeic ? a.source.slice(6) : isLesson ? a.source.slice(7) : a.source.slice(6);
                const to = isToeic ? '/exams' : isLesson ? `/grammar/${slug}` : `/topics/${slug}`;
                const label = isToeic ? `TOEIC: ${slug}` : isLesson ? `Ngữ pháp: ${slug}` : `Từ vựng: ${slug}`;
                return (
                  <Link
                    key={a.id}
                    to={to}
                    className="ep-between"
                    style={{ padding: '10px 12px', borderRadius: 10, background: 'var(--surface-2)', color: 'var(--text)' }}
                  >
                    <span style={{ fontWeight: 600, fontSize: 13.5 }}>{label}</span>
                    <span className="ep-badge ep-badge-primary">{a.score}/{a.total}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
