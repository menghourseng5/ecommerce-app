import { useLocalStorage } from "../hooks/useLocalStorage";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const WishlistPage = () => {
  const [wishlist, setWishlist] = useLocalStorage("wishlist", []);
  const navigate = useNavigate();

  const handleRemove = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  if (wishlist.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex flex-col items-center justify-center px-4"
      >
        <div className="text-center">
          <span className="text-6xl mb-4 block">🤍</span>
          <h1 className="text-3xl font-bold mb-2">Your wishlist is empty</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Save items to your wishlist to view them later!
          </p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600"
          >
            Start Shopping
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col"
    >
      <div className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">My Wishlist</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg shadow hover:shadow-xl transition overflow-hidden flex flex-col"
            >
              <div className="w-full h-48 bg-gray-100 dark:bg-slate-600 overflow-hidden flex items-center justify-center p-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="p-4 flex-grow flex flex-col">
                <h3 className="font-semibold text-sm line-clamp-2 mb-2">
                  {item.title}
                </h3>

                <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-4 mt-auto">
                  ${item.price.toFixed(2)}
                </p>

                <div className="space-y-2">
                  <button
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium transition"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="w-full py-2 border border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded font-medium transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WishlistPage;
