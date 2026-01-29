import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Calendar,
  Users,
  Clock,
  Truck,
  CreditCard,
  ChevronRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import {
  getTourById,
  PROMO_CODES,
  BOOKINGS_DATA,
  getAvailableSchedules,
  bookScheduleSeats,
} from "../data";
import { formatPrice, formatDate } from "../utils/helpers";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import type { PromoCode, TourSchedule } from "../types";

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const tour = getTourById(id || "");
  const [step, setStep] = useState(1);
  const [selectedSchedule, setSelectedSchedule] = useState<TourSchedule | null>(
    null,
  );
  const [promo, setPromo] = useState<PromoCode | null>(null);
  const [promoInput, setPromoInput] = useState("");
  const [paymentDone, setPaymentDone] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<
    "promptpay" | "card" | "bank"
  >("promptpay");

  // Get available schedules for this tour
  const availableSchedules = useMemo(() => {
    if (!tour) return [];
    return getAvailableSchedules(tour.id);
  }, [tour]);

  // Booker contact information (main contact only)
  const [contactPhone, setContactPhone] = useState(user?.phone || "");
  const [contactEmail, setContactEmail] = useState(user?.email || "");

  // Individual travelers data
  interface Traveler {
    name: string;
    gender: "male" | "female" | "other";
    allergies: string;
    type: "adult" | "child" | "infant";
  }

  const [travelers, setTravelers] = useState<Traveler[]>([
    { name: "", gender: "male", allergies: "", type: "adult" },
  ]);

  // Add a new traveler - check against selected schedule
  const addTraveler = (type: "adult" | "child" | "infant") => {
    const maxSeats = selectedSchedule
      ? selectedSchedule.maxSeats - selectedSchedule.bookedSeats
      : tour?.maxSeats || 0;
    if (travelers.length < maxSeats) {
      setTravelers([
        ...travelers,
        { name: "", gender: "male", allergies: "", type },
      ]);
    }
  };

  // Remove a traveler
  const removeTraveler = (index: number) => {
    if (travelers.length > 1) {
      setTravelers(travelers.filter((_, i) => i !== index));
    }
  };

  // Update traveler info
  const updateTraveler = (
    index: number,
    field: keyof Traveler,
    value: string,
  ) => {
    const updated = [...travelers];
    updated[index] = { ...updated[index], [field]: value };
    setTravelers(updated);
  };

  if (!tour)
    return (
      <div className="container section text-center">
        <h2>ไม่พบทัวร์</h2>
      </div>
    );

  // Calculate totals from travelers array
  const totalTravelers = travelers.length;
  const adults = travelers.filter((t) => t.type === "adult").length;
  const children = travelers.filter((t) => t.type === "child").length;
  const infants = travelers.filter((t) => t.type === "infant").length;
  const basePrice = tour.price * totalTravelers;
  const discount = promo
    ? promo.type === "percent"
      ? Math.floor((basePrice * promo.discount) / 100)
      : promo.discount
    : 0;
  const totalPrice = basePrice - discount;

  // Check if all travelers have names filled
  const allTravelersValid = travelers.every((t) => t.name.trim() !== "");

  const applyPromo = () => {
    const code = PROMO_CODES[promoInput.toUpperCase()];
    if (code) {
      setPromo(code);
      showToast(`ใช้โค้ด ${code.code} สำเร็จ!`, "success");
    } else showToast("โค้ดไม่ถูกต้อง", "error");
  };

  const confirmPayment = () => {
    if (!selectedSchedule) {
      showToast("กรุณาเลือกรอบที่ต้องการเดินทาง", "error");
      return;
    }

    // Lock seats immediately
    bookScheduleSeats(selectedSchedule.id, totalTravelers);

    BOOKINGS_DATA.push({
      id: "booking-" + Date.now(),
      tourId: tour.id,
      scheduleId: selectedSchedule.id,
      tourName: tour.name,
      customerId: user?.id || "",
      customerName: travelers[0].name,
      customerPhone: contactPhone,
      customerEmail: contactEmail,
      customerGender:
        travelers[0].gender === "male"
          ? "MALE"
          : travelers[0].gender === "female"
            ? "FEMALE"
            : "MALE",
      travelDate: selectedSchedule.startDate,
      numberOfPeople: totalTravelers,
      totalPrice,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    });
    setPaymentDone(true);
    showToast("จองสำเร็จ!", "success");
  };

  const stepLabels = ["ที่อยู่", "รายละเอียด", "ชำระเงิน", "ยืนยัน"];

  return (
    <>
      <Navbar />
      <div className="booking-page-shopee">
        <div className="booking-container">
          {/* Header */}
          <div className="booking-header-shopee">
            <h1>การยืนยัน</h1>
          </div>

          {/* Steps - Shopee Style */}
          <div className="steps-shopee">
            {stepLabels.map((label, i) => (
              <div
                key={i}
                className={`step-item-shopee ${step > i ? "completed" : ""} ${step === i + 1 ? "active" : ""}`}
              >
                <div className="step-circle">{step > i ? "✓" : i + 1}</div>
                <span>{label}</span>
                {i < stepLabels.length - 1 && <div className="step-line" />}
              </div>
            ))}
          </div>

          {paymentDone ? (
            /* Success State */
            <div className="booking-success-shopee">
              <div className="success-icon">🎉</div>
              <h2>การจองสำเร็จ!</h2>
              <p>ขอบคุณที่ใช้บริการ TourThaiHub</p>
              <p className="booking-id">
                หมายเลขการจอง: #TH{Date.now().toString().slice(-8)}
              </p>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate("/my-bookings")}
              >
                ดูการจองของฉัน
              </button>
            </div>
          ) : step === 1 ? (
            /* Step 1: Contact & Individual Travelers Info */
            <div className="booking-card-shopee">
              {/* Main Contact Info */}
              <div className="section-header-shopee">
                <CreditCard size={20} />
                <h3>ข้อมูลผู้ติดต่อหลัก</h3>
              </div>

              <div className="booker-form">
                <div className="form-row-2col">
                  <div className="form-group">
                    <label className="form-label">📞 เบอร์โทรติดต่อ *</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="0xx-xxx-xxxx"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">📧 อีเมล *</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="your@email.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Individual Travelers */}
              <div className="section-header-shopee" style={{ marginTop: 24 }}>
                <Users size={20} />
                <h3>ข้อมูลผู้เดินทาง ({travelers.length} คน)</h3>
              </div>

              <div className="travelers-list">
                {travelers.map((traveler, index) => (
                  <div key={index} className="traveler-card">
                    <div className="traveler-card-header">
                      <span className="traveler-number">
                        {traveler.type === "adult"
                          ? "👨 "
                          : traveler.type === "child"
                            ? "👧 "
                            : "👶 "}
                        ผู้เดินทางคนที่ {index + 1}
                      </span>
                      {travelers.length > 1 && (
                        <button
                          className="btn-remove"
                          onClick={() => removeTraveler(index)}
                        >
                          ✕ ลบ
                        </button>
                      )}
                    </div>

                    <div className="traveler-form">
                      <div className="form-group">
                        <label className="form-label">ชื่อ-นามสกุล *</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="กรอกชื่อ-นามสกุล"
                          value={traveler.name}
                          onChange={(e) =>
                            updateTraveler(index, "name", e.target.value)
                          }
                          required
                        />
                      </div>

                      <div className="form-row-2col">
                        <div className="form-group">
                          <label className="form-label">ประเภท</label>
                          <select
                            className="form-select"
                            value={traveler.type}
                            onChange={(e) =>
                              updateTraveler(index, "type", e.target.value)
                            }
                          >
                            <option value="adult">👨 ผู้ใหญ่ (12+)</option>
                            <option value="child">👧 เด็ก (3-11)</option>
                            <option value="infant">👶 ทารก (&lt;3)</option>
                          </select>
                        </div>

                        <div className="form-group">
                          <label className="form-label">เพศ</label>
                          <select
                            className="form-select"
                            value={traveler.gender}
                            onChange={(e) =>
                              updateTraveler(index, "gender", e.target.value)
                            }
                          >
                            <option value="male">👨 ชาย</option>
                            <option value="female">👩 หญิง</option>
                            <option value="other">🧑 อื่นๆ</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">
                          อาหารที่แพ้ / ข้อจำกัด
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="เช่น แพ้ถั่ว, ไม่ทานเนื้อวัว (ไม่มีให้เว้นว่าง)"
                          value={traveler.allergies}
                          onChange={(e) =>
                            updateTraveler(index, "allergies", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Traveler Buttons */}
              {travelers.length < tour.availableSeats && (
                <div className="add-traveler-section">
                  <span className="add-label">เพิ่มผู้เดินทาง:</span>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => addTraveler("adult")}
                  >
                    + ผู้ใหญ่
                  </button>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => addTraveler("child")}
                  >
                    + เด็ก
                  </button>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => addTraveler("infant")}
                  >
                    + ทารก
                  </button>
                </div>
              )}

              <div className="travelers-summary">
                รวมทั้งหมด: <strong>{totalTravelers}</strong> คน (
                {adults > 0 ? `ผู้ใหญ่ ${adults}` : ""}
                {children > 0 ? `, เด็ก ${children}` : ""}
                {infants > 0 ? `, ทารก ${infants}` : ""})
                <span style={{ marginLeft: 8, color: "var(--gray-500)" }}>
                  (สูงสุด {tour.availableSeats})
                </span>
              </div>

              <div className="booking-actions-shopee">
                <button
                  className="btn btn-primary btn-block"
                  onClick={() => setStep(2)}
                  disabled={
                    !contactPhone.trim() ||
                    !contactEmail.trim() ||
                    !allTravelersValid
                  }
                >
                  ถัดไป <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ) : step === 2 ? (
            /* Step 2: Date & Promo */
            <div className="booking-card-shopee">
              <div className="section-header-shopee">
                <Calendar size={20} />
                <h3>วันเดินทางและโค้ดส่วนลด</h3>
              </div>

              {/* Date Selection */}
              <div className="date-section-shopee">
                <label className="form-label">
                  📅 เลือกรอบที่ต้องการเดินทาง
                </label>

                {availableSchedules.length === 0 ? (
                  <div
                    className="no-schedules"
                    style={{
                      padding: "24px",
                      textAlign: "center",
                      background: "var(--gray-50)",
                      borderRadius: "12px",
                    }}
                  >
                    <p
                      style={{ color: "var(--gray-500)", marginBottom: "8px" }}
                    >
                      ไม่มีรอบที่เปิดให้จองในขณะนี้
                    </p>
                    <p
                      style={{ fontSize: "0.875rem", color: "var(--gray-400)" }}
                    >
                      กรุณาติดต่อเราเพื่อสอบถามรอบใหม่
                    </p>
                  </div>
                ) : (
                  <div className="schedule-options">
                    {availableSchedules.map((schedule) => (
                      <div
                        key={schedule.id}
                        className={`schedule-option ${selectedSchedule?.id === schedule.id ? "selected" : ""}`}
                        onClick={() => setSelectedSchedule(schedule)}
                        style={{
                          padding: "16px",
                          border:
                            selectedSchedule?.id === schedule.id
                              ? "2px solid var(--primary-500)"
                              : "2px solid var(--gray-200)",
                          borderRadius: "12px",
                          marginBottom: "8px",
                          cursor: "pointer",
                          background:
                            selectedSchedule?.id === schedule.id
                              ? "var(--primary-50)"
                              : "white",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontWeight: 600,
                                color: "var(--gray-800)",
                                marginBottom: "4px",
                              }}
                            >
                              📅 {formatDate(schedule.startDate)}
                              {schedule.startDate !== schedule.endDate &&
                                ` - ${formatDate(schedule.endDate)}`}
                            </div>
                            <div
                              style={{
                                fontSize: "0.875rem",
                                color: "var(--gray-500)",
                              }}
                            >
                              👥 ว่าง {schedule.maxSeats - schedule.bookedSeats}{" "}
                              ที่นั่ง
                              {schedule.hotelInfo && (
                                <span> • 🏨 {schedule.hotelInfo}</span>
                              )}
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            {schedule.price && (
                              <div
                                style={{
                                  fontWeight: 700,
                                  color: "var(--primary-600)",
                                }}
                              >
                                {formatPrice(schedule.price)}
                              </div>
                            )}
                            {selectedSchedule?.id === schedule.id && (
                              <span
                                style={{
                                  color: "var(--success-500)",
                                  fontSize: "0.875rem",
                                }}
                              >
                                ✅ เลือกแล้ว
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Travelers Summary */}
              <div className="travelers-summary-card">
                <span>👥 ผู้เดินทาง:</span>
                <strong>
                  {adults > 0 && `ผู้ใหญ่ ${adults}`}
                  {children > 0 && `, เด็ก ${children}`}
                  {infants > 0 && `, ทารก ${infants}`}
                  {` (รวม ${totalTravelers} คน)`}
                </strong>
              </div>

              <div className="promo-section-shopee">
                <div className="section-header-shopee">
                  <span>🎁</span>
                  <h3>โค้ดส่วนลด</h3>
                </div>
                <div className="promo-input-group">
                  <input
                    className="form-input"
                    placeholder="กรอกโค้ดส่วนลด"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                  />
                  <button className="btn btn-outline" onClick={applyPromo}>
                    ใช้โค้ด
                  </button>
                </div>
                {promo && (
                  <div className="promo-applied">
                    ✅ ใช้โค้ด {promo.code} แล้ว - {promo.description}
                  </div>
                )}
              </div>

              <div className="booking-actions-shopee dual">
                <button
                  className="btn btn-secondary"
                  onClick={() => setStep(1)}
                >
                  ← ย้อนกลับ
                </button>
                <button className="btn btn-primary" onClick={() => setStep(3)}>
                  ถัดไป <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ) : step === 3 ? (
            /* Step 3: Payment Method */
            <div className="booking-card-shopee">
              <div className="section-header-shopee">
                <CreditCard size={20} />
                <h3>เลือกช่องทางชำระเงิน</h3>
              </div>

              <div className="payment-methods-shopee">
                <label
                  className={`payment-option ${paymentMethod === "promptpay" ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "promptpay"}
                    onChange={() => setPaymentMethod("promptpay")}
                  />
                  <div className="payment-icon">📱</div>
                  <div className="payment-info">
                    <span className="payment-name">PromptPay</span>
                    <span className="payment-desc">สแกน QR Code ชำระเงิน</span>
                  </div>
                </label>

                <label
                  className={`payment-option ${paymentMethod === "card" ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <div className="payment-icon">💳</div>
                  <div className="payment-info">
                    <span className="payment-name">บัตรเครดิต/เดบิต</span>
                    <span className="payment-desc">Visa, Mastercard, JCB</span>
                  </div>
                </label>

                <label
                  className={`payment-option ${paymentMethod === "bank" ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "bank"}
                    onChange={() => setPaymentMethod("bank")}
                  />
                  <div className="payment-icon">🏦</div>
                  <div className="payment-info">
                    <span className="payment-name">โอนผ่านธนาคาร</span>
                    <span className="payment-desc">ธนาคารออนไลน์</span>
                  </div>
                </label>
              </div>

              <div className="booking-actions-shopee dual">
                <button
                  className="btn btn-secondary"
                  onClick={() => setStep(2)}
                >
                  ← ย้อนกลับ
                </button>
                <button className="btn btn-primary" onClick={() => setStep(4)}>
                  ถัดไป <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ) : (
            /* Step 4: Confirmation - Shopee Style */
            <>
              <div className="confirm-banner-shopee">✅ ยืนยันความถูกต้อง</div>

              {/* Contact & Travelers Info Section */}
              <div className="info-section-shopee">
                <div className="section-title-shopee">
                  <span>ข้อมูลการติดต่อและผู้เดินทาง</span>
                  <button className="edit-btn" onClick={() => setStep(1)}>
                    แก้ไข
                  </button>
                </div>
                <div className="info-content">
                  <div className="info-row">
                    <span className="info-label">📞 เบอร์โทร:</span>
                    <span className="info-value">{contactPhone}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">📧 อีเมล:</span>
                    <span className="info-value">{contactEmail}</span>
                  </div>
                </div>

                {/* Travelers List */}
                <div className="travelers-confirm-list">
                  {travelers.map((t, i) => (
                    <div key={i} className="traveler-confirm-item">
                      <span className="traveler-confirm-icon">
                        {t.type === "adult"
                          ? "👨"
                          : t.type === "child"
                            ? "👧"
                            : "👶"}
                      </span>
                      <div className="traveler-confirm-info">
                        <span className="traveler-confirm-name">{t.name}</span>
                        <span className="traveler-confirm-meta">
                          {t.gender === "male"
                            ? "ชาย"
                            : t.gender === "female"
                              ? "หญิง"
                              : "อื่นๆ"}
                          {t.allergies && ` • ⚠️ ${t.allergies}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Method Section */}
              <div className="info-section-shopee">
                <div className="section-title-shopee">
                  <span>ช่องทางการชำระเงิน</span>
                  <button className="edit-btn" onClick={() => setStep(3)}>
                    เปลี่ยน
                  </button>
                </div>
                <div className="info-content">
                  <div className="payment-selected">
                    {paymentMethod === "promptpay" && "📱 PromptPay"}
                    {paymentMethod === "card" && "💳 บัตรเครดิต/เดบิต"}
                    {paymentMethod === "bank" && "🏦 โอนผ่านธนาคาร"}
                  </div>
                </div>
              </div>

              {/* Price Summary Section */}
              <div className="price-section-shopee">
                <div className="price-row-shopee">
                  <span>รวมค่าทัวร์</span>
                  <span>{formatPrice(basePrice)}</span>
                </div>
                {promo && (
                  <div className="price-row-shopee promo">
                    <span>ใช้ promo code แล้ว - {promo.code}</span>
                    <span className="discount">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="price-row-shopee total">
                  <span>ยอดชำระเงินทั้งหมด</span>
                  <span className="total-price">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              {/* Tour Details Section */}
              <div className="tour-section-shopee">
                <div className="section-title-shopee">
                  <span>ทัวร์ที่จอง</span>
                </div>

                <div className="tour-item-shopee">
                  <div className="tour-image-shopee">
                    <img src={tour.images[0]} alt={tour.name} />
                  </div>
                  <div className="tour-details-shopee">
                    <h4>{tour.name}</h4>
                    <div className="tour-meta-shopee">
                      <span>
                        <Clock size={14} />{" "}
                        {tour.type === "PACKAGE"
                          ? `${tour.durationDays} วัน ${tour.durationDays - 1} คืน`
                          : "One Day Trip"}
                      </span>
                      <span>
                        <Truck size={14} /> {tour.transportType}
                      </span>
                    </div>
                    <div className="tour-date-shopee">
                      <Calendar size={14} />{" "}
                      {selectedSchedule
                        ? formatDate(selectedSchedule.startDate)
                        : "ยังไม่ได้เลือกรอบ"}
                    </div>
                  </div>
                  <div className="tour-price-shopee">
                    <span className="price">{formatPrice(tour.price)}</span>
                    <span className="qty">x{totalTravelers}</span>
                  </div>
                </div>
              </div>

              {/* Summary Footer */}
              <div className="summary-footer-shopee">
                <div className="summary-left">
                  <span className="summary-count">{totalTravelers} คน</span>
                  <span className="summary-total">
                    รวมการจอง: <strong>{formatPrice(totalPrice)}</strong>
                  </span>
                </div>
                <button
                  className="btn btn-confirm-shopee"
                  onClick={confirmPayment}
                >
                  ยืนยันการจอง
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
