import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Card, Field, Spinner, TierBadge, api } from '@ep/ui';

export function AdminLessonsPage() {
  const [lessons, setLessons] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ slug: '', title: '', level: 'A1', accessTier: 'FREE', summary: '', contentMd: '## Cách dùng\n...' });
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');

  const load = useCallback(() => {
    api.get('/api/admin/content/lessons').then(setLessons).catch((e) => setErr(e.message));
  }, []);
  useEffect(load, [load]);

  async function createLesson(e) {
    e.preventDefault(); setErr(''); setMsg('');
    try { await api.post('/api/admin/content/lessons', form); setForm({ slug: '', title: '', level: 'A1', accessTier: 'FREE', summary: '', contentMd: '## Cách dùng\n...' }); load(); setMsg('Đã tạo bài học.'); }
    catch (ex) { setErr(ex.message); }
  }

  async function saveLesson(e) {
    e.preventDefault(); setErr(''); setMsg('');
    try {
      await api.patch(`/api/admin/content/lessons/${selected.id}`, { title: selected.title, level: selected.level, accessTier: selected.accessTier, contentMd: selected.contentMd });
      setMsg('Đã lưu bài học.'); load();
    } catch (ex) { setErr(ex.message); }
  }

  return (
    <div className="ep-stack" style={{ gap: 20 }}>
      <h2 style={{ margin: 0 }}>Quản lý bài ngữ pháp</h2>
      <Alert>{err}</Alert>
      <Alert type="ok">{msg}</Alert>

      <Card>
        <h3 style={{ marginTop: 0 }}>Tạo bài ngữ pháp mới</h3>
        <form className="ep-stack" onSubmit={createLesson}>
          <div className="ep-row">
            <input className="ep-input" style={{ width: 180 }} placeholder="slug (vd: past-simple)" required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            <input className="ep-input" style={{ width: 260 }} placeholder="Tiêu đề" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <select className="ep-select" style={{ width: 90 }} value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
              {['A1', 'A2', 'B1', 'B2'].map((l) => <option key={l}>{l}</option>)}
            </select>
            <select className="ep-select" style={{ width: 120 }} value={form.accessTier} onChange={(e) => setForm({ ...form, accessTier: e.target.value })}>
              <option value="FREE">FREE</option>
              <option value="PREMIUM">PREMIUM</option>
            </select>
          </div>
          <Field label="Nội dung Markdown"><textarea className="ep-textarea" rows={4} value={form.contentMd} onChange={(e) => setForm({ ...form, contentMd: e.target.value })} /></Field>
          <div><Button>Tạo bài</Button></div>
        </form>
      </Card>

      {!lessons ? <Spinner /> : (
        <Card style={{ padding: 0 }}>
          <table className="ep-table">
            <thead><tr><th>Tiêu đề</th><th>Level</th><th>Gói</th><th>Câu hỏi</th><th></th></tr></thead>
            <tbody>
              {lessons.map((l) => (
                <tr key={l.id}>
                  <td><strong>{l.title}</strong></td>
                  <td>{l.level}</td>
                  <td><TierBadge tier={l.accessTier} /></td>
                  <td>{l._count.questions}</td>
                  <td><Button size="sm" variant="secondary" onClick={() => api.get(`/api/admin/content/lessons/${l.id}`).then(setSelected)}>Sửa</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {selected && (
        <Card className="ep-stack">
          <div className="ep-between"><h3 style={{ margin: 0 }}>Chỉnh sửa: {selected.title}</h3><Button size="sm" variant="secondary" onClick={() => setSelected(null)}>Đóng</Button></div>
          <form className="ep-stack" onSubmit={saveLesson}>
            <Field label="Tiêu đề"><input className="ep-input" value={selected.title} onChange={(e) => setSelected({ ...selected, title: e.target.value })} /></Field>
            <Field label="Nội dung Markdown"><textarea className="ep-textarea" rows={8} value={selected.contentMd} onChange={(e) => setSelected({ ...selected, contentMd: e.target.value })} /></Field>
            <div><Button>Lưu thay đổi</Button></div>
          </form>
        </Card>
      )}
    </div>
  );
}
