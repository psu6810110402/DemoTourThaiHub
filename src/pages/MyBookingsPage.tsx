import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BOOKINGS_DATA } from '../data';
import { useAuth } from '../context/AuthContext';
import { formatPrice, formatDate, getStatusBadgeClass, getStatusText } from '../utils/helpers';

export default function MyBookingsPage() {
  const { user } = useAuth();
  const myBookings = BOOKINGS_DATA.filter(b => b.customerId === user?.id);

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <h1 className="section-title">📋 การจองของฉัน</h1>
          {myBookings.length === 0 ? (
            <div className="card text-center" style={{ padding: 60 }}>
              <p style={{ fontSize: '3rem', marginBottom: 16 }}>📭</p>
              <h3>ยังไม่มีการจอง</h3>
              <p style={{ color: 'var(--gray-500)', marginBottom: 24 }}>เริ่มต้นค้นหาทัวร์ที่ใช่สำหรับคุณ</p>
              <Link to="/" className="btn btn-primary">ค้นหาทัวร์</Link>
            </div>
          ) : (
            myBookings.map(booking => (
              <div key={booking.id} className="card" style={{ padding: 24, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <h3>{booking.tourName}</h3>
                    <p style={{ color: 'var(--gray-500)', marginTop: 8 }}>📅 {formatDate(booking.travelDate)} | 👥 {booking.numberOfPeople} คน</p>
                  </div>
                  <span className={`badge ${getStatusBadgeClass(booking.status)}`}>{getStatusText(booking.status)}</span>
                </div>
                <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary-600)' }}>{formatPrice(booking.totalPrice)}</span>
                  <Link to={`/tour/${booking.tourId}`} className="btn btn-outline">ดูรายละเอียด</Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
