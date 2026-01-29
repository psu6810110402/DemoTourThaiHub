import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TourCard from "../components/TourCard";
import { getToursByType } from "../data";
import type { Tour } from "../types";

export default function HomePage() {
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState("all");

  const getFilteredTours = (): Tour[] => {
    let tours = getToursByType(filter);
    if (search)
      tours = tours.filter((t) =>
        t.name.toLowerCase().includes(search.toLowerCase()),
      );
    if (priceRange === "budget") tours = tours.filter((t) => t.price < 2000);
    else if (priceRange === "mid")
      tours = tours.filter((t) => t.price >= 2000 && t.price <= 10000);
    else if (priceRange === "premium")
      tours = tours.filter((t) => t.price > 10000);
    return tours;
  };

  const filteredTours = getFilteredTours();

  return (
    <>
      <div className="promo-banner">
        🎉 โปรโมชั่นต้นปี! ใช้โค้ด{" "}
        <span className="promo-code">NEWYEAR2026</span> รับส่วนลด 10%
      </div>
      <Navbar />

      <section className="hero">
        <div className="container hero-content">
          <h1 className="hero-title">🌴 TourThaiHub</h1>
          <p className="hero-subtitle">
            ค้นพบทริปในฝันของคุณ ทั้ง One Day Trip และ Package Tour
            <br />
            จองง่าย จ่ายสะดวก เที่ยวสบาย
          </p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() =>
              document
                .querySelector(".section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            🔍 ค้นหาทัวร์
          </button>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">ทัวร์แนะนำ</h2>

          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              className="search-input"
              placeholder="🔍 ค้นหาทัวร์... เช่น ภูเก็ต, ญี่ปุ่น"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="form-select"
              style={{ width: 160, borderRadius: "var(--radius-full)" }}
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
            >
              <option value="all">ทุกราคา</option>
              <option value="budget">ต่ำกว่า 2,000</option>
              <option value="mid">2,000 - 10,000</option>
              <option value="premium">10,000+</option>
            </select>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === "ALL" ? "active" : ""}`}
              onClick={() => setFilter("ALL")}
            >
              ทั้งหมด
            </button>
            <button
              className={`filter-tab ${filter === "ONE_DAY" ? "active" : ""}`}
              onClick={() => setFilter("ONE_DAY")}
            >
              🌅 One Day
            </button>
            <button
              className={`filter-tab ${filter === "PACKAGE" ? "active" : ""}`}
              onClick={() => setFilter("PACKAGE")}
            >
              📦 Package
            </button>
          </div>

          {/* Tours Grid */}
          <div className="tours-grid">
            {filteredTours.length > 0 ? (
              filteredTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))
            ) : (
              <p
                className="text-center"
                style={{
                  gridColumn: "1/-1",
                  padding: 40,
                  color: "var(--gray-500)",
                }}
              >
                ไม่พบทัวร์ที่ค้นหา
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ background: "var(--gray-100)", padding: "60px 0" }}>
        <div className="container text-center">
          <h2
            style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 32 }}
          >
            🏆 ทำไมต้องเลือก TourThaiHub?
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
            }}
          >
            <div className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>💯</div>
              <h4 style={{ fontWeight: 600 }}>ราคายุติธรรม</h4>
            </div>
            <div className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>🛡️</div>
              <h4 style={{ fontWeight: 600 }}>ปลอดภัย 100%</h4>
            </div>
            <div className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>👨‍✈️</div>
              <h4 style={{ fontWeight: 600 }}>ไกด์มืออาชีพ</h4>
            </div>
            <div className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>📞</div>
              <h4 style={{ fontWeight: 600 }}>24/7 Support</h4>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
