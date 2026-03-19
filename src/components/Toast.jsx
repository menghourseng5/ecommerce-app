import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";

export const Toast = () => {
  const [toasts, setToasts] = useState([]);

  const handleToast = useCallback((event) => {
    const { message, type = "success", duration = 3000 } = event.detail;
    const id = Date.now();

    setToasts((prev) => [...prev, { id, message, type }]);

    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);

    return () => clearTimeout(timer);
  }, []);

  useState(() => {
    window.addEventListener("toast", handleToast);
    return () => window.removeEventListener("toast", handleToast);
  });

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 sm:top-20">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`px-4 py-3 rounded-lg text-white backdrop-blur-md ${
              toast.type === "success"
                ? "bg-green-500/90"
                : toast.type === "error"
                  ? "bg-red-500/90"
                  : "bg-blue-500/90"
            }`}
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
