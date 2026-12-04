import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Alert, Button, Card, Spinner, api, formatVnd, useAuth } from '@ep/ui';

/** Trang giả lập thanh toán khi PAYMENT_PROVIDER=mock (chỉ dùng lúc dev). */
export function MockPaymentPage() {
  const [sp] = useSearchParams();
  const orderCode = sp.get('order') || '';
  const nav = useNavigate();
  const { reloadUser } = useAuth();
  const [order, setOrder] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(`/api/payments/orders/${orderCode}`).then(setOrder).catch((e) => setErr(e.message));
  }, [orderCode]);

  async function confirm(success) {
    setBusy(true); setErr('');
    try {
      await api.post('/api/payments/mock/confirm', { orderCode, success });
      await reloadUser();
      nav(`/payment/result?order=${orderCode}`);
    } catch (e) { setErr(e.message); setBusy(false); }
  }

  if (err) return <div className="ep-container"><Alert>{err}</Alert></div>;
  if (!order) return <Spinner />;

  return (
    <div className="ep-container" style={{ maxWidth: 480, marginTop: 32 }}>
      <Card className="ep-stack">
        <span className="ep-badge ep-badge-premium" style={{ alignSelf: 'flex-start' }}>Cổng thanh toán thử nghiệm</span>
        <h2 style={{ margin: 0 }}>Đơn hàng {order.code}</h2>
        <div>Gói: <strong>{order.plan.name}</strong></div>
        <div>Số tiền: <strong>{formatVnd(order.amountVnd)}</strong></div>
        <div className="ep-row">
          <Button disabled={busy} onClick={() => confirm(true)}>Thanh toán thành công</Button>
          <Button variant="secondary" disabled={busy} onClick={() => confirm(false)}>Hủy / Thất bại</Button>
        </div>
      </Card>
    </div>
  );
}

export function VietQrPaymentPage() {
  const [sp] = useSearchParams();
  const orderCode = sp.get('order') || '';
  const nav = useNavigate();
  const { reloadUser } = useAuth();
  const [info, setInfo] = useState(null);
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    if (!orderCode) { setErr('Thiếu mã đơn hàng'); return; }
    let active = true;
    const poll = () => {
      api.get(`/api/payments/vietqr/${orderCode}`)
        .then(async (data) => {
          if (!active) return;
          setInfo(data);
          if (data.order?.status === 'PAID') {
            await reloadUser().catch(() => {});
            nav(`/payment/result?order=${orderCode}`, { replace: true });
          }
        })
        .catch((e) => { if (active) setErr(e.message); });
    };
    poll();
    const timer = setInterval(poll, 4000);
    return () => { active = false; clearInterval(timer); };
  }, [orderCode, nav, reloadUser]);

  function copy(label, text) {
    navigator.clipboard?.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  }

  if (err) return <div className="ep-container"><Alert>{err}</Alert></div>;
  if (!info) return <Spinner />;

  return (
    <div className="ep-container" style={{ maxWidth: 560, marginTop: 28 }}>
      <Card className="ep-stack" style={{ gap: 16 }}>
        <div className="ep-between">
          <span className="ep-badge ep-badge-primary">🏦 Chuyển khoản ngân hàng (VietQR)</span>
          <span className="ep-muted" style={{ fontSize: 12.5 }}>Tự động kiểm tra mỗi 4 giây…</span>
        </div>
        <h2 style={{ margin: 0 }}>Thanh toán đơn {info.order.code}</h2>
        <div>Gói đăng ký: <strong>{info.order.plan.name}</strong> · Số tiền: <strong style={{ color: 'var(--primary)', fontSize: 18 }}>{formatVnd(info.order.amountVnd)}</strong></div>

        {info.qrUrl ? (
          <div style={{ textAlign: 'center', padding: 14, background: '#fff', borderRadius: 14, border: '1px solid var(--border)' }}>
            <img src={info.qrUrl} alt="VietQR" style={{ maxWidth: 280, width: '100%', borderRadius: 8 }} />
            <div className="ep-muted" style={{ fontSize: 12.5, marginTop: 6 }}>Mở app Ngân hàng bất kỳ và quét mã QR</div>
          </div>
        ) : (
          <Alert>Chưa cấu hình số tài khoản `VIETQR_ACCOUNT_NO` trong `Backend/.env`.</Alert>
        )}

        <div className="ep-stack" style={{ gap: 8, padding: 14, borderRadius: 12, background: 'var(--surface-2)', fontSize: 14 }}>
          <div className="ep-between"><span>Ngân hàng:</span><strong>{info.bankId}</strong></div>
          <div className="ep-between">
            <span>Số tài khoản:</span>
            <div className="ep-row" style={{ gap: 8 }}>
              <strong>{info.accountNo || '—'}</strong>
              {info.accountNo && <Button size="sm" variant="secondary" type="button" onClick={() => copy('stk', info.accountNo)}>{copied === 'stk' ? '✓ Đã chép' : 'Chép'}</Button>}
            </div>
          </div>
          {info.accountName && <div className="ep-between"><span>Chủ tài khoản:</span><strong>{info.accountName}</strong></div>}
          <div className="ep-between">
            <span>Nội dung chuyển khoản:</span>
            <div className="ep-row" style={{ gap: 8 }}>
              <strong style={{ color: 'var(--primary)' }}>{info.order.code}</strong>
              <Button size="sm" variant="secondary" type="button" onClick={() => copy('nd', info.order.code)}>{copied === 'nd' ? '✓ Đã chép' : 'Chép'}</Button>
            </div>
          </div>
        </div>

        <div className="ep-between">
          <Link to="/pricing"><Button variant="secondary" size="sm">← Quay lại chọn gói</Button></Link>
          <Link to={`/payment/result?order=${info.order.code}`}><Button size="sm">Kiểm tra ngay</Button></Link>
        </div>
      </Card>
    </div>
  );
}

export function PaymentResultPage() {
  const [sp] = useSearchParams();
  const { reloadUser } = useAuth();
  const [order, setOrder] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const code = sp.get('order') || sp.get('vnp_TxnRef');
    if (!code) { setErr('Thiếu mã đơn hàng'); return; }
    const check = sp.get('vnp_TxnRef')
      ? api.get(`/api/payments/vnpay/return${window.location.search}`).then((r) => r.order)
      : api.get(`/api/payments/orders/${code}`);
    check.then((o) => { setOrder(o); reloadUser().catch(() => {}); }).catch((e) => setErr(e.message));
  }, [sp, reloadUser]);

  if (err) return <div className="ep-container"><Alert>{err}</Alert></div>;
  if (!order) return <Spinner />;

  const paid = order.status === 'PAID';
  return (
    <div className="ep-container" style={{ maxWidth: 500, marginTop: 32 }}>
      <Card className="ep-stack">
        <h2 style={{ margin: 0 }}>{paid ? 'Thanh toán thành công' : order.status === 'PENDING' ? 'Đang chờ xác nhận' : 'Thanh toán không thành công'}</h2>
        <div>Mã đơn: <strong>{order.code}</strong></div>
        <div>Gói: <strong>{order.plan.name}</strong> ({formatVnd(order.amountVnd)})</div>
        <div className="ep-row">
          <Link to="/"><Button>Về trang chủ</Button></Link>
          <Link to="/topics"><Button variant="secondary">Bắt đầu học</Button></Link>
        </div>
      </Card>
    </div>
  );
}
