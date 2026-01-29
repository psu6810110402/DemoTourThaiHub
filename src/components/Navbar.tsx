import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Heart, Moon, Sun } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useTheme } from "../context/ThemeContext";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const { user, isLoggedIn, logout } = useAuth();
  const { showToast } = useToast();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModal, setAuthModal] = useState<"login" | "register" | null>(null);

  const handleLogout = () => {
    logout();
    showToast("ออกจากระบบแล้ว", "info");
  };

  return (
    <>
      <nav className="navbar">
        <div className="container navbar-content">
          <Link to="/" className="navbar-brand">
            🌴 TourThaiHub
          </Link>

          <div className="navbar-nav">
            <Link to="/" className="nav-link">
              หน้าแรก
            </Link>
            <Link to="/about" className="nav-link">
              เกี่ยวกับเรา
            </Link>
            <Link to="/contact" className="nav-link">
              ติดต่อ
            </Link>

            {isLoggedIn ? (
              <>
                <Link to="/my-bookings" className="nav-link">
                  การจองของฉัน
                </Link>
                <Link to="/wishlist" className="nav-link">
                  <Heart size={18} />
                </Link>
                <button
                  className="theme-toggle"
                  onClick={toggleTheme}
                  title={isDark ? "Light Mode" : "Dark Mode"}
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <div className="user-menu">
                  <div className="user-avatar">{user?.name[0]}</div>
                  <div className="user-dropdown">
                    <div
                      style={{
                        padding: "12px 16px",
                        borderBottom: "1px solid var(--gray-100)",
                      }}
                    >
                      <div style={{ fontWeight: 600 }}>{user?.name}</div>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--gray-500)",
                        }}
                      >
                        {user?.email}
                      </div>
                    </div>
                    <Link to="/my-bookings" className="dropdown-item">
                      📋 การจองของฉัน
                    </Link>
                    <Link to="/wishlist" className="dropdown-item">
                      ❤️ รายการโปรด
                    </Link>
                    <Link to="/admin" className="dropdown-item">
                      ⚙️ Admin
                    </Link>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item" onClick={handleLogout}>
                      🚪 ออกจากระบบ
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <button
                  className="theme-toggle"
                  onClick={toggleTheme}
                  title={isDark ? "Light Mode" : "Dark Mode"}
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => setAuthModal("login")}
                >
                  เข้าสู่ระบบ
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => setAuthModal("register")}
                >
                  สมัครสมาชิก
                </button>
              </>
            )}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-menu active">
          <button
            onClick={() => setMobileOpen(false)}
            style={{ position: "absolute", top: 20, right: 20 }}
          >
            <X />
          </button>
          <Link
            to="/"
            className="mobile-nav-link"
            onClick={() => setMobileOpen(false)}
          >
            🏠 หน้าแรก
          </Link>
          <Link
            to="/about"
            className="mobile-nav-link"
            onClick={() => setMobileOpen(false)}
          >
            ℹ️ เกี่ยวกับเรา
          </Link>
          <Link
            to="/contact"
            className="mobile-nav-link"
            onClick={() => setMobileOpen(false)}
          >
            📞 ติดต่อ
          </Link>
          {isLoggedIn ? (
            <>
              <Link
                to="/my-bookings"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                📋 การจองของฉัน
              </Link>
              <button
                className="mobile-nav-link"
                onClick={() => {
                  handleLogout();
                  setMobileOpen(false);
                }}
              >
                🚪 ออกจากระบบ
              </button>
            </>
          ) : (
            <button
              className="mobile-nav-link"
              onClick={() => {
                setAuthModal("login");
                setMobileOpen(false);
              }}
            >
              🔑 เข้าสู่ระบบ
            </button>
          )}
          <Link
            to="/admin"
            className="mobile-nav-link"
            onClick={() => setMobileOpen(false)}
          >
            ⚙️ Admin
          </Link>
        </div>
      )}

      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
          onSwitch={(m) => setAuthModal(m)}
        />
      )}
    </>
  );
}
