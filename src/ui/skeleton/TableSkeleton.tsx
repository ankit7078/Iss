import Skeleton from "react-loading-skeleton";

export default function TableSkeleton() {
  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
        <Skeleton width={60} height={16} />
        <span>/</span>
        <Skeleton width={80} height={16} />
        <span>/</span>
        <Skeleton width={100} height={16} />
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl p-4 flex items-center space-x-4 shadow"
          >
            <Skeleton circle width={40} height={40} />
            <div className="flex-1 space-y-2">
              <Skeleton width={80} height={14} />
              <Skeleton width={40} height={18} />
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="grid grid-cols-6 gap-4 p-4 items-center border-b border-gray-200 dark:border-gray-600 last:border-0"
          >
            <Skeleton width={20} height={14} /> {/* ID */}
            <Skeleton width={100} height={14} /> {/* Name */}
            <Skeleton width={160} height={14} /> {/* Email */}
            <Skeleton width={120} height={14} /> {/* Role */}
            <Skeleton width={60} height={20} /> {/* Status */}
            <div className="flex space-x-2">
              <Skeleton width={32} height={32} circle /> {/* Action Btns */}
              <Skeleton width={32} height={32} circle />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
