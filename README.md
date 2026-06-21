# FurEase India - Premium D2C Pet Essentials & Care

An ultra-premium, production-ready D2C pet brand e-commerce web application with a fully functional admin dashboard. Built for maximum conversions from Meta Ads with premium visual styling, fast loading performance, and direct integration with Supabase.

## Features

### 🛍️ Premium Meta Ads Landing Page
- **Hero & Offer Banner:** Eye-catching introductory view with immediate clear call to actions.
- **Dynamic Product Showcase:** Fetches live products, inventory statuses, and pricing directly from Supabase.
- **Benefits & Features:** Showcases premium ingredients, pet-safe guarantees, and Apple/Tesla-level design typography.
- **Comparison Table:** Highlights FurEase vs standard pet products.
- **Trust Badges & COD Banner:** 100% Cash on Delivery notice, Money Back Guarantee, and Free Shipping thresholds.
- **Customer Reviews & Video/IG Gallery:** Highly immersive social proof sections.
- **Advanced Conversions:** Floating WhatsApp chat widget, Sticky Buy button, and Exit Intent Popup.

### 🛡️ Secure Admin Panel (`/admin`)
- **Authentication:** Protected admin routes utilizing Supabase Auth with session persistence and secure logout.
- **Realtime Analytics & Dashboard:** View Today's, Weekly, and Monthly orders, conversion rates, Average Order Value (AOV), and interactive statistical charts.
- **Comprehensive Orders Management:** Filter, search, and sort orders by Status (New, Confirmed, Packed, Shipped, Delivered, Cancelled). Direct actions to Copy Address, Call Customer, open WhatsApp, and Export to CSV.
- **Dynamic Product Management:** Full CRUD capability. Instantly update prices, stock counts, descriptions, categories, and active status.
- **Supabase Storage Image Upload:** Full public bucket (`products`) integration. Drag & drop image upload, live preview, compression, upload progress bar, and instant public URL binding without manual text entry.
- **Customer Directory:** Auto-generates lifetime customer profiles, order counts, and total value from order records.
- **Live Store Settings:** Customize brand details, support contacts, WhatsApp numbers, shipping fee rules, and policies dynamically.

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS 4, Lucide React icons
- **Backend & Database:** Supabase (PostgreSQL & Supabase Storage)
- **Zero Configuration Deployment:** Ready for Vercel and GitHub Pages.

## Environment Configuration

Copy `.env.example` to `.env` if developing locally:
```env
VITE_SUPABASE_URL=https://fxlqzmfcjvnmqxuvqnqv.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_QbrxQZJ6LcvyweGdklV0tw_UopTfIZt
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Database Schema (Pre-existing in Supabase)

- **`products`**: `id`, `product_name`, `description`, `price`, `original_price`, `image_url`, `category`, `stock`, `is_active`, `created_at`, `updated_at`
- **`orders`**: `id`, `customer_name`, `mobile_number`, `address`, `city`, `state`, `pincode`, `product_name`, `quantity`, `payment_method`, `total_amount`, `status`, `order_date`

---
*Proudly built for FurEase India D2C premium market expansion.*
