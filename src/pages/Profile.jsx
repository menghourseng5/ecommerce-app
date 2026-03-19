import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { logout, updateProfile } from "../store/authSlice";
import { useToast } from "../hooks/useToast";
import { useState } from "react";

const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { show: showToast } = useToast();
  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center px-4"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Please login first</h1>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600"
          >
            Go to Login
          </button>
        </div>
      </motion.div>
    );
  }

  const handleLogout = () => {
    dispatch(logout());
    showToast("Logged out successfully!", "success");
    setTimeout(() => navigate("/"), 1000);
  };

  const handleSaveProfile = () => {
    dispatch(updateProfile(formData));
    setIsEditing(false);
    showToast("Profile updated successfully!", "success");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col"
    >
      <div className="flex-grow max-w-4xl mx-auto w-full px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">My Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-1 bg-white dark:bg-slate-700 rounded-lg p-6 text-center"
          >
            <div className="text-6xl mb-4">👤</div>
            <h2 className="text-2xl font-bold mb-2">{user?.name || "User"}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {user?.email}
            </p>

            <div className="space-y-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded transition"
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </button>
              <button
                onClick={handleLogout}
                className="w-full py-2 border border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium rounded transition"
              >
                Logout
              </button>
            </div>
          </motion.div>

          {/* Profile Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-2 bg-white dark:bg-slate-700 rounded-lg p-6 space-y-6"
          >
            {isEditing ? (
              <>
                <h2 className="text-2xl font-bold">Edit Profile</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 dark:bg-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 dark:bg-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    onClick={handleSaveProfile}
                    className="w-full py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded transition"
                  >
                    Save Changes
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold">Account Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">
                      Name
                    </label>
                    <p className="text-lg font-semibold">{formData.name}</p>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">
                      Email
                    </label>
                    <p className="text-lg font-semibold">{formData.email}</p>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">
                      Member Since
                    </label>
                    <p className="text-lg font-semibold">
                      {new Date().toLocaleDateString()}
                    </p>
                  </div>

                  <div className="pt-4">
                    <h3 className="font-semibold mb-2">Quick Links</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => navigate("/cart")}
                        className="block text-blue-500 hover:text-blue-600 font-medium"
                      >
                        View Cart
                      </button>
                      <button
                        onClick={() => navigate("/wishlist")}
                        className="block text-blue-500 hover:text-blue-600 font-medium"
                      >
                        View Wishlist
                      </button>
                      <button
                        onClick={() => navigate("/products")}
                        className="block text-blue-500 hover:text-blue-600 font-medium"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;
