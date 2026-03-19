# ShopHub - eCommerce Web Application

A modern, fully-featured eCommerce application built with React, Vite, Redux Toolkit, React Query, and Tailwind CSS.

## 🚀 Features

### Product Management

- Browse all products with lazy loading
- Product details page with images, descriptions, pricing
- Category filtering
- Price range filtering
- Sort by price, popularity, and rating
- Search functionality with debounced input
- Responsive product grid (mobile-first design)

### Cart System

- Add/remove items from cart
- Update item quantities
- Real-time cart total calculation
- Tax calculation (10%)
- Persistent cart storage (localStorage)
- Mini cart with badge count
- Clear cart functionality

### Wishlist

- Add/remove items to wishlist
- Persistent wishlist storage (localStorage)
- Quick access from navbar
- View saved items on dedicated page

### Authentication (Frontend)

- Mock login/register system
- Demo credentials for testing
- Session-based authentication
- Auto-logout after 1 hour
- Protected checkout route
- User profile management
- Profile editing capability

### Checkout

- Multi-step checkout process (Shipping → Payment → Review)
- Shipping information collection
- Payment details form
- Order summary with calculations
- Authentication required

### User Profile

- View user information
- Edit profile details
- Quick access links to cart and wishlist
- Session information

### UI/UX Features

- Dark mode toggle (persisted in localStorage)
- Toast notifications for user feedback
- Loading states with skeleton screens
- Empty state messages
- Error handling with fallback UI
- Smooth animations with Framer Motion
- Mobile-responsive design
- Custom scrollbar styling

### Performance Optimizations

- React Query for efficient data fetching and caching
- Code splitting with React.lazy
- Memoized components with React.memo
- Debounced search input
- Lazy image loading
- Optimized re-renders

## 📦 Tech Stack

- **Frontend Framework**: React 19 with Hooks
- **Build Tool**: Vite 8
- **Router**: React Router DOM 7
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query (TanStack Query)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **API**: FakeStore API (https://fakestoreapi.com)

## 📁 Project Structure

```
src/
├── api/
│   ├── client.js          # Centralized Axios instance
│   └── queries.js         # React Query hooks
├── components/
│   ├── Navbar.jsx         # Navigation header
│   ├── Footer.jsx         # Footer component
│   ├── ProductCard.jsx    # Reusable product card
│   ├── SearchBar.jsx      # Search component
│   ├── Toast.jsx          # Toast notifications
│   ├── Loading.jsx        # Loaders and skeleton screens
│   └── index.js           # Components exports
├── hooks/
│   ├── useToast.js        # Toast notification hook
│   ├── useLocalStorage.js # LocalStorage hook
│   ├── useTheme.js        # Dark mode hook
│   ├── useDebounce.js     # Debounce hook
│   └── index.js           # Hooks exports
├── pages/
│   ├── Home.jsx           # Homepage with featured products
│   ├── Products.jsx       # Product listing with filters
│   ├── ProductDetails.jsx # Single product detail page
│   ├── Cart.jsx           # Shopping cart
│   ├── Checkout.jsx       # Checkout flow
│   ├── Wishlist.jsx       # Wishlist page
│   ├── Login.jsx          # Login page
│   ├── Register.jsx       # Registration page
│   ├── Profile.jsx        # User profile page
│   ├── NotFound.jsx       # 404 page
│   └── index.js           # Pages exports
├── store/
│   ├── cartSlice.js       # Redux cart slice
│   ├── authSlice.js       # Redux auth slice
│   └── index.js           # Redux store setup
├── utils/
│   └── (utility functions)
├── context/
│   └── (context providers if needed)
├── App.jsx                # Main App component with routing
├── main.jsx               # Application entry point
└── index.css              # Tailwind CSS imports

```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Navigate to the project directory:

```bash
cd ecommerce-app
```

2. All dependencies should already be installed. If not:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will open automatically at `http://localhost:5173/`

### Demo Credentials

- **Email**: demo@example.com
- **Password**: password123

## 🔑 Key Features Explained

### 1. **Search & Filtering**

- Debounced search input prevents excessive API calls
- Filters stored in URL query parameters
- Category, price range, and sorting options
- Real-time product filtering

### 2. **State Management**

- **Redux Toolkit**: Manages cart and auth state
- **React Query**: Handles server state and caching
- **localStorage**: Persists cart, wishlist, and preferences

### 3. **Protected Routes**

- Checkout requires authentication
- Profile page is private
- Redirects unauthenticated users to login
- Auto-logout after 1 hour of inactivity

### 4. **API Integration**

- Centralized Axios instance with interceptors
- Request/response interceptors for auth tokens
- Error handling and retries
- React Query for caching and refetching

### 5. **Animations**

- Page transitions with Framer Motion
- Button hover/tap effects
- Add-to-cart animations
- Smooth scrollbar behavior

### 6. **Responsive Design**

- Mobile-first approach
- Tailwind CSS responsive utilities
- Responsive images and grids
- Touch-friendly buttons

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm build

# Preview production build
npm preview

# Run ESLint
npm run lint
```

## 🎨 Customization

### Theme Customization

Edit `tailwind.config.js` to customize:

- Color palette
- Spacing
- Animations
- Dark mode colors

### API Endpoint

Change the API base URL in `src/api/client.js`:

```javascript
const API_BASE_URL = "https://your-api.com/api";
```

### Add New Pages

1. Create component in `src/pages/`
2. Export from `src/pages/index.js`
3. Add route in `src/App.jsx`

## 🔒 Security Notes

This is a frontend demo application. For production:

- Implement proper backend authentication
- Use HTTPS
- Secure API endpoints with proper CORS
- Store sensitive data on backend, not localStorage
- Implement proper error handling
- Add input validation

## 🐛 Troubleshooting

### Port already in use

```bash
npm run dev -- --port 3000
```

### Clear cache

```bash
rm -rf node_modules package-lock.json
npm install
```

### Build issues

```bash
npm run build
```

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [React Query Docs](https://tanstack.com/query/latest)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and use this project as a learning resource or starting point for your own eCommerce application!

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
