# BLUEROCK RETAIL LLC Store - E-Commerce Platform

A modern, production-grade e-commerce platform built with React, Vite, and Tailwind CSS. Inspired by Walmart and Amazon design patterns.

## 🎯 Project Overview

BLUEROCK RETAIL LLC Store is a fully functional online retail platform featuring:

- **14 Product Categories** - From household essentials to electronics
- **100+ Mock Products** - Realistic product data with images and reviews
- **Advanced Filtering** - Price, category, rating filters with sorting
- **Shopping Cart** - Full cart functionality with localStorage persistence
- **Wishlist System** - Save favorite products
- **Multi-step Checkout** - Professional checkout flow
- **Responsive Design** - Mobile-first, fully responsive layout
- **Smooth Animations** - Framer Motion for engaging interactions
- **Modern UI Components** - Reusable, production-ready components

## 🛠️ Technology Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context API
- **Animations**: Framer Motion
- **UI Components**: Custom-built
- **Storage**: LocalStorage for persistence
- **Build Tool**: Vite

## 📦 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx          # Sticky header with nav
│   │   ├── Footer.jsx          # Multi-section footer
│   │   └── MobileMenu.jsx      # Mobile navigation
│   │
│   ├── home/
│   │   ├── Hero.jsx            # Hero banner section
│   │   ├── CategoriesGrid.jsx  # Category showcase
│   │   ├── FeaturedProducts.jsx
│   │   ├── WeeklyDeals.jsx     # Trending products
│   │   └── BundleOffer.jsx     # Promotional section
│   │
│   ├── product/
│   │   ├── ProductCard.jsx     # Product grid item
│   │   ├── ProductGrid.jsx     # Responsive grid
│   │   ├── ProductGallery.jsx  # Image gallery
│   │   ├── ProductInfo.jsx     # Product details
│   │   ├── ProductTabs.jsx     # Info tabs
│   │   └── ProductReviews.jsx  # Customer reviews
│   │
│   ├── cart/
│   │   └── CartDrawer.jsx      # Animated cart sidebar
│   │
│   ├── filters/
│   │   ├── PriceFilter.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── RatingFilter.jsx
│   │   └── SortDropdown.jsx
│   │
│   └── ui/
│       ├── Button.jsx          # Versatile button component
│       ├── Input.jsx           # Styled input field
│       ├── Modal.jsx           # Modal dialog
│       ├── Carousel.jsx        # Image carousel
│       ├── Accordion.jsx       # Expandable sections
│       ├── Badge.jsx           # Status badges
│       ├── Skeleton.jsx        # Loading placeholder
│       └── Toast.jsx           # Toast notifications
│
├── pages/
│   ├── Home.jsx                # Homepage
│   ├── Shop.jsx                # Product listing
│   ├── ProductDetail.jsx       # Product detail
│   ├── Cart.jsx                # Shopping cart
│   ├── Checkout.jsx            # 4-step checkout
│   ├── Wishlist.jsx            # Saved items
│   ├── Account.jsx             # User account
│   ├── Login.jsx               # Login page
│   ├── Register.jsx            # Registration
│   ├── About.jsx               # About page
│   └── Contact.jsx             # Contact form
│
├── context/
│   ├── CartContext.jsx         # Cart state management
│   ├── WishlistContext.jsx     # Wishlist state
│   └── UIContext.jsx           # UI state (modals, toasts)
│
├── hooks/
│   ├── useCart.js              # Cart hook
│   └── useWishlist.js          # Wishlist hook
│
├── data/
│   ├── products.js             # 100+ mock products
│   ├── categories.js           # 14 categories
│   └── reviews.js              # Customer reviews
│
├── utils/
│   ├── formatPrice.js          # Price formatting
│   └── filterProducts.js       # Product filtering logic
│
├── routes/
│   └── AppRoutes.jsx           # All route definitions
│
├── App.jsx                     # Main app wrapper
├── main.jsx                    # Entry point
├── index.css                   # Global styles
└── App.css                     # App-specific styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd my-app

# Install dependencies with legacy peer deps flag
npm install --legacy-peer-deps

# Start development server
npm run dev
```

The app will be available at `http://localhost:5174`

### Build for Production

```bash
npm run build
npm run preview
```

## ✨ Key Features

### 🏠 Homepage
- Hero banner with CTAs
- 14 product categories
- Featured products section
- Weekly deals/best sellers
- Bundle offer promotion
- Newsletter signup

### 🛍️ Shopping
- **Search & Filter**: Search bar, category filter, price range, star ratings
- **Sorting**: By newest, price (low/high), rating
- **Product Cards**: Image, price, discount %, rating, in-stock status
- **Responsive Grid**: 1 column mobile, 2 tablet, 4 desktop

### 📄 Product Details
- Image gallery with thumbnails
- Product info (price, rating, descriptions)
- Stock indicator and quantity selector
- Accordion tabs: Description, Specs, Shipping, Reviews
- Customer reviews section
- Related products
- Add to cart / Add to wishlist

### 🛒 Shopping Cart
- Animated drawer from right side
- Add/remove items
- Update quantity
- Cart totals with shipping/tax
- Persistent storage (localStorage)
- Checkout button

