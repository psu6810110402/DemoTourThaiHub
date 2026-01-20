import type { Tour, Booking, Review, PromoCode, TourSchedule } from '../types';

// Mock Tour Schedules Data (รอบทัวร์)
export let SCHEDULES_DATA: TourSchedule[] = [
  // เกาะล้าน วันเดียวเที่ยวสบาย
  { id: 'sch-001', tourId: 'tour-001', startDate: '2026-01-25', endDate: '2026-01-25', maxSeats: 30, bookedSeats: 8, status: 'OPEN' },
  { id: 'sch-002', tourId: 'tour-001', startDate: '2026-02-01', endDate: '2026-02-01', maxSeats: 30, bookedSeats: 30, status: 'FULL' },
  { id: 'sch-003', tourId: 'tour-001', startDate: '2026-02-08', endDate: '2026-02-08', maxSeats: 30, bookedSeats: 15, status: 'OPEN' },
  { id: 'sch-004', tourId: 'tour-001', startDate: '2026-02-15', endDate: '2026-02-15', maxSeats: 30, bookedSeats: 0, status: 'OPEN' },
  
  // ตลาดน้ำอัมพวา + หิ่งห้อย
  { id: 'sch-005', tourId: 'tour-002', startDate: '2026-01-26', endDate: '2026-01-26', maxSeats: 40, bookedSeats: 12, status: 'OPEN' },
  { id: 'sch-006', tourId: 'tour-002', startDate: '2026-02-02', endDate: '2026-02-02', maxSeats: 40, bookedSeats: 5, status: 'OPEN' },
  { id: 'sch-007', tourId: 'tour-002', startDate: '2026-02-09', endDate: '2026-02-09', maxSeats: 40, bookedSeats: 0, status: 'OPEN' },
  
  // เขาใหญ่ ดงพญาเย็น
  { id: 'sch-008', tourId: 'tour-003', startDate: '2026-02-01', endDate: '2026-02-01', maxSeats: 25, bookedSeats: 17, status: 'OPEN' },
  { id: 'sch-009', tourId: 'tour-003', startDate: '2026-02-08', endDate: '2026-02-08', maxSeats: 25, bookedSeats: 0, status: 'OPEN' },
  
  // วัดโพธิ์ + พระบรมมหาราชวัง  
  { id: 'sch-010', tourId: 'tour-004', startDate: '2026-01-25', endDate: '2026-01-25', maxSeats: 50, bookedSeats: 15, status: 'OPEN' },
  { id: 'sch-011', tourId: 'tour-004', startDate: '2026-02-01', endDate: '2026-02-01', maxSeats: 50, bookedSeats: 3, status: 'OPEN' },
  
  // ภูเก็ต - พีพี - กระบี่ 4 วัน 3 คืน
  { id: 'sch-012', tourId: 'tour-005', startDate: '2026-02-15', endDate: '2026-02-18', maxSeats: 20, bookedSeats: 14, status: 'OPEN', hotelInfo: 'Patong Beach Resort 4 ดาว' },
  { id: 'sch-013', tourId: 'tour-005', startDate: '2026-03-01', endDate: '2026-03-04', maxSeats: 20, bookedSeats: 6, status: 'OPEN', hotelInfo: 'Patong Beach Resort 4 ดาว' },
  { id: 'sch-014', tourId: 'tour-005', startDate: '2026-03-15', endDate: '2026-03-18', maxSeats: 20, bookedSeats: 0, status: 'OPEN', hotelInfo: 'Patong Beach Resort 4 ดาว' },
  
  // เชียงใหม่ - เชียงราย 3 วัน 2 คืน
  { id: 'sch-015', tourId: 'tour-006', startDate: '2026-02-20', endDate: '2026-02-22', maxSeats: 30, bookedSeats: 12, status: 'OPEN', hotelInfo: 'De Naga Hotel 4 ดาว' },
  { id: 'sch-016', tourId: 'tour-006', startDate: '2026-03-10', endDate: '2026-03-12', maxSeats: 30, bookedSeats: 0, status: 'OPEN', hotelInfo: 'De Naga Hotel 4 ดาว' },
  
  // ญี่ปุ่น โตเกียว - ฟูจิ 5 วัน 4 คืน
  { id: 'sch-017', tourId: 'tour-007', startDate: '2026-03-25', endDate: '2026-03-29', maxSeats: 25, bookedSeats: 22, status: 'OPEN', hotelInfo: 'Shinjuku Washington Hotel 4 ดาว' },
  { id: 'sch-018', tourId: 'tour-007', startDate: '2026-04-15', endDate: '2026-04-19', maxSeats: 25, bookedSeats: 8, status: 'OPEN', hotelInfo: 'Shinjuku Washington Hotel 4 ดาว' },
  
  // เกาหลี โซล - เกาะนามิ 4 วัน 3 คืน
  { id: 'sch-019', tourId: 'tour-008', startDate: '2026-04-10', endDate: '2026-04-13', maxSeats: 30, bookedSeats: 15, status: 'OPEN', hotelInfo: 'Lotte Hotel Seoul 5 ดาว' },
  { id: 'sch-020', tourId: 'tour-008', startDate: '2026-05-01', endDate: '2026-05-04', maxSeats: 30, bookedSeats: 0, status: 'OPEN', hotelInfo: 'Lotte Hotel Seoul 5 ดาว' },
];
export const TOURS_DATA: Tour[] = [
  // One Day Tours
  {
    id: 'tour-001', type: 'ONE_DAY', name: 'เกาะล้าน วันเดียวเที่ยวสบาย',
    description: 'สัมผัสความงามของเกาะล้าน ทะเลใสสีฟ้าครามใกล้กรุงเทพฯ พร้อมกิจกรรมดำน้ำชมปะการัง',
    images: ['https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=800'],
    price: 1500, maxSeats: 30, availableSeats: 12, transportType: 'เรือเร็ว'
  },
  {
    id: 'tour-002', type: 'ONE_DAY', name: 'ตลาดน้ำอัมพวา + หิ่งห้อย',
    description: 'ล่องเรือชมวิถีชุมชน ช้อปของอร่อย และล่องเรือชมหิ่งห้อยยามค่ำคืน',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
    price: 899, maxSeats: 40, availableSeats: 25, transportType: 'รถตู้ VIP'
  },
  {
    id: 'tour-003', type: 'ONE_DAY', name: 'เขาใหญ่ ดงพญาเย็น',
    description: 'หนีร้อนขึ้นเขาใหญ่ เดินป่าศึกษาธรรมชาติ ชมน้ำตกเหวสุวัต',
    images: ['https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'],
    price: 1299, maxSeats: 25, availableSeats: 8, transportType: 'รถบัส VIP'
  },
  {
    id: 'tour-004', type: 'ONE_DAY', name: 'วัดโพธิ์ + พระบรมมหาราชวัง',
    description: 'ชมความงดงามของวัดโพธิ์และพระบรมมหาราชวัง สถาปัตยกรรมไทยระดับโลก',
    images: ['https://images.unsplash.com/photo-1528181304800-259b08848526?w=800'],
    price: 799, maxSeats: 50, availableSeats: 35, transportType: 'รถตู้'
  },
  // Package Tours
  {
    id: 'tour-005', type: 'PACKAGE', name: 'ภูเก็ต - พีพี - กระบี่ 4 วัน 3 คืน',
    description: 'แพ็คเกจครบจบในทริปเดียว! ดำน้ำเกาะพีพี ไหว้พระใหญ่ภูเก็ต ปีนหน้าผาไร่เลย์',
    images: ['https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?w=800'],
    price: 12900, maxSeats: 20, availableSeats: 6, transportType: 'เครื่องบิน + รถตู้',
    startDate: '2026-02-15', endDate: '2026-02-18', hotelInfo: 'Patong Beach Resort 4 ดาว', durationDays: 4
  },
  {
    id: 'tour-006', type: 'PACKAGE', name: 'เชียงใหม่ - เชียงราย 3 วัน 2 คืน',
    description: 'เที่ยวครบทั้งสองเมือง! ไหว้พระธาตุดอยสุเทพ ชมวัดร่องขุ่น',
    images: ['https://images.unsplash.com/photo-1512553232558-7f5e5aaf4583?w=800'],
    price: 7900, maxSeats: 30, availableSeats: 18, transportType: 'เครื่องบิน + รถบัส VIP',
    startDate: '2026-02-20', endDate: '2026-02-22', hotelInfo: 'De Naga Hotel 4 ดาว', durationDays: 3
  },
  {
    id: 'tour-007', type: 'PACKAGE', name: 'ญี่ปุ่น โตเกียว - ฟูจิ 5 วัน 4 คืน',
    description: 'บินตรงสู่โตเกียว! ชมซากุระ ขึ้นภูเขาไฟฟูจิ ช้อปปิ้งชิบูย่า',
    images: ['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800'],
    price: 39900, maxSeats: 25, availableSeats: 3, transportType: 'เครื่องบิน (TG)',
    startDate: '2026-03-25', endDate: '2026-03-29', hotelInfo: 'Shinjuku Washington Hotel 4 ดาว', durationDays: 5
  },
  {
    id: 'tour-008', type: 'PACKAGE', name: 'เกาหลี โซล - เกาะนามิ 4 วัน 3 คืน',
    description: 'ช้อปปิ้งเมียงดง เที่ยวพระราชวังเคียงบกกุง เกาะนามิ',
    images: ['https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800'],
    price: 25900, maxSeats: 30, availableSeats: 15, transportType: 'เครื่องบิน (TG)',
    startDate: '2026-04-10', endDate: '2026-04-13', hotelInfo: 'Lotte Hotel Seoul 5 ดาว', durationDays: 4
  }
];

