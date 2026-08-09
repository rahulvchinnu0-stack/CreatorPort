export type CreatorCategory =
  | 'Creator'
  | 'Designer'
  | 'Developer'
  | 'Entrepreneur'
  | 'Educator'
  | 'Influencer'
  | 'Freelancer'
  | 'Artist'
  | 'Business'
  | 'Other';

export type ProductType =
  | 'Ebook'
  | 'PDF'
  | 'Template'
  | 'Course'
  | 'Design'
  | 'Software'
  | 'Resource'
  | 'ZIP'
  | 'Other';

export type OrderStatus =
  | 'New'
  | 'Contacted'
  | 'Payment Pending'
  | 'Paid'
  | 'Completed'
  | 'Cancelled';

export interface SocialLinks {
  instagram?: string;
  youtube?: string;
  twitter?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  spotify?: string;
  tiktok?: string;
  facebook?: string;
}

export interface ProfileTheme {
  mode: 'light' | 'dark' | 'system';
  primaryColor: string; // e.g. '#2563EB'
  accentColor: string;  // e.g. '#0D9488'
  backgroundColor: string; // e.g. '#FFFFFF' or '#0F172A'
  textColor: string; // e.g. '#0F172A'
  buttonStyle: 'rounded' | 'soft' | 'square'; // rounded-full, rounded-xl, rounded-none
  fontFamily: 'sans' | 'jakarta' | 'outfit' | 'serif' | 'mono';
  backgroundStyle: 'solid' | 'gradient' | 'mesh';
}

export type CreatorTheme = ProfileTheme;

export interface CreatorProfile {
  id: string;
  userId: string;
  name: string;
  username: string; // unique, e.g. alexmorgan
  bio: string;
  category: CreatorCategory;
  avatarUrl: string;
  whatsappNumber: string; // e.g. +919876543210
  location?: string;
  website?: string;
  verified: boolean;
  socialLinks: SocialLinks;
  theme: ProfileTheme;
  isPublic: boolean;
  searchIndexable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LinkItem {
  id: string;
  profileId: string;
  title: string;
  url: string;
  iconName?: string;
  thumbnailUrl?: string;
  enabled: boolean;
  clicksCount: number;
  displayOrder: number;
  createdAt: string;
}

export interface ProductItem {
  id: string;
  profileId: string;
  name: string;
  description: string;
  price: number; // in INR ₹ or numeric currency
  currency: string; // 'INR' or '₹'
  productType: ProductType;
  category?: string;
  imageUrl: string;
  fileUrl?: string;
  featured: boolean;
  active: boolean;
  viewsCount: number;
  buyClicksCount: number;
  ordersCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string; // e.g. ORD-1092
  profileId: string;
  productId: string;
  productName: string;
  productPrice: number;
  quantity: number;
  totalAmount: number;
  customerName: string;
  customerWhatsapp: string;
  customerEmail?: string;
  customerNote?: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerItem {
  id: string;
  profileId: string;
  name: string;
  whatsapp: string;
  email?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  createdAt: string;
}

export interface AnalyticsEvent {
  id: string;
  profileId: string;
  eventType: 'profile_view' | 'link_click' | 'product_view' | 'buy_click' | 'whatsapp_order';
  targetId?: string; // linkId or productId
  targetName?: string;
  timestamp: string;
  referrer?: string;
  device?: string;
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  profileId?: string;
  username?: string;
  whatsappNumber?: string;
}

export type CustomLink = LinkItem;
export type Product = ProductItem;
export type Order = OrderItem;
export type Customer = CustomerItem;
