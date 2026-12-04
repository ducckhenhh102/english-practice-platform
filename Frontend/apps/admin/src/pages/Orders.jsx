import { useEffect, useState } from 'react';
import { Alert, Button, Card, Spinner, api, formatVnd } from '@ep/ui';

export function AdminOrdersPage() {
  const [orders, setOrders] = useState(null);
  const [audit, setAudit] = useState(null);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [busyCode, setBusyCode] = useState('');

  function load() {
    api.get('/api/admin/orders').then((d) => setOrders(d.items)).catch(() => setOrders([]));
    api.get('/api/admin/audit').then((d) => setAudit(d.items)).catch(() => setAudit([]));
  }

  useEffect(() => { load(); }, []);

  async function confirmOrder(code) {
    setErr('');
    setMsg('');
    setBusyCode(code);
    try {
      await api.post(`/api/admin/orders/${code}/confirm`);
      setMsg(`Đã duyệt đơn ${code} và kích hoạt gói Pro cho người mua.`);
      load();
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusyCode('');
    }
  }

  if (!orders || !audit) return <Spinner />;

  return (
    <div className="ep-stack" style={{ gap: 20 }}>
      <h2 style={{ margin: 0 }}>Đơn hàng</h2>
      <Alert>{err}</Alert>
      <Alert type="ok">{msg}</Alert>
      <Card className="ep-table-wrap" style={{ padding: 0 }}>
        <table className="ep-table">
          <thead><tr><th>Mã đơn</th><th>Người mua</th><th>Gói</th><th>Số tiền</th><th>Cổng</th><th>Trạng thái</th><th>Ngày</th><th>Thao tác</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.code}</td><td>{o.user?.email || (o.buyerEmail ? `${o.buyerEmail} (đã xóa)` : 'Tài khoản đã xóa')}</td><td>{o.plan.name}</td>
                <td>{formatVnd(o.amountVnd)}</td><td>{o.provider}</td><td>{o.status}</td>
                <td>{new Date(o.createdAt).toLocaleString('vi-VN')}</td>
                <td>
                  {o.status === 'PENDING' && o.user && (
                    <Button size="sm" disabled={busyCode === o.code} onClick={() => confirmOrder(o.code)}>
                      {busyCode === o.code ? 'Đang duyệt...' : '✓ Duyệt đã nhận tiền'}
                    </Button>
                  )}
                  {o.status === 'PENDING' && !o.user && (
                    <span className="ep-muted" style={{ fontSize: 12 }}>Tài khoản đã xóa</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <h2 style={{ margin: 0 }}>Nhật ký quản trị</h2>
      <Card className="ep-table-wrap" style={{ padding: 0 }}>
        <table className="ep-table">
          <thead><tr><th>Thời gian</th><th>Người thực hiện</th><th>Hành động</th><th>Đối tượng</th></tr></thead>
          <tbody>
            {audit.map((a) => (
              <tr key={a.id}>
                <td>{new Date(a.createdAt).toLocaleString('vi-VN')}</td>
                <td>{a.actor?.email || 'system'}</td>
                <td><code>{a.action}</code></td>
                <td>{a.target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
