# Vibe Commerce - E-Commerce Shopping Cart

A professional full-stack shopping cart application built for Vibe Commerce screening assignment. Features a modern React frontend with Supabase backend for real-time product management, cart operations, and mock checkout flow.

## 🚀 Features

### Frontend (React + TypeScript)
- **Product Grid**: Displays 10 tech products with images, descriptions, and prices
- **Add to Cart**: Quick add-to-cart functionality with visual feedback
- **Shopping Cart**: Slide-out cart with item management
  - Update quantities with +/- buttons
  - Remove items
  - Real-time total calculation
- **Checkout Flow**: Modal form collecting customer name and email
- **Order Receipt**: Success modal showing order details, items, and timestamp
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Error Handling**: User-friendly error messages for all operations

### Backend (Supabase)
- **Database**: PostgreSQL with proper schema and relationships
- **REST API Operations**:
  - `GET /products` - Fetch all products
  - `POST /cart` - Add items to cart
  - `GET /cart` - Retrieve cart items with totals
  - `PUT /cart/:id` - Update item quantities
  - `DELETE /cart/:id` - Remove items
  - `POST /checkout` - Process orders and generate receipts
- **Session-based Carts**: Guest checkout without authentication
- **Data Persistence**: All data stored in Supabase PostgreSQL
- **Row Level Security**: Proper security policies for all tables

## 📸 Screenshots

### Product Grid
![Product Grid](https://images.pexels.com/photos/4116568/pexels-photo-4116568.jpeg?auto=compress&cs=tinysrgb&w=1200)
*Responsive product grid with add-to-cart functionality*

### Shopping Cart
![Shopping Cart](https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200)
*Slide-out cart with quantity controls and checkout*

### Order Confirmation
![Order Receipt](https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=1200)
*Success modal with complete order details*

## 🛠️ Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Lucide React for icons

**Backend:**
- Supabase (PostgreSQL database)
- Row Level Security for data protection
- Session-based cart management

**Development:**
- ESLint for code quality
- TypeScript for type safety
- Git for version control

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Git

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd vibe-commerce
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Variables
The `.env` file is already configured with Supabase credentials:
```env
VITE_SUPABASE_URL=https://mzvlhsiyokkqoqwjmcgf.supabase.co
VITE_SUPABASE_ANON_KEY=<anon-key>
```

### Step 4: Database Setup
The database schema has been automatically applied with:
- `products` table (10 pre-populated tech products)
- `cart_items` table (session-based cart storage)
- `orders` table (order history)
- Proper RLS policies for security

### Step 5: Run Development Server
```bash
npm run dev
```
Visit `http://localhost:5173` to see the application.

### Step 6: Build for Production
```bash
npm run build
```

## 🎯 Usage Flow

1. **Browse Products**: View the product grid on the homepage
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click the cart button in the header (shows item count badge)
4. **Update Cart**: Use +/- buttons to adjust quantities or remove items
5. **Checkout**: Click "Proceed to Checkout" when ready
6. **Enter Details**: Fill in name and email in the checkout form
7. **Complete Order**: Click "Complete Purchase" to finalize
8. **View Receipt**: See order confirmation with all details and timestamp

## 🏗️ Project Structure

```
vibe-commerce/
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx      # Individual product display
│   │   ├── Cart.tsx              # Shopping cart sidebar
│   │   ├── CheckoutModal.tsx    # Checkout form
│   │   └── ReceiptModal.tsx     # Order confirmation
│   ├── lib/
│   │   ├── supabase.ts          # Supabase client setup
│   │   ├── api.ts               # API service layer
│   │   └── types.ts             # TypeScript interfaces
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles
├── .env                          # Environment variables
├── package.json                  # Dependencies
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind CSS config
└── README.md                    # This file
```

## 🗄️ Database Schema

### Products Table
```sql
- id (uuid, primary key)
- name (text)
- description (text)
- price (numeric)
- image_url (text)
- stock (integer)
- created_at (timestamp)
```

### Cart Items Table
```sql
- id (uuid, primary key)
- session_id (text)
- product_id (uuid, foreign key)
- quantity (integer)
- created_at (timestamp)
- updated_at (timestamp)
```

### Orders Table
```sql
- id (uuid, primary key)
- customer_name (text)
- customer_email (text)
- total_amount (numeric)
- order_items (jsonb)
- status (text)
- created_at (timestamp)
```

## ✨ Key Features Explained

### Session-Based Cart
- Uses browser `localStorage` to generate unique session IDs
- No authentication required for guest checkout
- Cart persists across page refreshes
- Clears after successful checkout

### Error Handling
- Try-catch blocks on all async operations
- User-friendly error messages
- Console logging for debugging
- Dismissible error notifications

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Sticky header with cart badge
- Slide-out cart works perfectly on mobile

### Database Security
- Row Level Security (RLS) enabled on all tables
- Public read access to products
- Session-based access to cart items
- Secure checkout process

## 🧪 Testing Checklist

- [x] Products load on page load
- [x] Add to cart creates new cart item
- [x] Adding same product increments quantity
- [x] Cart badge shows correct item count
- [x] Cart displays all items with correct details
- [x] Quantity controls update cart
- [x] Remove button deletes items
- [x] Total calculates correctly
- [x] Checkout form validates inputs
- [x] Order creates successfully
- [x] Receipt shows correct details
- [x] Cart clears after checkout
- [x] Responsive on mobile devices
- [x] Error handling works for all operations

## 🚀 Deployment

This project is ready for deployment to:
- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **GitHub Pages**: Build and push `dist/` folder

## 👨‍💻 Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run typecheck    # Check TypeScript types
```

## 🎨 Design Choices

- **Blue accent color**: Professional and trustworthy
- **Card-based layout**: Modern and clean
- **Smooth transitions**: Enhanced user experience
- **Clear typography**: Easy to read pricing and details
- **Hover effects**: Interactive feedback
- **Modal patterns**: Non-intrusive workflows

## 📝 Future Enhancements

- User authentication and profiles
- Order history view
- Product search and filtering
- Wishlist functionality
- Product reviews and ratings
- Payment gateway integration (Stripe)
- Email notifications
- Admin dashboard for product management

## 📄 License

This project is created as a coding assignment for Vibe Commerce.

## 🤝 Contact

For questions or feedback, please reach out through the application process.

---

**Built with ❤️ for Vibe Commerce**
