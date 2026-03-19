import { memo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = memo(() => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-slate-800 dark:bg-slate-900 text-gray-300 mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="font-bold text-xl mb-4 text-white">ShopHub</h3>
            <p className="text-sm">
              Your one-stop shop for amazing products and deals.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-blue-400 transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-blue-400 transition">
                  Best Sellers
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Deals
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Follow Us</h4>
            <div className="flex gap-4">
              {["👍", "🐦", "📘", "📷"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-2xl hover:text-blue-400 transition"
                  aria-label="social"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {currentYear} ShopHub. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-200 transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-200 transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
