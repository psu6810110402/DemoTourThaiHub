// Tour Types
export interface BaseTour {
  id: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  maxSeats: number;
  availableSeats: number;
  transportType: string;
}

export interface OneDayTour extends BaseTour {
  type: 'ONE_DAY';
}

export interface PackageTour extends BaseTour {
  type: 'PACKAGE';
  startDate: string;
  endDate: string;
  hotelInfo: string;
  durationDays: number;
}

export type Tour = OneDayTour | PackageTour;

// Booking Types
export interface Booking {
  id: string;
  tourId: string;
  tourName: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerGender: 'MALE' | 'FEMALE';
  travelDate: string;
  numberOfPeople: number;
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'CUSTOMER' | 'ADMIN';
}

// Review Types
export interface Review {
  id: number;
  user: string;
  rating: number;
  text: string;
  date: string;
}

// Promo Code Types
export interface PromoCode {
  code: string;
  discount: number;
  type: 'percent' | 'fixed';
  description: string;
}
