import { useState, useCallback } from 'react';
import { useToast } from '../context/ToastContext';

export function useWishlist() {
  const { showToast } = useToast();
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('tourhub_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const isInWishlist = useCallback((tourId: string) => wishlist.includes(tourId), [wishlist]);

  const toggleWishlist = useCallback((tourId: string) => {
    setWishlist(prev => {
      const newList = prev.includes(tourId) 
        ? prev.filter(id => id !== tourId)
        : [...prev, tourId];
      localStorage.setItem('tourhub_wishlist', JSON.stringify(newList));
      showToast(prev.includes(tourId) ? 'นำออกจากรายการโปรดแล้ว' : 'เพิ่มในรายการโปรดแล้ว ❤️', prev.includes(tourId) ? 'info' : 'success');
      return newList;
    });
  }, [showToast]);

  return { wishlist, isInWishlist, toggleWishlist };
}
