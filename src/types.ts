export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in PKR
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  stock: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  details?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  trackingNumber: string;
  date: string;
}

export interface CustomerReview {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
  productId: string;
  approved: boolean;
}

export interface ContactQuery {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: 'Read' | 'Unread';
}

export type ViewType =
  | 'home'
  | 'shop'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'order-tracking'
  | 'about'
  | 'faq'
  | 'contact'
  | 'admin-login'
  | 'admin-dashboard';
