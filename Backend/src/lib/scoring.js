/** Chấm một câu trả lời theo type (bao gồm cả dạng Cambridge Word Formation & Key Word Transformation). */
export function normalize(s) {
  return String(s ?? '')
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '');
}

export function countWords(s) {
  const cleaned = normalize(s);
  return cleaned ? cleaned.split(' ').length : 0;
}

export function gradeAnswer(question, response) {
  const p = question.payload || {};
  switch (question.type) {
    case 'MULTIPLE_CHOICE':
      return Number(response) === Number(p.answer);
    case 'TRUE_FALSE':
      return response === p.answer || String(response) === String(p.answer);
    case 'FILL_BLANK':
    case 'WORD_FORMATION':
      return (p.answers || []).some((a) => normalize(a) === normalize(response));
    case 'KEYWORD_TRANSFORM': {
      const text = normalize(response);
      if (!text) return false;
      const kw = normalize(p.keyWord);
      if (kw && !new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text)) {
        return false;
      }
      const words = countWords(text);
      if (p.minWords && words < p.minWords) return false;
      if (p.maxWords && words > p.maxWords) return false;
      return (p.answers || []).some((a) => normalize(a) === text);
    }
    case 'REORDER': {
      const given = Array.isArray(response) ? response.join(' ') : response;
      return normalize(given) === normalize(p.answer);
    }
    default:
      return false;
  }
}

/** Chẩn đoán lỗi theo quy tắc Cambridge (thiếu từ khóa / sai số từ) để phản hồi cho người học. */
export function diagnoseCambridgeError(question, response) {
  if (question.type !== 'KEYWORD_TRANSFORM') return null;
  const p = question.payload || {};
  const text = normalize(response);
  if (!text) return 'Bạn chưa điền cụm từ vào chỗ trống.';
  const kw = normalize(p.keyWord);
  if (kw && !new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text)) {
    return `Quy tắc Cambridge: Bạn phải giữ nguyên từ khóa "${p.keyWord}" (không chia thì hay đổi dạng từ).`;
  }
  const words = countWords(text);
  if ((p.minWords && words < p.minWords) || (p.maxWords && words > p.maxWords)) {
    return `Giới hạn độ dài Cambridge: Cụm điền cần từ ${p.minWords} đến ${p.maxWords} từ (bạn đang dùng ${words} từ).`;
  }
  return null;
}

/** Ẩn đáp án trước khi gửi câu hỏi cho người học. */
export function toPublicQuestion(q) {
  const { answer, answers, ...rest } = q.payload || {};
  const payload = { ...rest };
  if (q.type === 'REORDER' && Array.isArray(rest.tokens)) payload.tokens = shuffle(rest.tokens);
  return { id: q.id, skill: q.skill, type: q.type, payload };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
