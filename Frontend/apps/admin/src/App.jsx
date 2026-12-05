import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, Button, Card, Spinner, isAdmin, isStaff, useAuth } from '@ep/ui';
import { AdminDashboardPage } from './pages/Dashboard.jsx';
import { AdminLessonsPage } from './pages/Lessons.jsx';
import { AdminLoginPage } from './pages/Login.jsx';
import { AdminOrdersPage } from './pages/Orders.jsx';
import { AdminTopicsPage } from './pages/Topics.jsx';
import { AdminUsersPage } from './pages/Users.jsx';

function Shell() {
  const { user, loading, logout } = useAuth();
  if (loading) return <Spinner />;
  if (!user) return <AdminLoginPage />;
  if (!isStaff(user)) {
    return (
      <div className="ep-container" style={{ maxWidth: 480, marginTop: 60 }}>
        <Card className="ep-stack">
          <h2 style={{ margin: 0 }}>Không có quyền truy cập</h2>
          <p className="ep-muted">Tài khoản {user.email} không có quyền quản trị.</p>
          <Button variant="secondary" onClick={logout}>Đăng xuất</Button>
        </Card>
      </div>
    );
  }

  return (
    <>
      <header className="ep-nav">
        <div className="ep-nav-inner">
          <div className="ep-row" style={{ gap: 20 }}>
            <span className="ep-brand">
              <span className="ep-brand-mark">AD</span>
              <span>EnglishPath Admin <span className="ep-muted" style={{ fontSize: 12 }}>A1→B2</span></span>
            </span>
            <nav className="ep-admin-subnav">
              {isAdmin(user) && <NavLink to="/" end>Tổng quan</NavLink>}
              {isAdmin(user) && <NavLink to="/users">Người dùng</NavLink>}
              <NavLink to="/topics">Từ vựng</NavLink>
              <NavLink to="/lessons">Ngữ pháp</NavLink>
              {isAdmin(user) && <NavLink to="/orders">Đơn hàng</NavLink>}
            </nav>
          </div>
          <div className="ep-row">
            <span className="ep-badge ep-badge-primary">{user.role}</span>
            <span className="ep-muted">{user.email}</span>
            <Button size="sm" variant="secondary" onClick={logout}>Đăng xuất</Button>
          </div>
        </div>
      </header>
      <div className="ep-container">
        <Routes>
          <Route path="/" element={isAdmin(user) ? <AdminDashboardPage /> : <Navigate to="/topics" replace />} />
          {isAdmin(user) && <Route path="/users" element={<AdminUsersPage />} />}
          <Route path="/topics" element={<AdminTopicsPage />} />
          <Route path="/lessons" element={<AdminLessonsPage />} />
          {isAdmin(user) && <Route path="/orders" element={<AdminOrdersPage />} />}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Shell />
      </AuthProvider>
    </BrowserRouter>
  );
}
