import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const goToPrev = () => setSelectedIndex((i) => (i > 0 ? i - 1 : images.length - 1));
  const goToNext = () => setSelectedIndex((i) => (i < images.length - 1 ? i + 1 : 0));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrev();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') setIsLightboxOpen(false);
  };

  return (
    <div className="image-gallery">
      {/* Main Image */}
      <div 
        className="gallery-main" 
        onClick={() => setIsLightboxOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <img src={images[selectedIndex]} alt={alt} />
        <div className="gallery-overlay">
          <span>🔍 คลิกเพื่อขยาย</span>
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="gallery-thumbnails">
          {images.map((img, i) => (
            <button
              key={i}
              className={`gallery-thumb ${i === selectedIndex ? 'active' : ''}`}
              onClick={() => setSelectedIndex(i)}
            >
              <img src={img} alt={`${alt} ${i + 1}`} />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="lightbox" onClick={() => setIsLightboxOpen(false)} onKeyDown={handleKeyDown} tabIndex={0}>
          <button className="lightbox-close" onClick={() => setIsLightboxOpen(false)}>
            <X size={24} />
          </button>
          
          <button className="lightbox-nav prev" onClick={(e) => { e.stopPropagation(); goToPrev(); }}>
            <ChevronLeft size={32} />
          </button>
          
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={images[selectedIndex]} alt={alt} />
            <div className="lightbox-counter">{selectedIndex + 1} / {images.length}</div>
          </div>
          
          <button className="lightbox-nav next" onClick={(e) => { e.stopPropagation(); goToNext(); }}>
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </div>
  );
}
