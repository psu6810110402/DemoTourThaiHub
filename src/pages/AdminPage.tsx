import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  ChevronRight,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Bell,
  Settings,
  LogOut,
  Moon,
  Sun,
  X,
  Save,
  Eye,
  User,
  CalendarDays,
  PlusCircle,
} from "lucide-react";
import {
  TOURS_DATA,
  BOOKINGS_DATA,
  SCHEDULES_DATA,
  releaseScheduleSeats,
} from "../data";
import {
  formatPrice,
  getStatusBadgeClass,
  getStatusText,
  formatDate,
} from "../utils/helpers";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import type { Tour, TourSchedule } from "../types";

type TabType = "dashboard" | "bookings" | "tours" | "customers" | "analytics";

// Tour Form Interface
interface TourFormData {
  name: string;
  description: string;
  price: number;
  maxSeats: number;
  type: "ONE_DAY" | "PACKAGE";
  transportType: string;
  images: string;
}

// Schedule Form Interface
interface ScheduleFormData {
  startDate: string;
  endDate: string;
  maxSeats: number;
  price: string;
  hotelInfo: string;
}

export default function AdminPage() {
  const { showToast } = useToast();
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [showTourModal, setShowTourModal] = useState(false);
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [selectedTourFilter, setSelectedTourFilter] = useState<string>("all");
  const [genderFilter, setGenderFilter] = useState<"all" | "MALE" | "FEMALE">(
    "all",
  );
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);

  // Schedule modal states
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedTourForSchedule, setSelectedTourForSchedule] =
    useState<Tour | null>(null);
  const [editingSchedule, setEditingSchedule] = useState<TourSchedule | null>(
    null,
  );
  const [schedules, setSchedules] = useState(SCHEDULES_DATA);
  const [selectedScheduleFilter, setSelectedScheduleFilter] =
    useState<string>("all");

  // Schedule form state
  const [scheduleForm, setScheduleForm] = useState<ScheduleFormData>({
    startDate: "",
    endDate: "",
    maxSeats: 20,
    price: "",
    hotelInfo: "",
  });

  // Tour form state
  const [tourForm, setTourForm] = useState<TourFormData>({
    name: "",
    description: "",
    price: 0,
    maxSeats: 20,
    type: "ONE_DAY",
    transportType: "รถตู้ VIP",
    images: "",
  });

  // Tours state for CRUD
  const [tours, setTours] = useState(TOURS_DATA);
  const [bookings] = useState(BOOKINGS_DATA);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalBookings = bookings.length;
    const pending = bookings.filter((b) => b.status === "PENDING").length;
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
    const cancelled = bookings.filter((b) => b.status === "CANCELLED").length;
    const revenue = bookings
      .filter((b) => b.status === "CONFIRMED")
      .reduce((sum, b) => sum + b.totalPrice, 0);
    const totalTours = tours.length;
    const oneDayTours = tours.filter((t) => t.type === "ONE_DAY").length;
    const packageTours = tours.filter((t) => t.type === "PACKAGE").length;
    const avgPrice = tours.reduce((sum, t) => sum + t.price, 0) / tours.length;
    const maleCustomers = bookings.filter(
      (b) => b.customerGender === "MALE",
    ).length;
    const femaleCustomers = bookings.filter(
      (b) => b.customerGender === "FEMALE",
    ).length;

    return {
      totalBookings,
      pending,
      confirmed,
      cancelled,
      revenue,
      totalTours,
      oneDayTours,
      packageTours,
      avgPrice,
      maleCustomers,
      femaleCustomers,
    };
  }, [bookings, tours]);

  // Recent activity
  const recentBookings = bookings.slice(0, 5);

  const handleConfirm = (id: string) => {
    const booking = BOOKINGS_DATA.find((b) => b.id === id);
    if (booking) {
      booking.status = "CONFIRMED";
      showToast("✅ ยืนยันการจองเรียบร้อยแล้ว", "success");
    }
  };

  const handleCancel = (id: string) => {
    const booking = BOOKINGS_DATA.find((b) => b.id === id);
    if (booking) {
      booking.status = "CANCELLED";
      showToast("❌ ยกเลิกการจองแล้ว", "info");
    }
  };

  // Tour CRUD handlers
  const openAddTourModal = () => {
    setEditingTour(null);
    setTourForm({
      name: "",
      description: "",
      price: 0,
      maxSeats: 20,
      type: "ONE_DAY",
      transportType: "รถตู้ VIP",
      images: "",
    });
    setShowTourModal(true);
  };

  const openEditTourModal = (tour: Tour) => {
    setEditingTour(tour);
    setTourForm({
      name: tour.name,
      description: tour.description,
      price: tour.price,
      maxSeats: tour.maxSeats,
      type: tour.type,
      transportType: tour.transportType,
      images: tour.images[0] || "",
    });
    setShowTourModal(true);
  };

  const handleSaveTour = () => {
    if (!tourForm.name || !tourForm.price) {
      showToast("กรุณากรอกข้อมูลให้ครบ", "error");
      return;
    }

    if (editingTour) {
      // Update existing tour
      setTours((prev) =>
        prev.map((t) =>
          t.id === editingTour.id
            ? {
                ...t,
                name: tourForm.name,
                description: tourForm.description,
                price: tourForm.price,
                maxSeats: tourForm.maxSeats,
                transportType: tourForm.transportType,
                images: [tourForm.images || t.images[0]],
              }
            : t,
        ),
      );
      showToast("✅ อัพเดททัวร์เรียบร้อยแล้ว", "success");
    } else {
      // Add new tour
      const newTour: Tour =
        tourForm.type === "ONE_DAY"
          ? {
              id: `tour-${Date.now()}`,
              type: "ONE_DAY",
              name: tourForm.name,
              description: tourForm.description,
              price: tourForm.price,
              maxSeats: tourForm.maxSeats,
              availableSeats: tourForm.maxSeats,
              transportType: tourForm.transportType,
              images: [
                tourForm.images ||
                  "https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=800",
              ],
            }
          : {
              id: `tour-${Date.now()}`,
              type: "PACKAGE",
              name: tourForm.name,
              description: tourForm.description,
              price: tourForm.price,
              maxSeats: tourForm.maxSeats,
              availableSeats: tourForm.maxSeats,
              transportType: tourForm.transportType,
              images: [
                tourForm.images ||
                  "https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=800",
              ],
              startDate: "2026-03-01",
              endDate: "2026-03-05",
              hotelInfo: "โรงแรม 4 ดาว",
              durationDays: 4,
            };
      setTours((prev) => [...prev, newTour]);
      showToast("✅ เพิ่มทัวร์ใหม่เรียบร้อยแล้ว", "success");
    }
    setShowTourModal(false);
  };

  const handleDeleteTour = (id: string) => {
    if (confirm("คุณต้องการลบทัวร์นี้ใช่หรือไม่?")) {
      setTours((prev) => prev.filter((t) => t.id !== id));
      showToast("🗑️ ลบทัวร์เรียบร้อยแล้ว", "info");
    }
  };

  // View customer details
  const viewCustomerDetails = (customerId: string) => {
    setSelectedCustomer(customerId);
    setShowCustomerModal(true);
  };

  // Schedule Management handlers
  const openScheduleModal = (tour: Tour, schedule?: TourSchedule) => {
    setSelectedTourForSchedule(tour);
    if (schedule) {
      setEditingSchedule(schedule);
      setScheduleForm({
        startDate: schedule.startDate,
        endDate: schedule.endDate,
        maxSeats: schedule.maxSeats,
        price: schedule.price?.toString() || "",
        hotelInfo: schedule.hotelInfo || "",
      });
    } else {
      setEditingSchedule(null);
      const isPackage = tour.type === "PACKAGE";
      setScheduleForm({
        startDate: "",
        endDate: "",
        maxSeats: tour.maxSeats,
        price: "",
        hotelInfo: isPackage && "hotelInfo" in tour ? tour.hotelInfo : "",
      });
    }
    setShowScheduleModal(true);
  };

  const handleSaveSchedule = () => {
    if (!selectedTourForSchedule || !scheduleForm.startDate) {
      showToast("กรุณากรอกวันที่เริ่มต้น", "error");
      return;
    }

    const isOneDayTour = selectedTourForSchedule.type === "ONE_DAY";
    const endDate = isOneDayTour
      ? scheduleForm.startDate
      : scheduleForm.endDate || scheduleForm.startDate;

    if (editingSchedule) {
      // Update existing schedule
      setSchedules((prev) =>
        prev.map((s) =>
          s.id === editingSchedule.id
            ? {
                ...s,
                startDate: scheduleForm.startDate,
                endDate: endDate,
                maxSeats: scheduleForm.maxSeats,
                price: scheduleForm.price
                  ? Number(scheduleForm.price)
                  : undefined,
                hotelInfo: scheduleForm.hotelInfo || undefined,
                status:
                  s.bookedSeats >= scheduleForm.maxSeats ? "FULL" : "OPEN",
              }
            : s,
        ),
      );
      showToast("✅ อัพเดทรอบเรียบร้อยแล้ว", "success");
    } else {
      // Add new schedule
      const newSchedule: TourSchedule = {
        id: `sch-${Date.now()}`,
        tourId: selectedTourForSchedule.id,
        startDate: scheduleForm.startDate,
        endDate: endDate,
        maxSeats: scheduleForm.maxSeats,
        bookedSeats: 0,
        status: "OPEN",
        ...(scheduleForm.price && { price: Number(scheduleForm.price) }),
        ...(scheduleForm.hotelInfo && { hotelInfo: scheduleForm.hotelInfo }),
      };
      setSchedules((prev) => [...prev, newSchedule]);
      showToast("✅ เพิ่มรอบใหม่เรียบร้อยแล้ว", "success");
    }
    setShowScheduleModal(false);
  };

  const handleDeleteSchedule = (scheduleId: string) => {
    const schedule = schedules.find((s) => s.id === scheduleId);
    if (schedule && schedule.bookedSeats > 0) {
      showToast("❌ ไม่สามารถลบรอบที่มีการจองแล้วได้", "error");
      return;
    }
    if (confirm("คุณต้องการลบรอบนี้ใช่หรือไม่?")) {
      setSchedules((prev) => prev.filter((s) => s.id !== scheduleId));
      showToast("🗑️ ลบรอบเรียบร้อยแล้ว", "info");
    }
  };

  const handleReleaseSeats = (scheduleId: string) => {
    const amount = prompt(
      `เพิ่มที่ว่างกี่ที่? (สำหรับกรณีสลิปปลอม/ยกเลิก)`,
      "1",
    );
    if (amount) {
      const seatsToRelease = parseInt(amount);
      if (seatsToRelease > 0) {
        releaseScheduleSeats(scheduleId, seatsToRelease);
        setSchedules([...SCHEDULES_DATA]); // Force re-render
        showToast(`✅ เพิ่มที่ว่าง ${seatsToRelease} ที่แล้ว`, "success");
      }
    }
  };

  // Get schedules for selected tour in filters
  const filteredBookingsBySchedule = useMemo(() => {
    let result = bookings;
    if (selectedTourFilter !== "all") {
      result = result.filter((b) => b.tourId === selectedTourFilter);
    }
    if (selectedScheduleFilter !== "all") {
      result = result.filter((b) => b.scheduleId === selectedScheduleFilter);
    }
    if (genderFilter !== "all") {
      result = result.filter((b) => b.customerGender === genderFilter);
    }
    return result;
  }, [bookings, selectedTourFilter, selectedScheduleFilter, genderFilter]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "bookings", label: "การจองทั้งหมด", icon: Calendar },
    { id: "tours", label: "จัดการทัวร์", icon: Map },
    { id: "customers", label: "ลูกค้า", icon: Users },
    { id: "analytics", label: "วิเคราะห์", icon: TrendingUp },
  ];

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar-modern">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            <span className="logo-icon">🌴</span>
            <span className="logo-text">TourThaiHub</span>
          </Link>
          <span className="badge-admin">Admin</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id as TabType)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
              {item.id === "bookings" && stats.pending > 0 && (
                <span className="nav-badge">{stats.pending}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="sidebar-nav-item">
            <LogOut size={20} />
            <span>กลับหน้าหลัก</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main-modern">
        {/* Top Header */}
        <header className="admin-header-modern">
          <div className="header-left">
            <h1 className="page-title">
              {activeTab === "dashboard" && "📊 Dashboard Overview"}
              {activeTab === "bookings" && "📅 การจองทั้งหมด"}
              {activeTab === "tours" && "🗺️ จัดการทัวร์"}
              {activeTab === "customers" && "👥 รายชื่อลูกค้า"}
              {activeTab === "analytics" && "📈 วิเคราะห์ข้อมูล"}
            </h1>
          </div>
          <div className="header-right">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="ค้นหา..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="header-icon-btn">
              <Bell size={20} />
              {stats.pending > 0 && <span className="notification-dot"></span>}
            </button>
            <button
              className="header-icon-btn theme-toggle-admin"
              onClick={toggleTheme}
              title={isDark ? "Light Mode" : "Dark Mode"}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="header-icon-btn">
              <Settings size={20} />
            </button>
            <div className="admin-profile">
              <div className="profile-avatar">A</div>
              <span className="profile-name">{user?.name || "Admin"}</span>
            </div>
          </div>
        </header>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="dashboard-content">
            <div className="stats-grid-modern">
              <div className="stat-card-modern gradient-blue">
                <div className="stat-icon">
                  <DollarSign size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-value">{formatPrice(stats.revenue)}</div>
                  <div className="stat-label">รายได้รวม</div>
                </div>
                <span className="stat-trend up">+12.5%</span>
              </div>
              <div className="stat-card-modern gradient-purple">
                <div className="stat-icon">
                  <Calendar size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.totalBookings}</div>
                  <div className="stat-label">การจองทั้งหมด</div>
                </div>
                <span className="stat-trend up">+8.2%</span>
              </div>
              <div className="stat-card-modern gradient-green">
                <div className="stat-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.confirmed}</div>
                  <div className="stat-label">ยืนยันแล้ว</div>
                </div>
              </div>
              <div className="stat-card-modern gradient-orange">
                <div className="stat-icon">
                  <Clock size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.pending}</div>
                  <div className="stat-label">รอดำเนินการ</div>
                </div>
              </div>
            </div>

            {/* Gender Stats */}
            <div className="stats-grid-modern" style={{ marginBottom: "24px" }}>
              <div
                className="stat-card-modern"
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                }}
              >
                <div className="stat-icon">
                  <User size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.maleCustomers}</div>
                  <div className="stat-label">👨 ลูกค้าชาย</div>
                </div>
              </div>
              <div
                className="stat-card-modern"
                style={{
                  background: "linear-gradient(135deg, #ec4899, #be185d)",
                }}
              >
                <div className="stat-icon">
                  <User size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-value">{stats.femaleCustomers}</div>
                  <div className="stat-label">👩 ลูกค้าหญิง</div>
                </div>
              </div>
            </div>

            <div className="dashboard-grid">
              {/* Recent Bookings */}
              <div className="dashboard-card">
                <div className="card-header">
                  <h3>📋 การจองล่าสุด</h3>
                  <button
                    className="btn-link"
                    onClick={() => setActiveTab("bookings")}
                  >
                    ดูทั้งหมด <ChevronRight size={16} />
                  </button>
                </div>
                <div className="booking-list">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="booking-item">
                      <div className="booking-avatar">
                        {booking.customerGender === "MALE" ? "👨" : "👩"}
                      </div>
                      <div className="booking-info">
                        <div className="booking-customer">
                          {booking.customerName}
                        </div>
                        <div className="booking-tour">
                          {booking.tourName.substring(0, 25)}...
                        </div>
                      </div>
                      <div className="booking-meta">
                        <span
                          className={`status-badge ${getStatusBadgeClass(booking.status)}`}
                        >
                          {getStatusText(booking.status)}
                        </span>
                        <span className="booking-price">
                          {formatPrice(booking.totalPrice)}
                        </span>
                      </div>
                      {booking.status === "PENDING" && (
                        <div className="booking-actions">
                          <button
                            className="action-btn success"
                            onClick={() => handleConfirm(booking.id)}
                          >
                            <CheckCircle size={16} />
                          </button>
                          <button
                            className="action-btn danger"
                            onClick={() => handleCancel(booking.id)}
                          >
                            <XCircle size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tour Stats */}
              <div className="dashboard-card">
                <div className="card-header">
                  <h3>📊 สรุปทัวร์</h3>
                  <button
                    className="btn-link"
                    onClick={() => setActiveTab("tours")}
                  >
                    จัดการ <ChevronRight size={16} />
                  </button>
                </div>
                <div className="tour-stats">
                  <div className="tour-stat-item">
                    <div className="tour-stat-icon one-day">
                      <Clock size={20} />
                    </div>
                    <div className="tour-stat-info">
                      <div className="tour-stat-value">{stats.oneDayTours}</div>
                      <div className="tour-stat-label">One Day Trip</div>
                    </div>
                  </div>
                  <div className="tour-stat-item">
                    <div className="tour-stat-icon package">
                      <Package size={20} />
                    </div>
                    <div className="tour-stat-info">
                      <div className="tour-stat-value">
                        {stats.packageTours}
                      </div>
                      <div className="tour-stat-label">Package Tour</div>
                    </div>
                  </div>
                  <div className="tour-stat-item">
                    <div className="tour-stat-icon total">
                      <TrendingUp size={20} />
                    </div>
                    <div className="tour-stat-info">
                      <div className="tour-stat-value">{stats.totalTours}</div>
                      <div className="tour-stat-label">ทัวร์ทั้งหมด</div>
                    </div>
                  </div>
                </div>
                <div className="mini-chart">
                  {["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย."].map(
                    (month, i) => (
                      <div
                        key={month}
                        className={`chart-bar ${i === 0 ? "active" : ""}`}
                        style={{ height: `${30 + Math.random() * 70}%` }}
                      >
                        <span>{month}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="table-container">
            <div className="table-toolbar">
              <div className="toolbar-left">
                <button className="btn btn-outline">
                  <Filter size={16} /> กรอง
                </button>
                <button className="btn btn-outline">
                  <Download size={16} /> ส่งออก
                </button>
              </div>
            </div>
            <table className="data-table-modern">
              <thead>
                <tr>
                  <th>ลูกค้า</th>
                  <th>ทัวร์</th>
                  <th>วันเดินทาง</th>
                  <th>จำนวน</th>
                  <th>ราคา</th>
                  <th>สถานะ</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <div className="cell-user">
                        <div className="user-avatar">
                          {b.customerGender === "MALE" ? "👨" : "👩"}
                        </div>
                        <div>
                          <div className="user-name">{b.customerName}</div>
                          <div className="user-email">{b.customerEmail}</div>
                        </div>
                      </div>
                    </td>
                    <td>{b.tourName}</td>
                    <td>{b.travelDate}</td>
                    <td>{b.numberOfPeople} คน</td>
                    <td className="cell-price">{formatPrice(b.totalPrice)}</td>
                    <td>
                      <span
                        className={`status-badge ${getStatusBadgeClass(b.status)}`}
                      >
                        {getStatusText(b.status)}
                      </span>
                    </td>
                    <td>
                      {b.status === "PENDING" && (
                        <div className="table-actions">
                          <button
                            className="action-btn success"
                            onClick={() => handleConfirm(b.id)}
                          >
                            <CheckCircle size={16} />
                          </button>
                          <button
                            className="action-btn danger"
                            onClick={() => handleCancel(b.id)}
                          >
                            <XCircle size={16} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tours Tab */}
        {activeTab === "tours" && (
          <div className="table-container">
            <div className="table-toolbar">
              <div className="toolbar-left">
                <button className="btn btn-primary" onClick={openAddTourModal}>
                  <Plus size={16} /> เพิ่มทัวร์ใหม่
                </button>
              </div>
            </div>
            <div className="tours-grid-admin">
              {tours.map((tour) => {
                const tourSchedules = schedules.filter(
                  (s) => s.tourId === tour.id,
                );
                return (
                  <div
                    key={tour.id}
                    className="tour-card-admin tour-card-expanded"
                  >
                    <div className="tour-image-admin">
                      <img src={tour.images[0]} alt={tour.name} />
                      <span
                        className={`tour-type-badge ${tour.type === "ONE_DAY" ? "one-day" : "package"}`}
                      >
                        {tour.type === "ONE_DAY" ? "One Day" : "Package"}
                      </span>
                    </div>
                    <div className="tour-content-admin">
                      <h4>{tour.name}</h4>
                      <div className="tour-meta-admin">
                        <span>{formatPrice(tour.price)}</span>
                        <span>•</span>
                        <span>{tourSchedules.length} รอบ</span>
                      </div>

                      {/* Schedules Section */}
                      <div className="schedules-section">
                        <div className="schedules-header">
                          <span>
                            <CalendarDays size={14} /> รอบที่เปิด:
                          </span>
                          <button
                            className="btn btn-sm btn-outline"
                            onClick={() => openScheduleModal(tour)}
                          >
                            <PlusCircle size={12} /> เพิ่มรอบ
                          </button>
                        </div>
                        <div className="schedules-list">
                          {tourSchedules.length === 0 ? (
                            <p className="no-schedules">
                              ยังไม่มีรอบที่เปิด - กดเพิ่มรอบเพื่อเริ่มต้น
                            </p>
                          ) : (
                            tourSchedules.map((schedule) => (
                              <div
                                key={schedule.id}
                                className={`schedule-item ${schedule.status === "FULL" ? "full" : ""}`}
                              >
                                <div className="schedule-info">
                                  <span className="schedule-date">
                                    📅 {formatDate(schedule.startDate)}
                                    {schedule.startDate !== schedule.endDate &&
                                      ` - ${formatDate(schedule.endDate)}`}
                                  </span>
                                  <span
                                    className={`schedule-seats ${schedule.bookedSeats >= schedule.maxSeats ? "seats-full" : ""}`}
                                  >
                                    👥 {schedule.bookedSeats}/
                                    {schedule.maxSeats}
                                    {schedule.status === "FULL"
                                      ? " (เต็ม)"
                                      : ` (ว่าง ${schedule.maxSeats - schedule.bookedSeats})`}
                                  </span>
                                  {schedule.price && (
                                    <span className="schedule-price">
                                      💰 {formatPrice(schedule.price)}
                                    </span>
                                  )}
                                </div>
                                <div className="schedule-actions">
                                  <button
                                    className="btn-icon"
                                    onClick={() =>
                                      openScheduleModal(tour, schedule)
                                    }
                                    title="แก้ไข"
                                  >
                                    <Edit size={12} />
                                  </button>
                                  <button
                                    className="btn-icon success"
                                    onClick={() =>
                                      handleReleaseSeats(schedule.id)
                                    }
                                    title="เพิ่มที่ว่าง"
                                  >
                                    <PlusCircle size={12} />
                                  </button>
                                  <button
                                    className="btn-icon danger"
                                    onClick={() =>
                                      handleDeleteSchedule(schedule.id)
                                    }
                                    title="ลบ"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      <div className="tour-actions-admin">
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => openEditTourModal(tour)}
                        >
                          <Edit size={14} /> แก้ไข
                        </button>
                        <button
                          className="btn btn-error btn-sm"
                          onClick={() => handleDeleteTour(tour.id)}
                        >
                          <Trash2 size={14} /> ลบ
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === "customers" && (
          <div className="table-container">
            <div className="table-toolbar">
              <div className="toolbar-left">
                <select
                  className="form-select"
                  value={selectedTourFilter}
                  onChange={(e) => {
                    setSelectedTourFilter(e.target.value);
                    setSelectedScheduleFilter("all");
                  }}
                  style={{
                    minWidth: "200px",
                    padding: "10px 16px",
                    borderRadius: "8px",
                    border: "1px solid var(--gray-200)",
                  }}
                >
                  <option value="all">🗺️ ทัวร์ทั้งหมด</option>
                  {tours.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>

                {/* Schedule Filter - shows when a tour is selected */}
                {selectedTourFilter !== "all" && (
                  <select
                    className="form-select"
                    value={selectedScheduleFilter}
                    onChange={(e) => setSelectedScheduleFilter(e.target.value)}
                    style={{
                      minWidth: "180px",
                      padding: "10px 16px",
                      borderRadius: "8px",
                      border: "1px solid var(--gray-200)",
                    }}
                  >
                    <option value="all">📅 ทุกรอบ</option>
                    {schedules
                      .filter((s) => s.tourId === selectedTourFilter)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {formatDate(s.startDate)} ({s.bookedSeats}/
                          {s.maxSeats})
                        </option>
                      ))}
                  </select>
                )}

                <select
                  className="form-select"
                  value={genderFilter}
                  onChange={(e) =>
                    setGenderFilter(e.target.value as "all" | "MALE" | "FEMALE")
                  }
                  style={{
                    minWidth: "150px",
                    padding: "10px 16px",
                    borderRadius: "8px",
                    border: "1px solid var(--gray-200)",
                  }}
                >
                  <option value="all">👥 ทุกเพศ</option>
                  <option value="MALE">👨 ชาย</option>
                  <option value="FEMALE">👩 หญิง</option>
                </select>
              </div>
              <div>
                <span style={{ color: "var(--gray-500)" }}>
                  พบ {filteredBookingsBySchedule.length} การจอง
                </span>
              </div>
            </div>
            <table className="data-table-modern">
              <thead>
                <tr>
                  <th>ลูกค้า</th>
                  <th>ทัวร์</th>
                  <th>วันเดินทาง</th>
                  <th>จำนวน</th>
                  <th>ราคา</th>
                  <th>สถานะ</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookingsBySchedule.map((b) => {
                  const schedule = schedules.find((s) => s.id === b.scheduleId);
                  return (
                    <tr key={b.id}>
                      <td>
                        <div className="cell-user">
                          <div className="user-avatar">
                            {b.customerGender === "MALE" ? "👨" : "👩"}
                          </div>
                          <div>
                            <div className="user-name">{b.customerName}</div>
                            <div className="user-email">{b.customerEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: "200px" }}>
                          <div style={{ fontWeight: 500 }}>
                            {b.tourName.substring(0, 25)}...
                          </div>
                          {schedule && (
                            <div
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--gray-500)",
                              }}
                            >
                              รอบ: {formatDate(schedule.startDate)}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>{formatDate(b.travelDate)}</td>
                      <td>{b.numberOfPeople} คน</td>
                      <td className="cell-price">
                        {formatPrice(b.totalPrice)}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${getStatusBadgeClass(b.status)}`}
                        >
                          {getStatusText(b.status)}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => viewCustomerDetails(b.customerId)}
                        >
                          <Eye size={14} /> ดูรายละเอียด
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="analytics-content">
            <div className="analytics-grid">
              <div className="analytics-card full-width">
                <h3>📊 รายได้รายเดือน</h3>
                <div className="chart-container">
                  <div className="bar-chart">
                    {["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย."].map(
                      (month, i) => (
                        <div key={month} className="bar-group">
                          <div
                            className="bar"
                            style={{ height: `${20 + i * 15}%` }}
                          ></div>
                          <span className="bar-label">{month}</span>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
              <div className="analytics-card">
                <h3>🎯 สัดส่วนประเภททัวร์</h3>
                <div className="donut-chart">
                  <div
                    className="donut"
                    style={{
                      background: `conic-gradient(var(--accent-500) 0% ${(stats.oneDayTours / stats.totalTours) * 100}%, var(--primary-500) ${(stats.oneDayTours / stats.totalTours) * 100}% 100%)`,
                    }}
                  ></div>
                  <div className="donut-legend">
                    <div className="legend-item">
                      <span className="dot one-day"></span> One Day Trip (
                      {stats.oneDayTours})
                    </div>
                    <div className="legend-item">
                      <span className="dot package"></span> Package Tour (
                      {stats.packageTours})
                    </div>
                  </div>
                </div>
              </div>
              <div className="analytics-card">
                <h3>👥 สัดส่วนเพศลูกค้า</h3>
                <div className="donut-chart">
                  <div
                    className="donut"
                    style={{
                      background: `conic-gradient(#3b82f6 0% ${(stats.maleCustomers / stats.totalBookings) * 100}%, #ec4899 ${(stats.maleCustomers / stats.totalBookings) * 100}% 100%)`,
                    }}
                  ></div>
                  <div className="donut-legend">
                    <div className="legend-item">
                      <span
                        className="dot"
                        style={{ background: "#3b82f6" }}
                      ></span>{" "}
                      ชาย ({stats.maleCustomers})
                    </div>
                    <div className="legend-item">
                      <span
                        className="dot"
                        style={{ background: "#ec4899" }}
                      ></span>{" "}
                      หญิง ({stats.femaleCustomers})
                    </div>
                  </div>
                </div>
              </div>
              <div className="analytics-card">
                <h3>💰 ราคาเฉลี่ยทัวร์</h3>
                <div className="big-number">{formatPrice(stats.avgPrice)}</div>
                <div className="sub-text">ต่อทัวร์</div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Tour Modal */}
      {showTourModal && (
        <div className="modal-overlay" onClick={() => setShowTourModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingTour ? "✏️ แก้ไขทัวร์" : "➕ เพิ่มทัวร์ใหม่"}</h2>
              <button
                className="modal-close"
                onClick={() => setShowTourModal(false)}
              >
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>ชื่อทัวร์ *</label>
                <input
                  type="text"
                  className="form-input"
                  value={tourForm.name}
                  onChange={(e) =>
                    setTourForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="เช่น เกาะล้าน วันเดียวเที่ยวสบาย"
                />
              </div>
              <div className="form-group">
                <label>รายละเอียด</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={tourForm.description}
                  onChange={(e) =>
                    setTourForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="รายละเอียดทัวร์..."
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>ประเภท</label>
                  <select
                    className="form-input"
                    value={tourForm.type}
                    onChange={(e) =>
                      setTourForm((prev) => ({
                        ...prev,
                        type: e.target.value as "ONE_DAY" | "PACKAGE",
                      }))
                    }
                  >
                    <option value="ONE_DAY">One Day Trip</option>
                    <option value="PACKAGE">Package Tour</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>ราคา (บาท) *</label>
                  <input
                    type="number"
                    className="form-input"
                    value={tourForm.price}
                    onChange={(e) =>
                      setTourForm((prev) => ({
                        ...prev,
                        price: Number(e.target.value),
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>จำนวนที่นั่ง</label>
                  <input
                    type="number"
                    className="form-input"
                    value={tourForm.maxSeats}
                    onChange={(e) =>
                      setTourForm((prev) => ({
                        ...prev,
                        maxSeats: Number(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="form-group">
                  <label>พาหนะ</label>
                  <input
                    type="text"
                    className="form-input"
                    value={tourForm.transportType}
                    onChange={(e) =>
                      setTourForm((prev) => ({
                        ...prev,
                        transportType: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label>URL รูปภาพ</label>
                <input
                  type="text"
                  className="form-input"
                  value={tourForm.images}
                  onChange={(e) =>
                    setTourForm((prev) => ({ ...prev, images: e.target.value }))
                  }
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-outline"
                onClick={() => setShowTourModal(false)}
              >
                ยกเลิก
              </button>
              <button className="btn btn-primary" onClick={handleSaveTour}>
                <Save size={16} />{" "}
                {editingTour ? "บันทึกการแก้ไข" : "เพิ่มทัวร์"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Details Modal */}
      {showCustomerModal && selectedCustomer && (
        <div
          className="modal-overlay"
          onClick={() => setShowCustomerModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>👤 รายละเอียดลูกค้า</h2>
              <button
                className="modal-close"
                onClick={() => setShowCustomerModal(false)}
              >
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              {(() => {
                const customer = bookings.find(
                  (b) => b.customerId === selectedCustomer,
                );
                const customerBookings = bookings.filter(
                  (b) => b.customerId === selectedCustomer,
                );
                const totalSpent = customerBookings.reduce(
                  (sum, b) => sum + b.totalPrice,
                  0,
                );

                if (!customer) return <p>ไม่พบข้อมูลลูกค้า</p>;

                return (
                  <>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        marginBottom: "24px",
                      }}
                    >
                      <div
                        style={{
                          width: "64px",
                          height: "64px",
                          borderRadius: "50%",
                          background:
                            customer.customerGender === "MALE"
                              ? "linear-gradient(135deg, #3b82f6, #1d4ed8)"
                              : "linear-gradient(135deg, #ec4899, #be185d)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "2rem",
                        }}
                      >
                        {customer.customerGender === "MALE" ? "👨" : "👩"}
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "1.5rem" }}>
                          {customer.customerName}
                        </h3>
                        <p style={{ margin: 0, color: "var(--gray-500)" }}>
                          {customer.customerEmail}
                        </p>
                        <p style={{ margin: 0, color: "var(--gray-500)" }}>
                          {customer.customerPhone}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "16px",
                        marginBottom: "24px",
                      }}
                    >
                      <div
                        style={{
                          padding: "16px",
                          background: "var(--gray-50)",
                          borderRadius: "12px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            color: "var(--primary-600)",
                          }}
                        >
                          {customerBookings.length}
                        </div>
                        <div style={{ color: "var(--gray-500)" }}>
                          จำนวนการจอง
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "16px",
                          background: "var(--gray-50)",
                          borderRadius: "12px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            color: "var(--success-500)",
                          }}
                        >
                          {formatPrice(totalSpent)}
                        </div>
                        <div style={{ color: "var(--gray-500)" }}>
                          ค่าใช้จ่ายรวม
                        </div>
                      </div>
                    </div>

                    <h4>ประวัติการจอง</h4>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      {customerBookings.map((b) => (
                        <div
                          key={b.id}
                          style={{
                            padding: "12px 16px",
                            background: "var(--gray-50)",
                            borderRadius: "8px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 500 }}>{b.tourName}</div>
                            <div
                              style={{
                                fontSize: "0.875rem",
                                color: "var(--gray-500)",
                              }}
                            >
                              {b.travelDate} • {b.numberOfPeople} คน
                            </div>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-end",
                              gap: "4px",
                            }}
                          >
                            <span
                              className={`status-badge ${getStatusBadgeClass(b.status)}`}
                            >
                              {getStatusText(b.status)}
                            </span>
                            <span
                              style={{
                                fontWeight: 600,
                                color: "var(--primary-600)",
                              }}
                            >
                              {formatPrice(b.totalPrice)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-primary"
                onClick={() => setShowCustomerModal(false)}
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && selectedTourForSchedule && (
        <div
          className="modal-overlay"
          onClick={() => setShowScheduleModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingSchedule ? "✏️ แก้ไขรอบ" : "➕ เพิ่มรอบใหม่"}</h2>
              <button
                className="modal-close"
                onClick={() => setShowScheduleModal(false)}
              >
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              <div className="schedule-modal-tour-info">
                <h4>🗺️ {selectedTourForSchedule.name}</h4>
                <p>
                  ประเภท:{" "}
                  {selectedTourForSchedule.type === "ONE_DAY"
                    ? "One Day Trip"
                    : "Package Tour"}
                </p>
              </div>

              <div className="form-group">
                <label>📅 วันเริ่มต้น *</label>
                <input
                  type="date"
                  className="form-input"
                  value={scheduleForm.startDate}
                  onChange={(e) =>
                    setScheduleForm((prev) => ({
                      ...prev,
                      startDate: e.target.value,
                    }))
                  }
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>

              {selectedTourForSchedule.type === "PACKAGE" && (
                <div className="form-group">
                  <label>📅 วันสิ้นสุด</label>
                  <input
                    type="date"
                    className="form-input"
                    value={scheduleForm.endDate}
                    onChange={(e) =>
                      setScheduleForm((prev) => ({
                        ...prev,
                        endDate: e.target.value,
                      }))
                    }
                    min={
                      scheduleForm.startDate ||
                      new Date().toISOString().split("T")[0]
                    }
                  />
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label>👥 จำนวนที่นั่ง</label>
                  <input
                    type="number"
                    className="form-input"
                    value={scheduleForm.maxSeats}
                    onChange={(e) =>
                      setScheduleForm((prev) => ({
                        ...prev,
                        maxSeats: Number(e.target.value),
                      }))
                    }
                    min={editingSchedule ? editingSchedule.bookedSeats : 1}
                  />
                  {editingSchedule && editingSchedule.bookedSeats > 0 && (
                    <small style={{ color: "var(--warning-500)" }}>
                      ⚠️ มีการจองแล้ว {editingSchedule.bookedSeats} ที่
                    </small>
                  )}
                </div>
                <div className="form-group">
                  <label>💰 ราคาเฉพาะรอบ (ไม่บังคับ)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={scheduleForm.price}
                    onChange={(e) =>
                      setScheduleForm((prev) => ({
                        ...prev,
                        price: e.target.value,
                      }))
                    }
                    placeholder={`ราคาปกติ: ${formatPrice(selectedTourForSchedule.price)}`}
                  />
                </div>
              </div>

              {selectedTourForSchedule.type === "PACKAGE" && (
                <div className="form-group">
                  <label>🏨 ข้อมูลโรงแรม</label>
                  <input
                    type="text"
                    className="form-input"
                    value={scheduleForm.hotelInfo}
                    onChange={(e) =>
                      setScheduleForm((prev) => ({
                        ...prev,
                        hotelInfo: e.target.value,
                      }))
                    }
                    placeholder="เช่น Patong Beach Resort 4 ดาว"
                  />
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-outline"
                onClick={() => setShowScheduleModal(false)}
              >
                ยกเลิก
              </button>
              <button className="btn btn-primary" onClick={handleSaveSchedule}>
                <Save size={16} />{" "}
                {editingSchedule ? "บันทึกการแก้ไข" : "เพิ่มรอบ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
