import { Suspense } from "react";
import { motion } from "framer-motion";

export const Skeleton = ({ width = "w-full", height = "h-4" }) => (
  <div
    className={`${width} ${height} bg-gray-200 dark:bg-slate-700 rounded animate-pulse`}
  />
);

export const ProductSkeleton = () => (
  <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4 space-y-4">
    <Skeleton height="h-48" />
    <Skeleton height="h-4" width="w-3/4" />
    <Skeleton height="h-3" width="w-1/2" />
    <Skeleton height="h-10" />
  </div>
);

export const GridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <ProductSkeleton key={i} />
    ))}
  </div>
);

export const Loader = ({ fullScreen = false }) => {
  const spinner = (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity }}
      className="w-12 h-12 border-4 border-blue-300 border-t-blue-500 rounded-full"
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm z-50">
        {spinner}
      </div>
    );
  }

  return <div className="flex justify-center items-center py-8">{spinner}</div>;
};

export const SuspenseFallback = ({ fullScreen = false }) => (
  <Suspended>
    <Loader fullScreen={fullScreen} />
  </Suspended>
);

const Suspended = ({ children }) => {
  return children;
};

export const ErrorBoundaryFallback = ({ error, resetErrorBoundary }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4">
    <div className="text-red-500 text-5xl mb-4">⚠️</div>
    <h2 className="text-2xl font-bold mb-2 text-red-600 dark:text-red-400">
      Something went wrong
    </h2>
    <p className="text-gray-600 dark:text-gray-400 mb-4 text-center">
      {error.message}
    </p>
    <button
      onClick={resetErrorBoundary}
      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
    >
      Try again
    </button>
  </div>
);