// Mock Bookings Data
export let BOOKINGS_DATA: Booking[] = [
  {
    id: 'booking-001', tourId: 'tour-005', scheduleId: 'sch-012', tourName: 'ภูเก็ต - พีพี - กระบี่ 4 วัน 3 คืน',
    customerId: 'user-001', customerName: 'สมชาย ใจดี', customerPhone: '081-234-5678', customerEmail: 'somchai@email.com',
    customerGender: 'MALE', travelDate: '2026-02-15', numberOfPeople: 2, totalPrice: 25800, status: 'CONFIRMED', createdAt: '2026-01-03T10:30:00'
  },
  {
    id: 'booking-002', tourId: 'tour-001', scheduleId: 'sch-001', tourName: 'เกาะล้าน วันเดียวเที่ยวสบาย',
    customerId: 'user-002', customerName: 'สมหญิง รักไทย', customerPhone: '089-876-5432', customerEmail: 'somying@email.com',
    customerGender: 'FEMALE', travelDate: '2026-01-25', numberOfPeople: 4, totalPrice: 6000, status: 'PENDING', createdAt: '2026-01-05T14:20:00'
  },
  {
    id: 'booking-003', tourId: 'tour-007', scheduleId: 'sch-017', tourName: 'ญี่ปุ่น โตเกียว - ฟูจิ 5 วัน 4 คืน',
    customerId: 'user-003', customerName: 'วิชัย สุขใจ', customerPhone: '062-111-2222', customerEmail: 'wichai@email.com',
    customerGender: 'MALE', travelDate: '2026-03-25', numberOfPeople: 1, totalPrice: 39900, status: 'CONFIRMED', createdAt: '2026-01-06T09:15:00'
  },
  {
    id: 'booking-004', tourId: 'tour-002', scheduleId: 'sch-005', tourName: 'ตลาดน้ำอัมพวา + หิ่งห้อย',
    customerId: 'user-004', customerName: 'มานี มีสุข', customerPhone: '095-333-4444', customerEmail: 'manee@email.com',
    customerGender: 'FEMALE', travelDate: '2026-01-26', numberOfPeople: 3, totalPrice: 2697, status: 'CONFIRMED', createdAt: '2026-01-06T16:40:00'
  },
  {
    id: 'booking-005', tourId: 'tour-005', scheduleId: 'sch-012', tourName: 'ภูเก็ต - พีพี - กระบี่ 4 วัน 3 คืน',
    customerId: 'user-005', customerName: 'ประยุทธ์ รักษ์ธรรม', customerPhone: '084-555-6666', customerEmail: 'prayut@email.com',
    customerGender: 'MALE', travelDate: '2026-02-15', numberOfPeople: 2, totalPrice: 25800, status: 'PENDING', createdAt: '2026-01-07T11:00:00'
  }
];

