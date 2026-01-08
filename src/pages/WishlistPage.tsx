import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TourCard from '../components/TourCard';
import { TOURS_DATA } from '../data';
import { useWishlist } from '../hooks/useWishlist';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const wishlistTours = TOURS_DATA.filter(t => wishlist.includes(t.id));

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <h1 className="section-title">❤️ รายการโปรดของฉัน</h1>
          {wishlistTours.length === 0 ? (
            <div className="card text-center" style={{ padding: 60 }}>
              <p style={{ fontSize: '3rem', marginBottom: 16 }}>💔</p>
              <h3>ยังไม่มีรายการโปรด</h3>
              <p style={{ color: 'var(--gray-500)', marginBottom: 24 }}>กดปุ่ม ❤️ บนทัวร์ที่ชอบ</p>
              <Link to="/" className="btn btn-primary">ค้นหาทัวร์</Link>
            </div>
          ) : (
            <div className="tours-grid">
              {wishlistTours.map(tour => <TourCard key={tour.id} tour={tour} />)}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
