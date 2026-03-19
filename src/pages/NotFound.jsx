import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center px-4"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-8xl mb-6"
        >
          🔍
        </motion.div>
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-2xl text-gray-600 dark:text-gray-400 mb-4">
          Page Not Found
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Sorry, the page you're looking for doesn't exist.
        </p>

        <div className="space-x-4">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition"
          >
            Go Home
          </button>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 border-2 border-blue-500 text-blue-500 font-bold rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition"
          >
            Shop Products
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default NotFoundPage;
