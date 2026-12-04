import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Spinner, api, formatVnd, isStaff, useAuth } from '@ep/ui';

export function PricingPage() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [plans, setPlans] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState('');

  useEffect(() => { api.get('/api/plans').then(setPlans).catch((e) => setErr(e.message)); }, []);

  async function buy(planCode) {
    if (!user) { nav('/login'); return; }
    setErr(''); setBusy(planCode);
    try {
      const r = await api.post('/api/payments/checkout', { planCode });
      try {
        const u = new URL(r.paymentUrl, window.location.origin);
        if (u.origin === window.location.origin || u.pathname.startsWith('/payment/')) {
          nav(u.pathname + u.search);
          return;
        }
      } catch {
        // fallback below
      }
      window.location.href = r.paymentUrl;
    } catch (e) { setErr(e.message); setBusy(''); }
  }

  if (!plans) return <Spinner />;

  return (
    <div className="ep-container ep-stack" style={{ gap: 26 }}>
      <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
        <span className="ep-badge ep-badge-premium" style={{ marginBottom: 8 }}>★ Nâng cấp tài khoản Pro</span>
        <h1 style={{ margin: '4px 0 10px', fontSize: 32 }}>Mở khóa trọn vẹn lộ trình A1 → B2</h1>
        <p className="ep-muted" style={{ margin: 0, fontSize: 15.5 }}>
          Học không giới hạn toàn bộ chủ đề từ vựng, chuyên đề ngữ pháp B1–B2 và ôn tập thông minh SRS mỗi ngày.
        </p>
      </div>

      <Alert>{err}</Alert>
      {isStaff(user) && <Alert type="ok">Tài khoản quản trị đã có toàn quyền truy cập mọi nội dung, không cần mua gói.</Alert>}

      <div className="ep-grid">
        {plans.map((p, i) => {
          const popular = i === 2 || p.code === 'PREMIUM_12M';
          return (
            <Card
              key={p.id}
              hover
              className="ep-stack"
              style={{
                justifyContent: 'space-between',
                border: popular ? '2px solid var(--primary)' : undefined,
              }}
            >
              <div className="ep-stack" style={{ gap: 10 }}>
                <div className="ep-between">
                  <h3 style={{ margin: 0, fontSize: 20 }}>{p.name}</h3>
                  {popular && <span className="ep-badge ep-badge-primary">Phổ biến nhất</span>}
                </div>
                <div>
                  <span style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary)' }}>{formatVnd(p.priceVnd)}</span>
                  <span className="ep-muted"> / {p.durationDays} ngày</span>
                </div>
                <ul style={{ paddingLeft: 18, margin: '6px 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {(p.features || []).map((f, idx) => <li key={idx} style={{ fontSize: 14 }}>{f}</li>)}
                </ul>
              </div>
              <Button size="lg" disabled={Boolean(busy) || isStaff(user)} onClick={() => buy(p.code)}>
                {busy === p.code ? 'Đang khởi tạo đơn...' : `Chọn ${p.name}`}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
