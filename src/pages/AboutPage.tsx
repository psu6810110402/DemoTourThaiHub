import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <section className="hero" style={{ padding: "60px 0" }}>
        <div className="container hero-content">
          <h1 className="hero-title">เกี่ยวกับ TourThaiHub</h1>
          <p className="hero-subtitle">
            บริษัททัวร์ชั้นนำของประเทศไทย ให้บริการมากว่า 15 ปี
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="card" style={{ padding: 40 }}>
            <h2 style={{ marginBottom: 20 }}>🌟 เรื่องราวของเรา</h2>
            <p
              style={{
                color: "var(--gray-600)",
                lineHeight: 1.8,
                marginBottom: 24,
              }}
            >
              TourThaiHub ก่อตั้งขึ้นในปี 2011
              ด้วยความมุ่งมั่นที่จะให้บริการท่องเที่ยวที่ดีที่สุดแก่ชาวไทย
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
                margin: "40px 0",
              }}
            >
              <div className="text-center">
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: "var(--primary-600)",
                  }}
                >
                  15+
                </div>
                <div style={{ color: "var(--gray-500)" }}>ปีประสบการณ์</div>
              </div>
              <div className="text-center">
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: "var(--primary-600)",
                  }}
                >
                  50K+
                </div>
                <div style={{ color: "var(--gray-500)" }}>
                  ลูกค้าที่ไว้วางใจ
                </div>
              </div>
              <div className="text-center">
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: "var(--primary-600)",
                  }}
                >
                  200+
                </div>
                <div style={{ color: "var(--gray-500)" }}>เส้นทางทัวร์</div>
              </div>
            </div>
            <h3 style={{ marginTop: 32, marginBottom: 16 }}>
              💎 ทำไมต้องเลือกเรา?
            </h3>
            <ul style={{ color: "var(--gray-600)", lineHeight: 2 }}>
              <li>✅ ใบอนุญาตถูกต้องจาก ททท.</li>
              <li>✅ ราคายุติธรรม ไม่มีค่าใช้จ่ายแอบแฝง</li>
              <li>✅ ไกด์มืออาชีพ พูดได้หลายภาษา</li>
              <li>✅ รับประกันความพึงพอใจ คืนเงิน 100%</li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
