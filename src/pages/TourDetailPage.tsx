import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Truck, Calendar, Hotel, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getTourById, getReviews } from '../data';
import { formatPrice, formatDate, getSeatStatusClass, getSeatStatusText } from '../utils/helpers';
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
              <div className={`tour-meta-item ${getSeatStatusClass(tour.availableSeats, tour.maxSeats)}`}>
                <Users size={16} /> {getSeatStatusText(tour.availableSeats)}
              </div>
              {tour.availableSeats > 0 ? (
                <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 20 }} onClick={handleBook}>📅 จองทัวร์นี้เลย</button>
              ) : (
                <button className="btn btn-secondary btn-lg" style={{ width: '100%', marginTop: 20 }} disabled>ทัวร์เต็มแล้ว</button>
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
