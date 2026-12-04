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
  const menuRef = useRef(null);

  useEffect(() => { setOpen(false); }, [pathname]);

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

        <div className="ep-row" style={{ gap: 10 }}>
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
      </div>
    </header>
  );
}
