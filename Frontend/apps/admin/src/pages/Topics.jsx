import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Card, Field, Spinner, TierBadge, api } from '@ep/ui';

export function AdminTopicsPage() {
  const [topics, setTopics] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ slug: '', name: '', level: 'A1', accessTier: 'FREE', description: '' });
  const [bulk, setBulk] = useState('');
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');

  const load = useCallback(() => {
    api.get('/api/admin/content/topics').then(setTopics).catch((e) => setErr(e.message));
  }, []);
  useEffect(load, [load]);

  async function createTopic(e) {
    e.preventDefault(); setErr(''); setMsg('');
    try { await api.post('/api/admin/content/topics', form); setForm({ slug: '', name: '', level: 'A1', accessTier: 'FREE', description: '' }); load(); setMsg('Đã tạo chủ đề.'); }
    catch (ex) { setErr(ex.message); }
  }

  async function openTopic(id) {
    setSelected(await api.get(`/api/admin/content/topics/${id}`));
  }

  async function importWords(e) {
    e.preventDefault(); setErr(''); setMsg('');
    try {
      const words = bulk.split('\n').map((l) => l.trim()).filter(Boolean).map((line) => {
        const [term, ipa, partOfSpeech, meaningVi, example, exampleVi] = line.split('|').map((s) => s.trim());
        return { term, ipa: ipa || undefined, partOfSpeech: partOfSpeech || undefined, meaningVi, example: example || undefined, exampleVi: exampleVi || undefined };
      });
      const r = await api.post(`/api/admin/content/topics/${selected.id}/words/import`, { words });
      setBulk(''); setMsg(`Đã nhập ${r.imported} từ.`); openTopic(selected.id); load();
    } catch (ex) { setErr(ex.message); }
  }

  return (
    <div className="ep-stack" style={{ gap: 20 }}>
      <h2 style={{ margin: 0 }}>Quản lý chủ đề & từ vựng</h2>
      <Alert>{err}</Alert>
      <Alert type="ok">{msg}</Alert>

      <Card>
        <h3 style={{ marginTop: 0 }}>Tạo chủ đề mới</h3>
        <form className="ep-row" onSubmit={createTopic}>
          <input className="ep-input" style={{ width: 160 }} placeholder="slug (vd: travel)" required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          <input className="ep-input" style={{ width: 220 }} placeholder="Tên chủ đề" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select className="ep-select" style={{ width: 90 }} value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
            {['A1', 'A2', 'B1', 'B2'].map((l) => <option key={l}>{l}</option>)}
          </select>
          <select className="ep-select" style={{ width: 120 }} value={form.accessTier} onChange={(e) => setForm({ ...form, accessTier: e.target.value })}>
            <option value="FREE">FREE</option>
            <option value="PREMIUM">PREMIUM</option>
          </select>
          <Button>Tạo</Button>
        </form>
      </Card>

      {!topics ? <Spinner /> : (
        <Card style={{ padding: 0 }}>
          <table className="ep-table">
            <thead><tr><th>Tên</th><th>Level</th><th>Gói</th><th>Số từ</th><th></th></tr></thead>
            <tbody>
              {topics.map((t) => (
                <tr key={t.id}>
                  <td><strong>{t.name}</strong> <span className="ep-muted">({t.slug})</span></td>
                  <td>{t.level}</td>
                  <td><TierBadge tier={t.accessTier} /></td>
                  <td>{t.wordCount}</td>
                  <td className="ep-row">
                    <Button size="sm" variant="secondary" onClick={() => openTopic(t.id)}>Từ vựng</Button>
                    <Button size="sm" variant="secondary" onClick={() => api.patch(`/api/admin/content/topics/${t.id}`, { accessTier: t.accessTier === 'FREE' ? 'PREMIUM' : 'FREE' }).then(load)}>
                      Đổi tier
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {selected && (
        <Card className="ep-stack">
          <div className="ep-between">
            <h3 style={{ margin: 0 }}>Từ vựng trong "{selected.name}" ({selected.words.length})</h3>
            <Button size="sm" variant="secondary" onClick={() => setSelected(null)}>Đóng</Button>
          </div>
          <form className="ep-stack" onSubmit={importWords}>
            <Field label="Nhập nhanh nhiều từ (mỗi dòng: term | ipa | partOfSpeech | meaningVi | example | exampleVi)">
              <textarea className="ep-textarea" rows={4} placeholder="luggage | /ˈlʌɡɪdʒ/ | n | hành lý | Keep your luggage safe. | Giữ hành lý cẩn thận." value={bulk} onChange={(e) => setBulk(e.target.value)} />
            </Field>
            <div><Button size="sm">Nhập từ vào chủ đề</Button></div>
          </form>
          <table className="ep-table">
            <thead><tr><th>Từ</th><th>IPA</th><th>Loại</th><th>Nghĩa</th><th></th></tr></thead>
            <tbody>
              {selected.words.map((w) => (
                <tr key={w.id}>
                  <td><strong>{w.term}</strong></td><td>{w.ipa}</td><td>{w.partOfSpeech}</td><td>{w.meaningVi}</td>
                  <td><Button size="sm" variant="danger" onClick={() => api.del(`/api/admin/content/topics/${selected.id}/words/${w.id}`).then(() => openTopic(selected.id))}>Gỡ</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
