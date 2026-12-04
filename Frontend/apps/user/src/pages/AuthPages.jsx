import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Alert, Button, Card, Field, api, useAuth } from '@ep/ui';

function AuthBox({ title, children }) {
  return (
    <div className="ep-container" style={{ maxWidth: 420, marginTop: 40 }}>
      <Card><h2 style={{ marginTop: 0 }}>{title}</h2>{children}</Card>
    </div>
  );
}

function GoogleSignInSection({ onSuccess, onError }) {
  const boxRef = useRef(null);
  const [clientId, setClientId] = useState(() => import.meta.env.VITE_GOOGLE_CLIENT_ID || '');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (clientId) return;
    api.get('/api/auth/config')
      .then((d) => { if (d?.googleClientId) setClientId(d.googleClientId); })
      .catch(() => {});
  }, [clientId]);

  useEffect(() => {
    if (!clientId || !boxRef.current) return undefined;
    let cancelled = false;

    const renderBtn = () => {
      if (cancelled || !window.google?.accounts?.id || !boxRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (res) => {
          if (res?.credential) onSuccess(res.credential);
          else onError('Không nhận được mã xác thực từ Google.');
        },
      });
      boxRef.current.innerHTML = '';
      const btnWidth = Math.min(356, Math.max(220, boxRef.current.clientWidth || 300));
      window.google.accounts.id.renderButton(boxRef.current, {
        theme: 'outline',
        size: 'large',
        width: btnWidth,
        text: 'continue_with',
        locale: 'vi',
      });
      setLoaded(true);
    };

    if (window.google?.accounts?.id) {
      renderBtn();
      return () => { cancelled = true; };
    }

    const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existing) {
      existing.addEventListener('load', renderBtn);
      return () => { cancelled = true; existing.removeEventListener('load', renderBtn); };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = renderBtn;
    document.head.appendChild(script);
    return () => { cancelled = true; };
  }, [clientId, onSuccess, onError]);

  if (!clientId) return null;

  return (
    <div className="ep-stack" style={{ gap: 10, marginTop: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        <span className="ep-muted" style={{ fontSize: 12 }}>hoặc</span>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      </div>
      <div ref={boxRef} style={{ display: 'flex', justifyContent: 'center', minHeight: 42 }}>
        {!loaded && <span className="ep-muted" style={{ fontSize: 13 }}>Đang tải nút Google...</span>}
      </div>
    </div>
  );
}

export function LoginPage() {
  const { login, loginWithGoogle } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(''); setBusy(true);
    try { await login(email, password); nav('/'); }
    catch (ex) { setErr(ex.message); }
    finally { setBusy(false); }
  }

  async function handleGoogle(credential) {
    setErr(''); setBusy(true);
    try { await loginWithGoogle(credential); nav('/'); }
    catch (ex) { setErr(ex.message); }
    finally { setBusy(false); }
  }

  return (
    <AuthBox title="Đăng nhập">
      <form className="ep-stack" onSubmit={submit}>
        <Alert>{err}</Alert>
        <Field label="Email"><input className="ep-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Field label="Mật khẩu"><input className="ep-input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        <Button disabled={busy}>{busy ? 'Đang đăng nhập...' : 'Đăng nhập'}</Button>
        <GoogleSignInSection onSuccess={handleGoogle} onError={setErr} />
        <div className="ep-between ep-muted" style={{ fontSize: 13 }}>
          <Link to="/forgot-password">Quên mật khẩu?</Link>
          <Link to="/register">Chưa có tài khoản? Đăng ký</Link>
        </div>
      </form>
    </AuthBox>
  );
}

export function RegisterPage() {
  const { register, loginWithGoogle } = useAuth();
  const nav = useNavigate();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(''); setBusy(true);
    try { await register({ displayName, email, password }); nav('/'); }
    catch (ex) { setErr(ex.message); }
    finally { setBusy(false); }
  }

  async function handleGoogle(credential) {
    setErr(''); setBusy(true);
    try { await loginWithGoogle(credential); nav('/'); }
    catch (ex) { setErr(ex.message); }
    finally { setBusy(false); }
  }

  return (
    <AuthBox title="Đăng ký tài khoản">
      <form className="ep-stack" onSubmit={submit}>
        <Alert>{err}</Alert>
        <Field label="Tên hiển thị"><input className="ep-input" required value={displayName} onChange={(e) => setDisplayName(e.target.value)} /></Field>
        <Field label="Email"><input className="ep-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Field label="Mật khẩu (tối thiểu 8 ký tự)"><input className="ep-input" type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        <Button disabled={busy}>{busy ? 'Đang tạo...' : 'Đăng ký miễn phí'}</Button>
        <GoogleSignInSection onSuccess={handleGoogle} onError={setErr} />
        <div className="ep-muted" style={{ fontSize: 13 }}>Đã có tài khoản? <Link to="/login">Đăng nhập</Link></div>
      </form>
    </AuthBox>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState('');
  const [err, setErr] = useState('');
  async function submit(e) {
    e.preventDefault();
    setErr('');
    try { await api.post('/api/auth/forgot-password', { email }); setOk('Nếu email tồn tại, liên kết đặt lại mật khẩu đã được gửi.'); }
    catch (ex) { setErr(ex.message); }
  }
  return (
    <AuthBox title="Quên mật khẩu">
      <form className="ep-stack" onSubmit={submit}>
        <Alert>{err}</Alert>
        <Alert type="ok">{ok}</Alert>
        <Field label="Email"><input className="ep-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Button>Gửi liên kết đặt lại</Button>
      </form>
    </AuthBox>
  );
}

export function ResetPasswordPage() {
  const [sp] = useSearchParams();
  const [password, setPassword] = useState('');
  const [ok, setOk] = useState('');
  const [err, setErr] = useState('');
  async function submit(e) {
    e.preventDefault();
    setErr('');
    try { await api.post('/api/auth/reset-password', { token: sp.get('token') || '', password }); setOk('Đổi mật khẩu thành công. Bạn có thể đăng nhập lại.'); }
    catch (ex) { setErr(ex.message); }
  }
  return (
    <AuthBox title="Đặt mật khẩu mới">
      <form className="ep-stack" onSubmit={submit}>
        <Alert>{err}</Alert>
        <Alert type="ok">{ok}</Alert>
        <Field label="Mật khẩu mới"><input className="ep-input" type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        <Button>Lưu mật khẩu</Button>
        {ok && <Link to="/login">Đi tới đăng nhập</Link>}
      </form>
    </AuthBox>
  );
}

export function VerifyEmailPage() {
  const [sp] = useSearchParams();
  const { reloadUser } = useAuth();
  const [msg, setMsg] = useState('Đang xác thực email...');
  const [err, setErr] = useState('');
  useEffect(() => {
    const token = sp.get('token');
    if (!token) { setErr('Thiếu mã xác thực'); return; }
    api.post('/api/auth/verify-email', { token })
      .then(() => { setMsg('Xác thực email thành công!'); reloadUser().catch(() => {}); })
      .catch((e) => setErr(e.message));
  }, [sp, reloadUser]);
  return (
    <AuthBox title="Xác thực email">
      {err ? <Alert>{err}</Alert> : <Alert type="ok">{msg}</Alert>}
      <div style={{ marginTop: 12 }}><Link to="/">Về trang chủ</Link></div>
    </AuthBox>
  );
}
