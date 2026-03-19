import { memo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../hooks/useTheme";

const Navbar = memo(() => {
  const cartItems = useSelector((state) => state.cart.items);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const { isDark, toggle: toggleTheme } = useTheme();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/wishlist", label: "Wishlist" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-40"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 dark:text-blue-400"
        >
          ShopHub
        </Link>

        {/* Center Navigation */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Search Icon */}
          <Link
            to="/products"
            className="text-xl hover:text-blue-600 transition"
          >
            🔍
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="text-xl hover:text-blue-600 transition"
          >
            {isDark ? "☀️" : "🌙"}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-xl hover:text-blue-600 transition"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth/Profile */}
          {isAuthenticated ? (
            <Link
              to="/profile"
              className="text-xl hover:text-blue-600 transition"
              title={user?.email}
            >
              👤
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
});

Navbar.displayName = "Navbar";

export default Navbar;
