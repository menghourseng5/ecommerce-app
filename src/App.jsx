import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Toast } from "./components";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import {
  HomePage,
  ProductsPage,
  ProductDetails,
  CartPage,
  CheckoutPage,
  WishlistPage,
  LoginPage,
  RegisterPage,
  ProfilePage,
  NotFoundPage,
} from "./pages";
import { logout } from "./store/authSlice";

// Protected Route Component
function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AppContent() {
  const dispatch = useDispatch();

  // Check for token expiry every minute
  useEffect(() => {
    const checkTokenExpiry = () => {
      const loginTime = localStorage.getItem("login_time");
      if (loginTime) {
        const now = Date.now();
        const loginAge = now - parseInt(loginTime);
        const hour = 1000 * 60 * 60;

        if (loginAge > hour) {
          dispatch(logout());
        }
      }
    };

    const interval = setInterval(checkTokenExpiry, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Toast />

      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route path="/cart" element={<CartPage />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
