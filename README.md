# FormaFurnish - Premium Furniture E-commerce Website

A modern, responsive furniture e-commerce website built with Next.js, Material-UI, and Redux Toolkit.

## 🚀 Features

### Core Sections
- **Home Page** - Hero banner, trending products, and category showcase
- **Shop/Products** - All furniture items with advanced filters (price, material, category)
- **Categories** - Dedicated pages for Sofa, Beds, Chairs, Tables, Wardrobes, Office Furniture, Outdoor, Kids, and Accessories
- **Product Details** - Comprehensive product pages with images, descriptions, reviews, and specifications
- **Cart & Checkout** - Full shopping cart functionality with secure checkout process

### Key Features
- 🛒 **Shopping Cart** - Add/remove items, quantity management
- 🔍 **Advanced Search & Filters** - Search by name, filter by category, price range, material
- 📱 **Responsive Design** - Mobile-first approach with Material-UI
- 🎨 **Modern UI** - Clean, professional design with smooth animations
- 🏪 **50+ Products** - Comprehensive product catalog across all categories
- 🛍️ **Redux State Management** - Centralized state for products, cart, and user data

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **UI Library**: Material-UI (MUI) v5
- **State Management**: Redux Toolkit
- **Styling**: MUI Theme + CSS-in-JS
- **Language**: TypeScript
- **Icons**: Material-UI Icons

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd formafurnish
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
formafurnish/
├── app/                          # Next.js App Router
│   ├── components/              # Reusable components
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Footer.tsx          # Site footer
│   │   ├── HeroBanner.tsx      # Home page hero section
│   │   └── CategorySection.tsx # Category showcase
│   ├── shop/                   # Shop page
│   ├── cart/                   # Shopping cart
│   ├── checkout/               # Checkout process
│   ├── products/[id]/         # Product details
│   ├── categories/            # Category pages
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── providers.tsx          # Redux provider
├── lib/                        # Utilities and configuration
│   ├── store.ts               # Redux store configuration
│   ├── hooks.ts               # Typed Redux hooks
│   ├── slices/                # Redux slices
│   │   ├── productsSlice.ts   # Products state management
│   │   ├── cartSlice.ts       # Shopping cart state
│   │   └── userSlice.ts       # User authentication state
│   └── data/
│       └── products.ts        # Product data and categories
├── public/
│   └── images/                # Product images and assets
└── scripts/                   # Utility scripts
```

## 🎯 Product Categories

The website features 50+ products across 9 main categories:

1. **Sofas** (5 products) - Sectional, 3-Seater, Leather, Modern, L-Shaped
2. **Beds** (5 products) - Platform, Upholstered, Storage, Canopy, Bunk
3. **Chairs** (5 products) - Accent, Office, Dining, Rocking, Lounge
4. **Tables** (5 products) - Dining, Coffee, Office, Side, Outdoor
5. **Wardrobes** (5 products) - 3-Door, Sliding, Walk-in, Corner, Kids
6. **Office Furniture** (5 products) - Chairs, Desks, Storage, Tables
7. **Outdoor** (5 products) - Dining, Seating, Lounge, Accessories, Tables
8. **Kids** (5 products) - Desks, Storage, Chairs, Tables
9. **Accessories** (10 products) - Ottoman, Lighting, Mirrors, Pillows, Rugs, Art, Planters, Candles, Storage, Clocks

## 🛒 Shopping Features

### Cart Functionality
- Add/remove products
- Quantity adjustment
- Real-time total calculation
- Persistent cart state

### Checkout Process
- 3-step checkout (Shipping → Payment → Review)
- Form validation
- Multiple payment methods
- Order confirmation

### Product Features
- Detailed product information
- Multiple product images
- Customer reviews and ratings
- Product specifications
- Related products

## 🎨 Design Features

- **Responsive Layout** - Optimized for all device sizes
- **Material Design** - Following Google's Material Design principles
- **Smooth Animations** - Hover effects and transitions
- **Accessibility** - WCAG compliant components
- **Modern Typography** - Clean, readable fonts
- **Color Scheme** - Professional color palette

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### State Management

The application uses Redux Toolkit for state management with three main slices:

1. **Products Slice** - Manages product data, categories, and filters
2. **Cart Slice** - Handles shopping cart operations
3. **User Slice** - Manages user authentication and profile

### Component Architecture

- **Reusable Components** - Header, Footer, ProductCard, etc.
- **Page Components** - Home, Shop, Cart, Checkout, ProductDetails
- **Layout Components** - Responsive grid layouts
- **Form Components** - Checkout forms with validation

## 🚀 Deployment

The application is ready for deployment on platforms like:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Heroku**

### Build for Production

```bash
npm run build
npm run start
```

## 📱 Mobile Responsiveness

The website is fully responsive and optimized for:

- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## 🎯 Future Enhancements

- [ ] User authentication and accounts
- [ ] Product reviews and ratings system
- [ ] Wishlist functionality
- [ ] Order tracking
- [ ] Admin dashboard
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Product recommendations
- [ ] Multi-language support
- [ ] SEO optimization

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For support or questions, please contact us at info@formafurnish.com

---

Built with ❤️ using Next.js, Material-UI, and Redux Toolkit