// Mock Reviews
export const REVIEWS_DATA: Record<string, Review[]> = {
  'tour-001': [
    { id: 1, user: 'คุณสมศรี', rating: 5, text: 'ทัวร์ดีมากค่ะ ทะเลสวย น้ำใส', date: '2026-01-02' },
    { id: 2, user: 'คุณวิชัย', rating: 4, text: 'โดยรวมดีครับ อาหารอร่อย', date: '2025-12-28' }
  ],
  'tour-005': [
    { id: 1, user: 'คุณมานี', rating: 5, text: 'ภูเก็ตสวยมากค่ะ คุ้มมากๆ', date: '2026-01-01' }
  ]
};

// Promo Codes
export const PROMO_CODES: Record<string, PromoCode> = {
  'NEWYEAR2026': { code: 'NEWYEAR2026', discount: 10, type: 'percent', description: '10% ฉลองปีใหม่' },
  'TOURHUB500': { code: 'TOURHUB500', discount: 500, type: 'fixed', description: 'ลด 500 บาท' }
};

// Helper functions
export const getTourById = (id: string) => TOURS_DATA.find(t => t.id === id);
export const getToursByType = (type: string) => type === 'ALL' ? TOURS_DATA : TOURS_DATA.filter(t => t.type === type);
export const getReviews = (tourId: string) => REVIEWS_DATA[tourId] || [];
export const getAverageRating = (tourId: string) => {
  const reviews = getReviews(tourId);
  return reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
};

// Schedule Helper functions
export const getScheduleById = (id: string) => SCHEDULES_DATA.find(s => s.id === id);
export const getSchedulesByTourId = (tourId: string) => SCHEDULES_DATA.filter(s => s.tourId === tourId);
export const getAvailableSchedules = (tourId: string) => SCHEDULES_DATA.filter(
  s => s.tourId === tourId && s.status === 'OPEN' && s.bookedSeats < s.maxSeats
);

// Book seats in a schedule
export const bookScheduleSeats = (scheduleId: string, seats: number) => {
  const schedule = SCHEDULES_DATA.find(s => s.id === scheduleId);
  if (schedule) {
    schedule.bookedSeats += seats;
    if (schedule.bookedSeats >= schedule.maxSeats) {
      schedule.status = 'FULL';
    }
  }
};

// Release seats (for cancellation or fake slip)
export const releaseScheduleSeats = (scheduleId: string, seats: number) => {
  const schedule = SCHEDULES_DATA.find(s => s.id === scheduleId);
  if (schedule) {
    schedule.bookedSeats = Math.max(0, schedule.bookedSeats - seats);
    if (schedule.bookedSeats < schedule.maxSeats && schedule.status === 'FULL') {
      schedule.status = 'OPEN';
    }
  }
};
