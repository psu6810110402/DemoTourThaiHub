import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

interface AuthModalProps {
  mode: "login" | "register";
  onClose: () => void;
  onSwitch: (mode: "login" | "register") => void;
}

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const { login, register } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "login") {
      login(form.email, form.password);
      showToast("เข้าสู่ระบบสำเร็จ!", "success");
    } else {
      register(form.name, form.email, form.phone);
      showToast(`สมัครสมาชิกสำเร็จ! ยินดีต้อนรับ ${form.name}`, "success");
    }
    onClose();
  };

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">ยินดีต้อนรับสู่ TourThaiHub</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          <div className="auth-tabs">
            <div
              className={`auth-tab ${mode === "login" ? "active" : ""}`}
              onClick={() => onSwitch("login")}
            >
              เข้าสู่ระบบ
            </div>
            <div
              className={`auth-tab ${mode === "register" ? "active" : ""}`}
              onClick={() => onSwitch("register")}
            >
              สมัครสมาชิก
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === "register" && (
              <>
                <div className="form-group">
                  <label className="form-label">ชื่อ-นามสกุล</label>
                  <input
                    className="form-input"
                    placeholder="สมชาย ใจดี"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">เบอร์โทรศัพท์</label>
                  <input
                    className="form-input"
                    placeholder="081-234-5678"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    required
                  />
                </div>
              </>
            )}
            <div className="form-group">
              <label className="form-label">อีเมล</label>
              <input
                type="email"
                className="form-input"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">รหัสผ่าน</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: "100%" }}
            >
              {mode === "login" ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
