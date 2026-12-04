import { useState } from 'react';
import { Alert, Button, Card, Field, useAuth } from '@ep/ui';

export function AdminLoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(''); setBusy(true);
    try { await login(email, password); }
    catch (ex) { setErr(ex.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="ep-container" style={{ maxWidth: 400, marginTop: 60 }}>
      <Card>
        <h2 style={{ marginTop: 0 }}>Đăng nhập Quản trị</h2>
        <form className="ep-stack" onSubmit={submit}>
          <Alert>{err}</Alert>
          <Field label="Email"><input className="ep-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Field label="Mật khẩu"><input className="ep-input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
          <Button disabled={busy}>{busy ? 'Đang đăng nhập...' : 'Đăng nhập'}</Button>
        </form>
      </Card>
    </div>
  );
}