### ❤️ Wishlist System
- Save products for later
- Wishlist page with all saved items
- localStorage persistence
- Quick-add to cart from wishlist

### 💳 Checkout Flow
- 4-step multi-step form:
  1. Customer Information
  2. Shipping Address
  3. Payment Method
  4. Order Review
- Form validation
- Order summary

### 👤 Account Pages
- Login/Registration
- Account dashboard
- My orders (placeholder)
- Profile settings
- Contact support

### 📙 Static Pages
- About Us - Company mission and info
- Contact Us - Email, phone, contact form
- Help & Support

## 🎨 Design System

### Colors
- **Primary**: Blue (#0071DC)
- **Secondary**: Yellow (#FFC220)
- **Neutral**: Gray scale
- **Accent**: Red (sale/discount), Green (success)

### Components Variants
- **Button**: Primary, Secondary, Outline, Danger, Success
- **Badge**: Default, Primary, Success, Warning, Danger
- **Input**: Standard with focus states

### Animations
- Page transitions
- Card hover effects (lift up)
- Smooth drawer animations
- Product image scale on hover
- Staggered list animations

## 🔄 State Management

### Cart Context
- Add to cart with quantity
- Remove from cart
- Update quantities
- Clear cart
- Auto-persist to localStorage

### Wishlist Context
- Add/remove items
- Check if item in wishlist
- localStorage persistence

### UI Context
- Cart drawer toggle
- Mobile menu toggle
- Toast notifications
- Show/hide modals

## 💾 LocalStorage

**Cart** (`cart`):
```json
{
  "items": [...cartItems],
  "total": 0
}
```

**Wishlist** (`wishlist`):
```json
{
  "items": [...wishlistItems]
}
```

## 📊 Mock Data

### Products (100+)
Each product includes:
- ID, name, price, originalPrice
- Category, rating, review count
- Image gallery
- Description
- Stock status, featured flag

### Categories (14)
- Accessories
- Baby Products
- Beauty
- Cell Phone & Accessories
- Cleaning
- Food & Grocery
- Health & Personal Care
- Home & Garden
- Kitchen
- Office Supplies
- Outdoor
- Pet Supplies
- Tools & Home Improvement
- Toys & Games

### Reviews
Customer reviews with:
- Author, rating, title
- Review content
- Date, verified purchase badge

## 🔧 Component APIs

### Button
```jsx
<Button 
  variant="primary|secondary|outline|danger|success"
  size="sm|md|lg"
  onClick={handler}
>
  Click me
</Button>
```

### ProductCard
- Handles add to cart
- Manages wishlist toggle
- Shows discount badge
- Stock status

### ProductGrid
- Responsive grid layout
- Maps product array
- Auto-responsive columns

### CartDrawer
- Animated from right (400px width)
- Shows cart items
- Update quantities inline
- Cart summary with totals

## 🚀 Performance Optimizations

- Code splitting with lazy loading ready
- Optimized images (Unsplash CDN)
- Efficient re-renders with React Context
- CSS-in-JS minimization via Tailwind
- Smooth 60fps animations
- Mobile-optimized touch interactions

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column)
- **Tablet**: 640px - 1024px (2 columns)  
- **Desktop**: > 1024px (4 columns)

## 🛒 E-Commerce Features

✅ Product catalog with images  
✅ Advanced search & filtering  
✅ Product ratings & reviews  
✅ Shopping cart with quantities  
✅ Wishlist functionality  
✅ Multi-step checkout  
✅ Price formatting  
✅ Stock indicators  
✅ Discount display  
✅ Promotional sections  
✅ Mobile responsive  
✅ Persistent storage  
✅ Toast notifications  
✅ Loading states  

## 🔐 Security Notes

- This is a frontend-only demo
- No actual payment processing
- LocalStorage used for demo (not secure for real PII)
- For production: Add backend API, authentication, SSL/TLS, PCI compliance

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This is a demo project showcasing modern React patterns. Feel free to extend with:
- Backend API integration
- Real payment processing
- User authentication
- Database models
- Admin dashboard
- Analytics
- Email notifications

## 📄 License

Built for BLUEROCK RETAIL LLC

## 📧 Support

**Email**: bluerockretailllc@gmail.com  
**Phone**: +1 289-624-1291

---

## Development Tips

### Adding a New Product
```javascript
{
  id: 26,
  name: 'Product Name',
  price: 29.99,
  originalPrice: 39.99,
  category: 'category-slug',
  rating: 4.5,
  reviews: 123,
  image: 'https://...',
  images: ['https://...'],
  description: '...',
  inStock: true,
  featured: false,
}
```

### Adding a New Page
1. Create page component in `src/pages/NewPage.jsx`
2. Add route in `src/routes/AppRoutes.jsx`
3. Add navigation link in Header

### Creating a New Component
1. Create in appropriate folder: `src/components/category/NewComponent.jsx`
2. Export from component file
3. Import in parent and use

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Vite Guide](https://vitejs.dev)

---

**Happy coding! 🚀**
