import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useProductById } from "../api/queries";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useToast } from "../hooks/useToast";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Loader } from "../components/Loading";
import { useState } from "react";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading } = useProductById(parseInt(id));
  const dispatch = useDispatch();
  const { show: showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useLocalStorage("wishlist", []);
  const isInWishlist =
    product && wishlist.some((item) => item.id === product.id);

  if (isLoading) return <Loader fullScreen />;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product not found</h1>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
    showToast(`Added ${quantity} item(s) to cart!`, "success");
  };

  const handleWishlist = () => {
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col"
    >
      <div className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-500 hover:text-blue-600 font-medium"
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-100 dark:bg-slate-700 rounded-lg p-8 flex items-center justify-center"
          >
            <img
              src={product.image}
              alt={product.title}
              className="max-w-full h-auto max-h-96"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 uppercase">
                {product.category}
              </p>
              <h1 className="text-4xl font-bold mt-2">{product.title}</h1>
            </div>

            {product.rating && (
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-2xl">⭐</span>
                <span className="text-lg font-semibold">
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>
            )}

            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              ${product.price.toFixed(2)}
            </div>

            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="font-semibold">Quantity:</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 border border-gray-300 dark:border-slate-600 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
                  >
                    −
                  </button>
                  <span className="px-4 py-1 border border-gray-300 dark:border-slate-600 rounded">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 border border-gray-300 dark:border-slate-600 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
                  >
                    +
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg rounded-lg transition"
              >
                Add to Cart
              </motion.button>

              <button
                onClick={handleWishlist}
                className={`w-full py-3 font-bold text-lg rounded-lg transition ${
                  isInWishlist
                    ? "bg-red-100 dark:bg-red-900/30 text-red-600"
                    : "bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600"
                }`}
              >
                {isInWishlist ? "❤️ In Wishlist" : "🤍 Add to Wishlist"}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
