import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://fxlqzmfcjvnmqxuvqnqv.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_QbrxQZJ6LcvyweGdklV0tw_UopTfIZt';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Product {
  id: string;
  product_name: string;
  description: string;
  price: number;
  original_price: number;
  image_url: string;
  category: string;
  stock: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  mobile_number: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  product_name: string;
  quantity: number;
  payment_method: string;
  total_amount: number;
  status: 'New' | 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';
  order_date: string;
}

export interface StoreSettings {
  brandName: string;
  logoText: string;
  heroText: string;
  heroSubText: string;
  whatsAppNumber: string;
  supportEmail: string;
  supportPhone: string;
  shippingCharges: number;
  freeShippingLimit: number;
  codEnabled: boolean;
  bannerText: string;
  footerText: string;
  socialFacebook: string;
  socialInstagram: string;
  socialTwitter: string;
  returnPolicy: string;
  privacyPolicy: string;
  seoMetaTitle: string;
  seoMetaDescription: string;
  faviconUrl: string;
}

export const defaultStoreSettings: StoreSettings = {
  brandName: 'FurEase India',
  logoText: '🐾 FurEase',
  heroText: 'India’s Ultimate Premium Care for Your Beloved Pet',
  heroSubText: 'Ultra-luxurious pet essentials, pet-safe grooming & orthopedic comfort beds. Loved by 50,000+ Indian pet parents.',
  whatsAppNumber: '+919876543210',
  supportEmail: 'care@furease.in',
  supportPhone: '+91 98765 43210',
  shippingCharges: 90,
  freeShippingLimit: 499,
  codEnabled: true,
  bannerText: '🎉 100% Cash On Delivery Available Across India | Free Shipping on Orders above ₹499!',
  footerText: 'FurEase India Pvt. Ltd. Providing world-class premium pet essentials designed with love, luxury, and maximum care.',
  socialFacebook: 'https://facebook.com/furease.india',
  socialInstagram: 'https://instagram.com/furease.india',
  socialTwitter: 'https://twitter.com/furease.india',
  returnPolicy: '100% Hassle-Free 7 Days Replacement Guarantee if product is damaged or defective.',
  privacyPolicy: 'We respect your privacy. Your information is securely encrypted and never shared with third parties.',
  seoMetaTitle: 'FurEase India | Premium D2C Pet Essentials & Care',
  seoMetaDescription: 'Ultra premium pet essentials, dog and cat grooming, comfort beds, and healthcare. Designed for comfort, pet safe, with 100% Cash On Delivery across India.',
  faviconUrl: '🐾'
};
