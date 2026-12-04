import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Button, hasPremium, isStaff, useAuth } from '@ep/ui';

const SKILL_ITEMS = [
  { to: '/topics', label: '📖 Từ vựng' },
  { to: '/grammar', label: '✍️ Ngữ pháp' },
  { to: '/listening', label: '🎧 Luyện Nghe' },
  { to: '/speaking', label: '🎙️ Luyện Nói' },
  { to: '/videos', label: '🎬 Video Văn hóa' },
];

export function NavBar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    setOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const skillActive = SKILL_ITEMS.some((s) => pathname.startsWith(s.to));

  return (
    <header className="ep-nav">
      <div className="ep-nav-inner">
        <div className="ep-row" style={{ gap: 16 }}>
          <Link to="/" className="ep-brand">
            <span className="ep-brand-mark">EP</span>
            <span>EnglishPath</span>
          </Link>

          <nav className="ep-nav-links">
            <NavLink to="/" end>Tổng quan</NavLink>
            <NavLink to="/units">Lộ trình</NavLink>
            <NavLink to="/exams">Thi TOEIC</NavLink>

            <div ref={menuRef} className="ep-nav-dropdown">
              <button
                type="button"
                className={`ep-nav-dropbtn ${skillActive ? 'active' : ''}`}
                onClick={() => setOpen((v) => !v)}
              >
                Kỹ năng ▾
              </button>
              {open && (
                <div className="ep-nav-menu">
                  {SKILL_ITEMS.map((item) => (
                    <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
                  ))}
                </div>
              )}
            </div>

            {user && <NavLink to="/review">Ôn tập</NavLink>}
          </nav>
        </div>

        {/* Desktop actions */}
        <div className="ep-nav-desktop-actions">
          {user ? (
            <>
              {isStaff(user) && (
                <Link to={pathname.startsWith('/admin') ? '/' : '/admin'}>
                  <Button size="sm" variant={pathname.startsWith('/admin') ? 'secondary' : 'primary'}>
                    {pathname.startsWith('/admin') ? '← Trang học' : '⚙️ Trang quản trị'}
                  </Button>
                </Link>
              )}
              <Link to="/pricing">
                <span className={`ep-badge ${hasPremium(user) ? 'ep-badge-premium' : 'ep-badge-primary'}`}>
                  {user.role === 'ADMIN' ? '⚡ Admin' : hasPremium(user) ? '★ Pro' : 'Nâng cấp Pro'}
                </span>
              </Link>
              <Link to="/profile" style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>
                {user.displayName}
              </Link>
              <Button variant="ghost" size="sm" onClick={logout}>Thoát</Button>
            </>
          ) : (
            <>
              <Link to="/login"><Button variant="secondary" size="sm">Đăng nhập</Button></Link>
              <Link to="/register"><Button size="sm">Học miễn phí</Button></Link>
            </>
          )}
        </div>

        {/* Mobile compact bar actions + menu toggle */}
        <div className="ep-nav-mobile-actions">
          {user ? (
            <Link to="/pricing">
              <span className={`ep-badge ${hasPremium(user) ? 'ep-badge-premium' : 'ep-badge-primary'}`}>
                {user.role === 'ADMIN' ? '⚡ Admin' : hasPremium(user) ? '★ Pro' : '★ Pro'}
              </span>
            </Link>
          ) : (
            <Link to="/login"><Button size="sm" variant="secondary">Đăng nhập</Button></Link>
          )}
          <button
            type="button"
            className="ep-nav-toggle"
            aria-label="Mở menu điều hướng"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="ep-nav-mobile-drawer">
          <NavLink to="/" end>🏠 Tổng quan</NavLink>
          <NavLink to="/units">🗺️ Lộ trình 100 Unit</NavLink>
          <NavLink to="/exams">📝 Thi TOEIC (60 đề)</NavLink>
          {user && <NavLink to="/review">🧠 Ôn tập SRS</NavLink>}

          <div className="ep-muted" style={{ fontSize: 11.5, fontWeight: 700, padding: '6px 12px 2px', textTransform: 'uppercase' }}>
            Kỹ năng
          </div>
          {SKILL_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
          ))}

          <div style={{ borderTop: '1px solid var(--border)', marginTop: 6, paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {user ? (
              <>
                {isStaff(user) && (
                  <Link to={pathname.startsWith('/admin') ? '/' : '/admin'}>
                    <Button style={{ width: '100%' }} size="sm" variant={pathname.startsWith('/admin') ? 'secondary' : 'primary'}>
                      {pathname.startsWith('/admin') ? '← Về trang học' : '⚙️ Trang quản trị'}
                    </Button>
                  </Link>
                )}
                <div className="ep-between" style={{ padding: '4px 6px' }}>
                  <Link to="/profile" style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)', padding: 0 }}>
                    👤 {user.displayName}
                  </Link>
                  <Button variant="secondary" size="sm" onClick={logout}>Đăng xuất</Button>
                </div>
              </>
            ) : (
              <div className="ep-row" style={{ gap: 8 }}>
                <Link to="/login" style={{ flex: 1 }}><Button variant="secondary" style={{ width: '100%' }}>Đăng nhập</Button></Link>
                <Link to="/register" style={{ flex: 1 }}><Button style={{ width: '100%' }}>Học miễn phí</Button></Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
