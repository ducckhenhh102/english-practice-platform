import { useEffect, useState } from 'react';
import { Alert, Card, Spinner, api, formatVnd } from '@ep/ui';

export function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    api.get('/api/admin/stats').then(setStats).catch((e) => setErr(e.message));
  }, []);

  if (err) return <Alert>{err}</Alert>;
  if (!stats) return <Spinner />;

  return (
    <div className="ep-stack" style={{ gap: 20 }}>
      <h2 style={{ margin: 0 }}>Tổng quan hệ thống</h2>
      <div className="ep-grid">
        <Card><div className="ep-muted">Tổng người dùng</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.users}</div></Card>
        <Card><div className="ep-muted">Người dùng mới tháng này</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.newUsersThisMonth}</div></Card>
        <Card><div className="ep-muted">Đang có gói Nâng cao</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.premiumUsers}</div></Card>
        <Card><div className="ep-muted">Doanh thu tháng này</div><div style={{ fontSize: 28, fontWeight: 700 }}>{formatVnd(stats.revenueThisMonth)}</div></Card>
        <Card><div className="ep-muted">Tổng doanh thu</div><div style={{ fontSize: 28, fontWeight: 700 }}>{formatVnd(stats.revenueTotal)}</div></Card>
        <Card><div className="ep-muted">Đơn hàng đang chờ</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.ordersPending}</div></Card>
      </div>
    </div>
  );
}
