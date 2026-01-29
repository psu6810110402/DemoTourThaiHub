import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">🌴 TourThaiHub</div>
            <p className="footer-desc">
              บริษัททัวร์ชั้นนำของประเทศไทย ให้บริการมากว่า 15 ปี
            </p>
            <div className="social-links mt-4">
              <a href="#" className="social-link">
                f
              </a>
              <a href="#" className="social-link">
                L
              </a>
              <a href="#" className="social-link">
                📷
              </a>
            </div>
          </div>
          <div>
            <h4 className="footer-title">เมนูลัด</h4>
            <Link to="/" className="footer-link">
              หน้าแรก
            </Link>
            <Link to="/about" className="footer-link">
              เกี่ยวกับเรา
            </Link>
            <Link to="/contact" className="footer-link">
              ติดต่อเรา
            </Link>
          </div>
          <div>
            <h4 className="footer-title">หมวดหมู่</h4>
            <Link to="/" className="footer-link">
              One Day Trip
            </Link>
            <Link to="/" className="footer-link">
              Package Tour
            </Link>
            <Link to="/" className="footer-link">
              ทัวร์ต่างประเทศ
            </Link>
          </div>
          <div>
            <h4 className="footer-title">ติดต่อ</h4>
            <span className="footer-link">📞 02-xxx-xxxx</span>
            <span className="footer-link">📧 info@tourthaihub.co.th</span>
            <span className="footer-link">🕐 จ-ศ 9:00-18:00</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 TourThaiHub. All rights reserved.</p>
          <p>ใบอนุญาตนำเที่ยว เลขที่ 11/xxxxx</p>
        </div>
      </div>
    </footer>
  );
}
