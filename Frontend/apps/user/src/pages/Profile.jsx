import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Field, api, formatVnd, hasPremium, isStaff, useAuth } from '@ep/ui';

export function ProfilePage() {
  const { user, reloadUser, logout } = useAuth();
  const nav = useNavigate();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [dailyGoal, setDailyGoal] = useState(user?.dailyGoal || 20);
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteErr, setDeleteErr] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api.get('/api/payments/orders').then(setOrders).catch(() => {});
  }, []);

  async function save(e) {
    e.preventDefault();
    setMsg(''); setErr('');
    try {
      await api.patch('/api/me', { displayName, dailyGoal: Number(dailyGoal) });
      await reloadUser();
      setMsg('Đã lưu cài đặt.');
    } catch (ex) { setErr(ex.message); }
  }

  return (
    <div className="ep-container ep-stack" style={{ maxWidth: 720, gap: 20 }}>
      <h2 style={{ margin: 0 }}>Tài khoản</h2>

      <Card className="ep-stack">
        <div className="ep-between">
          <div>
            <strong>{user.email}</strong>
            <div className="ep-muted">
              {user.emailVerifiedAt ? 'Email đã xác thực' : 'Email chưa xác thực'}
            </div>
          </div>
          {!user.emailVerifiedAt && (
            <Button size="sm" variant="secondary" onClick={() => api.post('/api/me/resend-verification').then(() => setMsg('Đã gửi lại email xác thực.'))}>
              Gửi lại email xác thực
            </Button>
          )}
        </div>
        <div>
          Gói hiện tại:{' '}
          {hasPremium(user)
            ? <strong>{user.role === 'ADMIN' ? 'Admin (Toàn quyền)' : `${user.plan?.name} — hết hạn ${new Date(user.plan.expiresAt).toLocaleDateString('vi-VN')}`}</strong>
            : <><span>Miễn phí</span> — <Link to="/pricing">Nâng cấp</Link></>}
        </div>
      </Card>

      <Card>
        <form className="ep-stack" onSubmit={save}>
          <h3 style={{ margin: 0 }}>Hồ sơ & mục tiêu</h3>
          <Alert>{err}</Alert>
          <Alert type="ok">{msg}</Alert>
          <Field label="Tên hiển thị"><input className="ep-input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required /></Field>
          <Field label="Mục tiêu thẻ ôn / ngày"><input className="ep-input" type="number" min={5} max={200} value={dailyGoal} onChange={(e) => setDailyGoal(e.target.value)} /></Field>
          <div><Button>Lưu</Button></div>
        </form>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Lịch sử đơn hàng</h3>
        {orders.length === 0 ? <div className="ep-muted">Chưa có đơn hàng nào.</div> : (
          <div className="ep-table-wrap">
            <table className="ep-table">
              <thead><tr><th>Mã đơn</th><th>Gói</th><th>Số tiền</th><th>Trạng thái</th><th>Ngày</th></tr></thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.code}>
                    <td>{o.code}</td><td>{o.plan.name}</td><td>{formatVnd(o.amountVnd)}</td>
                    <td>{o.status}</td><td>{new Date(o.createdAt).toLocaleDateString('vi-VN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {!isStaff(user) && (
        <Card style={{ borderColor: '#fecaca' }}>
          <form
            className="ep-stack"
            onSubmit={async (e) => {
              e.preventDefault();
              setDeleteErr('');
              if (!window.confirm('Bạn có chắc chắn muốn xóa vĩnh viễn tài khoản và toàn bộ dữ liệu học tập, gói Pro? Hành động này không thể hoàn tác.')) return;
              setDeleting(true);
              try {
                await api.post('/api/me/delete', { password: deletePassword });
                await logout();
                nav('/', { replace: true });
              } catch (ex) {
                setDeleteErr(ex.message);
                setDeleting(false);
              }
            }}
          >
            <h3 style={{ margin: 0, color: '#b91c1c' }}>Xóa tài khoản vĩnh viễn</h3>
            <p className="ep-muted" style={{ margin: 0 }}>
              Xóa hoàn toàn tài khoản cùng toàn bộ tiến độ học, lịch sử làm bài và gói Pro. Hành động này không thể khôi phục.
            </p>
            <Alert>{deleteErr}</Alert>
            <Field label={user.hasPassword === false ? 'Nhập XOA để xác nhận xóa tài khoản Google' : 'Nhập mật khẩu để xác nhận'}>
              <input
                className="ep-input"
                type={user.hasPassword === false ? 'text' : 'password'}
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder={user.hasPassword === false ? 'Nhập XOA' : 'Mật khẩu hiện tại'}
                required
              />
            </Field>
            <div>
              <Button variant="danger" disabled={deleting || !deletePassword}>
                {deleting ? 'Đang xóa...' : 'Xóa vĩnh viễn tài khoản'}
              </Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
}
