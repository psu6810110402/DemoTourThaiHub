// Format price with Thai Baht
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', minimumFractionDigits: 0 }).format(price);
}

// Format date to Thai locale
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Format date short
export function formatDateShort(dateString: string): string {
  return new Date(dateString).toLocaleDateString('th-TH', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

// Format datetime
export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// Get seat status class
export function getSeatStatusClass(available: number, max: number): string {
  const ratio = available / max;
  if (ratio === 0) return 'seats-full';
  if (ratio <= 0.2) return 'seats-limited';
  return 'seats-available';
}

// Get seat status text
export function getSeatStatusText(available: number): string {
  if (available === 0) return 'เต็มแล้ว';
  if (available <= 5) return `เหลือ ${available} ที่นั่ง!`;
  return `ว่าง ${available} ที่นั่ง`;
}

// Get status badge class
export function getStatusBadgeClass(status: string): string {
  switch (status) {
    case 'PENDING': return 'badge-pending';
    case 'CONFIRMED': return 'badge-confirmed';
    case 'CANCELLED': return 'badge-cancelled';
    default: return '';
  }
}

// Get status text in Thai
export function getStatusText(status: string): string {
  switch (status) {
    case 'PENDING': return 'รอชำระเงิน';
    case 'CONFIRMED': return 'ยืนยันแล้ว';
    case 'CANCELLED': return 'ยกเลิก';
    default: return status;
  }
}
