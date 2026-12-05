import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { Button, Card, isAdmin, isStaff, useAuth } from '@ep/ui';
import { AdminDashboardPage } from '../../../admin/src/pages/Dashboard.jsx';
import { AdminLessonsPage } from '../../../admin/src/pages/Lessons.jsx';
import { AdminOrdersPage } from '../../../admin/src/pages/Orders.jsx';
import { AdminTopicsPage } from '../../../admin/src/pages/Topics.jsx';
import { AdminUsersPage } from '../../../admin/src/pages/Users.jsx';

export function AdminPortalPage() {
  const { user } = useAuth();

  if (!isStaff(user)) {
    return (
      <div className="ep-container" style={{ maxWidth: 520, marginTop: 40 }}>
        <Card className="ep-stack" style={{ textAlign: 'center', padding: 32 }}>
          <h2 style={{ margin: 0 }}>Không có quyền truy cập</h2>
          <p className="ep-muted" style={{ margin: 0 }}>
            Tài khoản <strong>{user?.email}</strong> không có quyền Quản trị viên / Biên tập viên.
          </p>
          <div>
            <Link to="/"><Button variant="secondary">← Quay lại trang học</Button></Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="ep-container ep-stack" style={{ gap: 20 }}>
      <Card style={{ padding: '14px 20px' }}>
        <div className="ep-between" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div className="ep-row" style={{ gap: 12, flexWrap: 'wrap' }}>
            <span className="ep-badge ep-badge-premium">⚡ Quản trị hệ thống ({user.role})</span>
            <nav className="ep-admin-subnav">
              {isAdmin(user) && <NavLink to="/admin" end>Tổng quan</NavLink>}
              {isAdmin(user) && <NavLink to="/admin/users">Người dùng & Phân quyền</NavLink>}
              <NavLink to="/admin/topics">Từ vựng</NavLink>
              <NavLink to="/admin/lessons">Ngữ pháp</NavLink>
              {isAdmin(user) && <NavLink to="/admin/orders">Đơn hàng</NavLink>}
            </nav>
          </div>
          <Link to="/"><Button size="sm" variant="secondary">← Về trang học</Button></Link>
        </div>
      </Card>

      <Routes>
        <Route index element={isAdmin(user) ? <AdminDashboardPage /> : <Navigate to="/admin/topics" replace />} />
        {isAdmin(user) && <Route path="users" element={<AdminUsersPage />} />}
        <Route path="topics" element={<AdminTopicsPage />} />
        <Route path="lessons" element={<AdminLessonsPage />} />
        {isAdmin(user) && <Route path="orders" element={<AdminOrdersPage />} />}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </div>
  );
}
