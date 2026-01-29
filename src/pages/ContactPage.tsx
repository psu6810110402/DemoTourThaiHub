import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useToast } from "../context/ToastContext";

export default function ContactPage() {
  const { showToast } = useToast();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("ส่งข้อความเรียบร้อยแล้ว!", "success");
  };

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <h1 className="section-title">📞 ติดต่อเรา</h1>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}
          >
            <div className="card" style={{ padding: 32 }}>
              <h3 style={{ marginBottom: 24 }}>ส่งข้อความหาเรา</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">ชื่อ-นามสกุล</label>
                  <input
                    className="form-input"
                    placeholder="ชื่อของคุณ"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">อีเมล</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">ข้อความ</label>
                  <textarea
                    className="form-input"
                    rows={4}
                    placeholder="รายละเอียด..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                >
                  ส่งข้อความ
                </button>
              </form>
            </div>
            <div>
              <div className="card" style={{ padding: 24, marginBottom: 20 }}>
                <h4 style={{ marginBottom: 16 }}>📍 สำนักงานใหญ่</h4>
                <p style={{ color: "var(--gray-600)" }}>
                  123 อาคาร TourThaiHub Tower ชั้น 15
                  <br />
                  กรุงเทพมหานคร 10110
                </p>
              </div>
              <div className="card" style={{ padding: 24, marginBottom: 20 }}>
                <h4 style={{ marginBottom: 16 }}>📞 เบอร์โทรศัพท์</h4>
                <p style={{ color: "var(--gray-600)" }}>
                  02-xxx-xxxx (จ-ศ 9:00-18:00)
                </p>
              </div>
              <div className="card" style={{ padding: 24 }}>
                <h4 style={{ marginBottom: 16 }}>📧 อีเมล</h4>
                <p style={{ color: "var(--gray-600)" }}>
                  info@tourthaihub.co.th
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
