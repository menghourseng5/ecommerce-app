import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useProducts } from "../api/queries";
import { Loader, GridSkeleton } from "../components/Loading";
import ProductCard from "../components/ProductCard";

const Banner = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 text-center"
  >
    <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to ShopHub</h1>
    <p className="text-xl md:text-2xl mb-6">
      Discover amazing products and great deals
    </p>
    <button className="px-6 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
      Shop Now
    </button>
  </motion.div>
);

const HomePage = () => {
  const { data: products, isLoading } = useProducts();
  const navigate = useNavigate();
  const featuredProducts = products?.slice(0, 8) || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Banner />

      <div className="flex-grow max-w-7xl mx-auto w-full px-4 py-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          Featured Products
        </h2>

        {isLoading ? (
          <GridSkeleton count={8} />
        ) : featuredProducts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <ProductCard
                  product={product}
                  onClick={() => navigate(`/product/${product.id}`)}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No products available</p>
          </div>
        )}

        <div className="text-center mt-12">
          <button
            onClick={() => navigate("/products")}
            className="px-8 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition"
          >
            View All Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
