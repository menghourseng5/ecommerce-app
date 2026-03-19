import { memo } from "react";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";

const ProductCard = memo(({ product, onClick }) => {
  const [wishlist, setWishlist] = useLocalStorage("wishlist", []);
  const dispatch = useDispatch();
  const { show: showToast } = useToast();
  const isInWishlist = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ ...product, quantity: 1 }));
    showToast("Added to cart!", "success");
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    if (isInWishlist) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
      showToast("Removed from wishlist", "success");
    } else {
      setWishlist([...wishlist, product]);
      showToast("Added to wishlist!", "success");
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg shadow hover:shadow-xl transition cursor-pointer overflow-hidden h-full flex flex-col"
    >
      {/* Image Container */}
      <div className="relative w-full h-48 bg-gray-100 dark:bg-slate-600 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4 hover:scale-110 transition"
          loading="lazy"
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWishlist}
          className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white dark:bg-slate-700/80 dark:hover:bg-slate-600"
        >
          <span className="text-lg">{isInWishlist ? "❤️" : "🤍"}</span>
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-semibold text-sm line-clamp-2 mb-1 hover:text-blue-500">
          {product.title}
        </h3>

        {product.category && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 capitalize">
            {product.category}
          </p>
        )}

        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            <span className="text-yellow-500">⭐</span>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>
        )}

        <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-3 mt-auto">
          ${product.price.toFixed(2)}
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium transition"
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
});

ProductCard.displayName = "ProductCard";

export default ProductCard;
