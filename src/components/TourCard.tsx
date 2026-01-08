import { Link } from 'react-router-dom';
import { Heart, Clock, Truck, Users } from 'lucide-react';
import type { Tour } from '../types';
import { getAverageRating, getReviews } from '../data';
import { formatPrice, formatDateShort, getSeatStatusClass, getSeatStatusText } from '../utils/helpers';
import { useWishlist } from '../hooks/useWishlist';

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const avgRating = getAverageRating(tour.id);
  const reviewCount = getReviews(tour.id).length;
  const inWishlist = isInWishlist(tour.id);
  
  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(tour.id);
  };

  return (
    <Link to={`/tour/${tour.id}`} className="card tour-card">
      <div className="tour-card-image">
        <img src={tour.images[0]} alt={tour.name} loading="lazy" />
        <span className={`tour-card-badge ${tour.type === 'ONE_DAY' ? 'one-day' : 'package'}`}>
          {tour.type === 'ONE_DAY' ? 'One Day' : 'Package'}
        </span>
        <button className={`wishlist-btn ${inWishlist ? 'active' : ''}`} onClick={handleWishlist}>
          <Heart size={18} fill={inWishlist ? '#ef4444' : 'none'} stroke={inWishlist ? '#ef4444' : 'currentColor'} />
        </button>
      </div>
      <div className="tour-card-content">
        {tour.availableSeats <= 5 && tour.availableSeats > 0 && <span className="tag hot">🔥 ขายดี</span>}
        {tour.price > 30000 && <span className="tag sale">✨ Premium</span>}
        
        <h3 className="tour-card-title">{tour.name}</h3>
        
        <div className="tour-card-info">
          <span><Clock size={14} /> {tour.type === 'PACKAGE' ? `${tour.durationDays} วัน` : 'วันเดียว'}</span>
          <span><Truck size={14} /> {tour.transportType}</span>
        </div>
        
        {avgRating > 0 && (
          <div className="rating-display" style={{ margin: '8px 0' }}>
            <div className="stars">{'★'.repeat(Math.round(avgRating))}</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>({reviewCount})</span>
          </div>
        )}
        
        {tour.type === 'PACKAGE' && (
          <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: 8 }}>
            📅 {formatDateShort(tour.startDate)} - {formatDateShort(tour.endDate)}
          </div>
        )}
        
        <div className="tour-card-footer">
          <div className="tour-card-price">{formatPrice(tour.price)}<span>/คน</span></div>
          <div className={`tour-card-seats ${getSeatStatusClass(tour.availableSeats, tour.maxSeats)}`}>
            <Users size={14} /> {getSeatStatusText(tour.availableSeats)}
          </div>
        </div>
      </div>
    </Link>
  );
}
