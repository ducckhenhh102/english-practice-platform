import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Card, Spinner, api, qs } from '@ep/ui';

export function AdminUsersPage() {
  const [data, setData] = useState(null);
  const [plans, setPlans] = useState([]);
  const [q, setQ] = useState('');
  const [editingPlanUserId, setEditingPlanUserId] = useState(null);
  const [expiryInput, setExpiryInput] = useState('');
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');

  const load = useCallback(() => {
    api.get(`/api/admin/users${qs({ q })}`).then(setData).catch((e) => setErr(e.message));
  }, [q]);

  useEffect(() => {
    load();
    api.get('/api/admin/plans').then(setPlans).catch(() => {});
  }, [load]);

  async function updateUser(id, body) {
    setErr(''); setMsg('');
    try { await api.patch(`/api/admin/users/${id}`, body); load(); setMsg('Đã cập nhật.'); }
    catch (e) { setErr(e.message); }
  }

  async function grant(id, planCode) {
    if (!planCode) return;
    setErr(''); setMsg('');
    try { await api.post(`/api/admin/users/${id}/grant`, { planCode, note: 'Cấp từ trang quản trị' }); load(); setMsg('Đã cấp gói.'); }
    catch (e) { setErr(e.message); }
  }

  async function revoke(u) {
    if (!window.confirm(`Xóa gói Pro hiện tại của "${u.email}" và đưa về tài khoản Miễn phí?`)) return;
    setErr(''); setMsg('');
    try { await api.post(`/api/admin/users/${u.id}/revoke`); load(); setMsg(`Đã xóa gói của ${u.email}.`); }
    catch (e) { setErr(e.message); }
  }

  async function savePlanExpiry(userId) {
    if (!expiryInput) return;
    setErr(''); setMsg('');
    try {
      await api.patch(`/api/admin/users/${userId}/plan`, { expiresAt: expiryInput });
      setEditingPlanUserId(null);
      load();
      setMsg('Đã cập nhật thời gian hiệu lực gói.');
    } catch (e) {
      setErr(e.message);
    }
  }

  async function removeUser(u) {
    if (!window.confirm(`Xóa vĩnh viễn tài khoản "${u.email}" và toàn bộ dữ liệu liên quan?`)) return;
    setErr(''); setMsg('');
    try { await api.del(`/api/admin/users/${u.id}`); load(); setMsg(`Đã xóa tài khoản ${u.email}.`); }
    catch (e) { setErr(e.message); }
  }

  return (
    <div className="ep-stack" style={{ gap: 16 }}>
      <div className="ep-between">
        <h2 style={{ margin: 0 }}>Quản lý người dùng</h2>
        <input className="ep-input" style={{ width: '100%', maxWidth: 300 }} placeholder="Tìm theo email hoặc tên..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <Alert>{err}</Alert>
      <Alert type="ok">{msg}</Alert>
      {!data ? <Spinner /> : (
        <>
          {/* Desktop table */}
          <Card className="ep-desktop-only ep-table-wrap" style={{ padding: 0 }}>
            <table className="ep-table">
              <thead>
                <tr><th>Email</th><th>Tên</th><th>Vai trò</th><th>Trạng thái</th><th>Gói hiện tại</th><th>Thao tác</th></tr>
              </thead>
              <tbody>
                {data.items.map((u) => (
                  <tr key={u.id}>
                    <td>{u.email}</td>
                    <td>{u.displayName}</td>
                    <td>
                      <select className="ep-select" style={{ minWidth: 94 }} value={u.role} onChange={(e) => updateUser(u.id, { role: e.target.value })}>
                        <option value="USER">USER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                    <td>
                      <Button size="sm" variant={u.status === 'ACTIVE' ? 'secondary' : 'danger'} onClick={() => updateUser(u.id, { status: u.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE' })}>
                        {u.status === 'ACTIVE' ? 'Hoạt động' : 'Đã khóa'}
                      </Button>
                    </td>
                    <td>
                      {u.activePlan ? (
                        editingPlanUserId === u.id ? (
                          <div className="ep-row" style={{ gap: 6, flexWrap: 'wrap' }}>
                            <input
                              type="date"
                              className="ep-input"
                              style={{ width: 145, padding: '4px 8px' }}
                              value={expiryInput}
                              onChange={(e) => setExpiryInput(e.target.value)}
                            />
                            <Button size="sm" onClick={() => savePlanExpiry(u.id)}>Lưu</Button>
                            <Button size="sm" variant="secondary" onClick={() => setEditingPlanUserId(null)}>Hủy</Button>
                          </div>
                        ) : (
                          <div className="ep-stack" style={{ gap: 4 }}>
                            <div>
                              <strong>{u.activePlan.name}</strong>{' '}
                              <span className="ep-muted" style={{ fontSize: 12.5 }}>
                                (đến {new Date(u.activePlan.expiresAt).toLocaleDateString('vi-VN')})
                              </span>
                            </div>
                            <div>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => {
                                  setEditingPlanUserId(u.id);
                                  setExpiryInput(new Date(u.activePlan.expiresAt).toISOString().slice(0, 10));
                                }}
                              >
                                📅 Sửa hạn
                              </Button>
                            </div>
                          </div>
                        )
                      ) : 'Miễn phí'}
                    </td>
                    <td className="ep-row" style={{ flexWrap: 'wrap', gap: 6 }}>
                      <select className="ep-select" style={{ width: 150 }} defaultValue="" onChange={(e) => { grant(u.id, e.target.value); e.target.value = ''; }}>
                        <option value="">+ Cấp gói...</option>
                        {plans.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
                      </select>
                      {u.activePlan && <Button size="sm" variant="secondary" onClick={() => revoke(u)}>Xóa gói</Button>}
                      {u.role !== 'ADMIN' && <Button size="sm" variant="danger" onClick={() => removeUser(u)}>Xóa TK</Button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Mobile cards */}
          <div className="ep-mobile-only ep-stack" style={{ gap: 12 }}>
            {data.items.map((u) => (
              <Card key={u.id} className="ep-stack" style={{ gap: 10 }}>
                <div className="ep-between">
                  <div>
                    <div style={{ fontWeight: 700, wordBreak: 'break-word' }}>{u.email}</div>
                    <div className="ep-muted" style={{ fontSize: 13 }}>{u.displayName}</div>
                  </div>
                  <Button size="sm" variant={u.status === 'ACTIVE' ? 'secondary' : 'danger'} onClick={() => updateUser(u.id, { status: u.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE' })}>
                    {u.status === 'ACTIVE' ? 'Hoạt động' : 'Đã khóa'}
                  </Button>
                </div>

                <div className="ep-between" style={{ gap: 8 }}>
                  <span className="ep-muted" style={{ fontSize: 13 }}>Vai trò:</span>
                  <select className="ep-select" style={{ width: 130 }} value={u.role} onChange={(e) => updateUser(u.id, { role: e.target.value })}>
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </div>

                <div style={{ background: 'var(--surface-2)', padding: 10, borderRadius: 10 }} className="ep-stack">
                  <div className="ep-between">
                    <span className="ep-muted" style={{ fontSize: 13 }}>Gói hiện tại:</span>
                    {u.activePlan ? (
                      <strong style={{ fontSize: 13.5 }}>
                        {u.activePlan.name} (đến {new Date(u.activePlan.expiresAt).toLocaleDateString('vi-VN')})
                      </strong>
                    ) : (
                      <span style={{ fontSize: 13.5 }}>Miễn phí</span>
                    )}
                  </div>

                  {u.activePlan && editingPlanUserId === u.id && (
                    <div className="ep-row" style={{ gap: 6 }}>
                      <input
                        type="date"
                        className="ep-input"
                        style={{ flex: 1, minWidth: 135 }}
                        value={expiryInput}
                        onChange={(e) => setExpiryInput(e.target.value)}
                      />
                      <Button size="sm" onClick={() => savePlanExpiry(u.id)}>Lưu</Button>
                      <Button size="sm" variant="secondary" onClick={() => setEditingPlanUserId(null)}>Hủy</Button>
                    </div>
                  )}

                  {u.activePlan && editingPlanUserId !== u.id && (
                    <div className="ep-row" style={{ gap: 8 }}>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setEditingPlanUserId(u.id);
                          setExpiryInput(new Date(u.activePlan.expiresAt).toISOString().slice(0, 10));
                        }}
                      >
                        📅 Sửa hạn
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => revoke(u)}>Xóa gói</Button>
                    </div>
                  )}
                </div>

                <div className="ep-row" style={{ gap: 8 }}>
                  <select className="ep-select" style={{ flex: 1, minWidth: 150 }} defaultValue="" onChange={(e) => { grant(u.id, e.target.value); e.target.value = ''; }}>
                    <option value="">+ Cấp gói...</option>
                    {plans.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
                  </select>
                  {u.role !== 'ADMIN' && <Button size="sm" variant="danger" onClick={() => removeUser(u)}>Xóa TK</Button>}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
