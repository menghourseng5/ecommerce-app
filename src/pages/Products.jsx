import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useProducts, useCategories } from "../api/queries";
import { Loader, GridSkeleton } from "../components/Loading";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useProducts();
  const { data: categories = [] } = useCategories();

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    minPrice: parseFloat(searchParams.get("minPrice")) || 0,
    maxPrice: parseFloat(searchParams.get("maxPrice")) || 1000,
    sort: searchParams.get("sort") || "popular",
  });

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (filters.search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(filters.search.toLowerCase()),
      );
    }

    if (filters.category) {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    filtered = filtered.filter(
      (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice,
    );

    // Sort
    if (filters.sort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.sort === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (filters.sort === "rating") {
      filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    return filtered;
  }, [products, filters]);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setSearchParams(newFilters);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-8">
        <SearchBar
          onSearch={(query) => handleFilterChange({ search: query })}
        />
      </div>

      <div className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-1 space-y-6"
          >
            <div>
              <h3 className="font-bold mb-3">Categories</h3>
              <select
                value={filters.category}
                onChange={(e) =>
                  handleFilterChange({ category: e.target.value })
                }
                className="w-full p-2 border border-gray-300 dark:border-slate-600 dark:bg-slate-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="font-bold mb-3">Price Range</h3>
              <div className="space-y-2">
                <input
                  type="number"
                  min="0"
                  placeholder="Min Price"
                  value={filters.minPrice}
                  onChange={(e) =>
                    handleFilterChange({
                      minPrice: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full p-2 border border-gray-300 dark:border-slate-600 dark:bg-slate-700 rounded"
                />
                <input
                  type="number"
                  max="1000"
                  placeholder="Max Price"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    handleFilterChange({
                      maxPrice: parseFloat(e.target.value) || 1000,
                    })
                  }
                  className="w-full p-2 border border-gray-300 dark:border-slate-600 dark:bg-slate-700 rounded"
                />
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-3">Sort By</h3>
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange({ sort: e.target.value })}
                className="w-full p-2 border border-gray-300 dark:border-slate-600 dark:bg-slate-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="popular">Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {isLoading ? (
              <GridSkeleton count={8} />
            ) : filteredProducts.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={() => navigate(`/product/${product.id}`)}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
