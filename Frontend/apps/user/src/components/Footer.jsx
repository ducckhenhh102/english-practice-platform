import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="ep-footer">
      <div className="ep-footer-inner">
        <div className="ep-footer-grid">
          {/* Cột 1: Thương hiệu */}
          <div className="ep-stack" style={{ gap: 12 }}>
            <div className="ep-row" style={{ gap: 10 }}>
              <span className="ep-brand-mark">EP</span>
              <div>
                <div style={{ color: '#fff', fontWeight: 800, fontSize: 18, lineHeight: 1.2 }}>
                  EnglishPath
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}>Lộ trình Cambridge A1 → B1+</div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: '#94a3b8', maxWidth: 340 }}>
              Nền tảng học tiếng Anh bài bản theo lộ trình từng Unit: Từ vựng, Ngữ pháp, Luyện Nghe, Luyện Nói & Video Văn hóa.
            </p>
          </div>

          {/* Cột 2: Điều hướng nhanh */}
          <div>
            <h4 className="ep-footer-title">Khám phá</h4>
            <div className="ep-footer-links">
              <Link to="/units">Lộ trình Unit</Link>
              <Link to="/topics">Từ vựng</Link>
              <Link to="/grammar">Ngữ pháp</Link>
              <Link to="/listening">Luyện Nghe</Link>
              <Link to="/speaking">Luyện Nói</Link>
              <Link to="/videos">Video Văn hóa</Link>
              <Link to="/pricing">Gói Pro</Link>
            </div>
          </div>

          {/* Cột 3: Thông tin liên hệ */}
          <div className="ep-stack" style={{ gap: 10 }}>
            <h4 className="ep-footer-title" style={{ marginBottom: 4 }}>Thông tin liên hệ</h4>
            <div className="ep-footer-card">
              <span>📍</span>
              <div>
                <div style={{ fontSize: 11.5, color: '#94a3b8' }}>Địa chỉ</div>
                <strong style={{ color: '#f8fafc' }}>Quỳnh An, Hưng Yên, Việt Nam</strong>
              </div>
            </div>
            <div className="ep-footer-card">
              <span>✉️</span>
              <div>
                <div style={{ fontSize: 11.5, color: '#94a3b8' }}>Gmail</div>
                <a
                  href="mailto:contactduckhenh@gmail.com"
                  style={{ color: '#93c5fd', fontWeight: 600 }}
                >
                  contactduckhenh@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="ep-footer-bottom">
          <span>© 2026 EnglishPath. Học tập theo lộ trình chuẩn quốc tế.</span>
          <span className="ep-footer-author">✨ Trang web được tạo bởi ducckhennh</span>
        </div>
      </div>
    </footer>
  );
}
