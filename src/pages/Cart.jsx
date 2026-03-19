import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { removeFromCart, updateCartItem, clearCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";
import { useToast } from "../hooks/useToast";

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { show: showToast } = useToast();
  const items = useSelector((state) => state.cart.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    showToast("Item removed from cart", "success");
  };

  const handleQuantityChange = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateCartItem({ id, quantity }));
    }
  };

  const handleClear = () => {
    dispatch(clearCart());
    showToast("Cart cleared", "success");
  };

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex flex-col items-center justify-center px-4"
      >
        <div className="text-center">
          <span className="text-6xl mb-4 block">🛒</span>
          <h1 className="text-3xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Add some items to get started!
          </p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600"
          >
            Continue Shopping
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
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg p-4 flex gap-4"
              >
                <div className="w-24 h-24 bg-gray-100 dark:bg-slate-600 rounded flex-shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain p-2"
                  />
                </div>

                <div className="flex-grow">
                  <h3 className="font-semibold line-clamp-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity - 1)
                      }
                      className="px-2 py-1 border border-gray-300 dark:border-slate-600 rounded hover:bg-gray-100 dark:hover:bg-slate-600"
                    >
                      −
                    </button>
                    <span className="px-3 py-1">{item.quantity}</span>
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity + 1)
                      }
                      className="px-2 py-1 border border-gray-300 dark:border-slate-600 rounded hover:bg-gray-100 dark:hover:bg-slate-600"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-red-500 hover:text-red-600 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg p-6 h-fit sticky top-20"
          >
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 dark:border-slate-600">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between text-2xl font-bold mb-6">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/checkout")}
              className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition"
            >
              Proceed to Checkout
            </motion.button>

            <button
              onClick={() => navigate("/products")}
              className="w-full mt-2 py-2 border border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-600 rounded-lg transition"
            >
              Continue Shopping
            </button>

            <button
              onClick={handleClear}
              className="w-full mt-2 py-2 text-red-500 hover:text-red-600 font-medium"
            >
              Clear Cart
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartPage;
