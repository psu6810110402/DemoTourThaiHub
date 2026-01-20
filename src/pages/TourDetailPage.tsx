import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Truck, Calendar, Hotel, Users, CalendarDays } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getTourById, getReviews, getAvailableSchedules } from '../data';
import { formatPrice, formatDate } from '../utils/helpers';
import { useWishlist } from '../hooks/useWishlist';
import { useAuth } from '../context/AuthContext';

export default function TourDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  
  const tour = getTourById(id || '');
  if (!tour) return <div className="container section text-center"><h2>ไม่พบทัวร์</h2></div>;

  const reviews = getReviews(tour.id);
  const inWishlist = isInWishlist(tour.id);
  
  // Get available schedules for this tour
  const availableSchedules = useMemo(() => getAvailableSchedules(tour.id), [tour.id]);
  const totalAvailableSeats = availableSchedules.reduce((sum, s) => sum + (s.maxSeats - s.bookedSeats), 0);

  const handleBook = () => {
    if (isLoggedIn) navigate(`/booking/${tour.id}`);
    else alert('กรุณาเข้าสู่ระบบก่อนจอง');
  };

  return (
    <>
      <Navbar />
      <div className="tour-detail">
        <div className="container">
          <div className="tour-detail-header">
            <div>
              {/* Gallery */}
              <div className="gallery">
                <div className="gallery-main">
                  <img src={tour.images[0]} alt={tour.name} />
                </div>
              </div>
              
              <div className="mt-8">
                <span className={`tour-card-badge ${tour.type === 'ONE_DAY' ? 'one-day' : 'package'}`} style={{ fontSize: '0.875rem', padding: '8px 16px' }}>
                  {tour.type === 'ONE_DAY' ? 'One Day Trip' : 'Package Tour'}
                </span>
                <button className={`btn ${inWishlist ? 'btn-error' : 'btn-outline'}`} style={{ marginLeft: 12 }} onClick={() => toggleWishlist(tour.id)}>
                  {inWishlist ? '❤️ อยู่ในรายการโปรด' : '🤍 เพิ่มในรายการโปรด'}
                </button>
                
                <h1 style={{ fontSize: '2rem', fontWeight: 700, marginTop: 16 }}>{tour.name}</h1>
                <p style={{ color: 'var(--gray-600)', marginTop: 16, lineHeight: 1.8 }}>{tour.description}</p>
                
                <div className="tour-meta mt-6">
                  <div className="tour-meta-item"><Clock size={16} /> {tour.type === 'PACKAGE' ? `${tour.durationDays} วัน ${tour.durationDays - 1} คืน` : 'ทริปวันเดียว'}</div>
                  <div className="tour-meta-item"><Truck size={16} /> {tour.transportType}</div>
                  {tour.type === 'PACKAGE' && (
                    <>
                      <div className="tour-meta-item"><Calendar size={16} /> {formatDate(tour.startDate)} - {formatDate(tour.endDate)}</div>
                      <div className="tour-meta-item"><Hotel size={16} /> {tour.hotelInfo}</div>
                    </>
                  )}
                </div>
                
                {/* Reviews */}
                <div className="mt-8">
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 20 }}>รีวิวจากลูกค้า</h3>
                  {reviews.length === 0 ? <p style={{ color: 'var(--gray-500)' }}>ยังไม่มีรีวิว</p> : (
                    reviews.map(r => (
                      <div key={r.id} className="review-card">
                        <div className="review-header">
                          <div className="review-avatar">{r.user[3]}</div>
                          <div>
                            <div style={{ fontWeight: 500 }}>{r.user}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{formatDate(r.date)}</div>
                          </div>
                          <div className="stars" style={{ marginLeft: 'auto' }}>{'★'.repeat(r.rating)}</div>
                        </div>
                        <p className="review-text">{r.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            
            {/* Booking Sidebar */}
            <div className="tour-booking-card">
              <div className="tour-price-display">{formatPrice(tour.price)}<span>/คน</span></div>
              
              {/* Available Schedules */}
              <div style={{ marginTop: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <CalendarDays size={18} />
                  <span style={{ fontWeight: 600 }}>รอบที่เปิดให้จอง ({availableSchedules.length})</span>
                </div>
                
                {availableSchedules.length === 0 ? (
                  <div style={{ padding: 16, background: 'var(--gray-50)', borderRadius: 8, textAlign: 'center' }}>
                    <p style={{ color: 'var(--gray-500)', margin: 0 }}>ไม่มีรอบที่เปิดให้จองในขณะนี้</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 200, overflowY: 'auto' }}>
                    {availableSchedules.slice(0, 3).map(schedule => (
                      <div key={schedule.id} style={{ 
                        padding: 12, 
                        background: 'var(--gray-50)', 
                        borderRadius: 8,
                        border: '1px solid var(--gray-200)'
                      }}>
                        <div style={{ fontWeight: 500, marginBottom: 4 }}>
                          📅 {formatDate(schedule.startDate)}
                          {schedule.startDate !== schedule.endDate && ` - ${formatDate(schedule.endDate)}`}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                            <Users size={14} style={{ display: 'inline', marginRight: 4 }} />
                            ว่าง {schedule.maxSeats - schedule.bookedSeats} ที่นั่ง
                          </span>
                          {schedule.price && (
                            <span style={{ fontWeight: 600, color: 'var(--primary-600)' }}>
                              {formatPrice(schedule.price)}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                    {availableSchedules.length > 3 && (
                      <p style={{ textAlign: 'center', color: 'var(--primary-500)', fontSize: '0.875rem', margin: 0 }}>
                        + อีก {availableSchedules.length - 3} รอบ
                      </p>
                    )}
                  </div>
                )}
              </div>
              
              <div style={{ marginTop: 16, padding: '12px 0', borderTop: '1px solid var(--gray-200)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--gray-600)' }}>ที่นั่งว่างทั้งหมด</span>
                  <span style={{ fontWeight: 600, color: totalAvailableSeats > 0 ? 'var(--success-500)' : 'var(--error-500)' }}>
                    {totalAvailableSeats} ที่นั่ง
                  </span>
                </div>
              </div>
              
              {totalAvailableSeats > 0 ? (
                <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 16 }} onClick={handleBook}>📅 จองทัวร์นี้เลย</button>
              ) : (
                <button className="btn btn-secondary btn-lg" style={{ width: '100%', marginTop: 16 }} disabled>ทัวร์เต็มแล้ว</button>
              )}
              <p style={{ textAlign: 'center', color: 'var(--gray-500)', fontSize: '0.875rem', marginTop: 16 }}>📞 สอบถาม: 02-xxx-xxxx</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
