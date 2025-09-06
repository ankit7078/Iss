import Skeleton from "react-loading-skeleton";

export default function DashboardSkeleton() {
  return (
    <div className="p-4 space-y-6">
      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl p-4 shadow"
          >
            <div className="flex flex-col space-y-2">
              <Skeleton width={80} height={14} />
              <Skeleton width={60} height={24} />
              <Skeleton width={100} height={12} />
            </div>
          </div>
        ))}
      </div>

      {/* Tabbed Section */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl p-6 shadow">
        {/* Tabs */}
        <div className="flex space-x-4 mb-4 text-gray-600 dark:text-gray-400">
          <Skeleton width={100} height={20} />
          <Skeleton width={100} height={20} />
          <Skeleton width={120} height={20} />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lead Distribution */}
          <div className="flex flex-col items-center space-y-4">
            <div className="space-y-2 w-full">
              <Skeleton width="40%" height={16} />
              <Skeleton width="30%" height={14} />
              <Skeleton width="35%" height={14} />
              <Skeleton width="25%" height={14} />
            </div>
            <Skeleton circle width={120} height={120} />
          </div>

          {/* Lead Sources */}
          <div className="space-y-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center space-x-4">
                <Skeleton width={80} height={14} />
                <Skeleton className="flex-1" height={14} />
                <Skeleton width={40} height={14} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
