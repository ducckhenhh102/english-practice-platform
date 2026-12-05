import { mediaUrl } from './api.js';

/** Khung tham chiếu CEFR được hỗ trợ trên toàn nền tảng (giới hạn từ A1 đến B2). */
export const CEFR_LEVELS = [
  { code: 'A1', name: 'Sơ cấp', exam: 'Cambridge A1', en: 'Elementary', color: 'var(--lv-a1)', desc: 'Giao tiếp câu đơn giản hằng ngày, nắm vững thì hiện tại & từ vựng nền tảng.' },
  { code: 'A2', name: 'Căn bản', exam: 'A2 Key (KET)', en: 'Pre-Intermediate', color: 'var(--lv-a2)', desc: 'Xử lý tình huống du lịch, mua sắm, sức khỏe và kể chuyện quá khứ/tương lai.' },
  { code: 'B1', name: 'Trung cấp', exam: 'B1 Preliminary (PET)', en: 'Intermediate', color: 'var(--lv-b1)', desc: 'Tự tin trong học tập & công việc, dùng thành thạo hoàn thành, bị động, điều kiện.' },
  { code: 'B2', name: 'Trung cao cấp', exam: 'B2 First (FCE)', en: 'Upper-Intermediate', color: 'var(--lv-b2)', desc: 'Thảo luận chuyên sâu, Use of English, Key Word Transformation & viết câu phức chuẩn B2.' },
];

export const LEVEL_MAP = Object.fromEntries(CEFR_LEVELS.map((l) => [l.code, l]));

export function Button({ variant = 'primary', size, className = '', ...props }) {
  const v = variant === 'primary' ? '' : `ep-btn-${variant}`;
  const s = size === 'sm' ? 'ep-btn-sm' : size === 'lg' ? 'ep-btn-lg' : '';
  return <button className={`ep-btn ${v} ${s} ${className}`.trim()} {...props} />;
}

export function Card({ hover = false, className = '', children, ...props }) {
  return <div className={`ep-card ${hover ? 'ep-card-hover' : ''} ${className}`.trim()} {...props}>{children}</div>;
}

export function Field({ label, error, children }) {
  return (
    <div>
      {label && <label className="ep-label">{label}</label>}
      {children}
      {error && <div className="ep-muted" style={{ color: 'var(--danger)', fontSize: 12, marginTop: 4 }}>{error}</div>}
    </div>
  );
}

export function LevelBadge({ level, showName = false }) {
  const info = LEVEL_MAP[level];
  return (
    <span className={`ep-badge ep-lv-${level}`}>
      {level}{showName && info ? ` · ${info.name}` : ''}
    </span>
  );
}

export function TierBadge({ tier }) {
  return tier === 'PREMIUM'
    ? <span className="ep-badge ep-badge-premium">★ Pro</span>
    : <span className="ep-badge ep-badge-free">Miễn phí</span>;
}

export function ProgressBar({ value = 0, max = 100, color = 'var(--primary)', height = 8 }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div className="ep-progress" style={{ height }}>
      <div className="ep-progress-bar" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export function Alert({ type = 'error', children }) {
  if (!children) return null;
  return <div className={type === 'ok' ? 'ep-ok' : 'ep-error'}>{children}</div>;
}

export function Spinner({ text = 'Đang tải học liệu...' }) {
  return <div className="ep-muted" style={{ padding: 36, textAlign: 'center', fontWeight: 500 }}>{text}</div>;
}

export function formatVnd(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount || 0);
}

let activeAudio = null;
let speechTimer = null;

export function stopSpeech() {
  if (speechTimer) {
    clearTimeout(speechTimer);
    speechTimer = null;
  }
  if (activeAudio) {
    try { activeAudio.pause(); activeAudio.currentTime = 0; } catch {}
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakTts(text, { rate = 0.95, onEnd, onError } = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
    onError?.();
    return;
  }
  const synth = window.speechSynthesis;
  const run = () => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    const voices = synth.getVoices ? synth.getVoices() : [];
    const enVoice = voices.find((v) => v.lang === 'en-US') || voices.find((v) => v.lang?.startsWith('en'));
    if (enVoice) u.voice = enVoice;
    u.onend = () => { window.__epUtterance = null; onEnd?.(); };
    u.onerror = () => { window.__epUtterance = null; onError?.(); };
    // Giữ tham chiếu tránh Chrome Android tự thu hồi rác giữa chừng
    window.__epUtterance = u;
    if (synth.paused) synth.resume();
    synth.speak(u);
  };

  if (synth.speaking || synth.pending) {
    synth.cancel();
    if (speechTimer) clearTimeout(speechTimer);
    speechTimer = setTimeout(() => { speechTimer = null; run(); }, 60);
  } else {
    run();
  }
}

export function speakEnglish(text, audioUrl) {
  stopSpeech();
  if (audioUrl) {
    const audio = new Audio(mediaUrl(audioUrl));
    audio.preload = 'auto';
    activeAudio = audio;
    audio.play().catch(() => speakTts(text));
    return;
  }
  speakTts(text);
}

/** Phát âm từ hoặc câu ví dụ: ưu tiên file audio thật (`audioUrl`), dự phòng Web Speech API. */
export function AudioButton({ audioUrl, text, label = 'Nghe', size = 'sm' }) {
  if (!audioUrl && !text) return null;
  return (
    <Button
      type="button"
      size={size}
      variant="secondary"
      onClick={(e) => {
        e.stopPropagation();
        speakEnglish(text, audioUrl);
      }}
      title="Nghe phát âm chuẩn"
    >
      🔊 {label}
    </Button>
  );
}
