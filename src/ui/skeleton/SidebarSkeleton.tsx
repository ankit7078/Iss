import Skeleton from "react-loading-skeleton";

export default function SidebarSkeleton() {
  return (
    <div className="hidden lg:flex fixed inset-y-0 left-0 h-screen w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 flex-col p-4 z-40">
      {/* Logo */}
      <div className="flex items-center space-x-2 mb-6">
        <Skeleton circle width={40} height={40} />
        <Skeleton width={100} height={20} />
      </div>

      {/* Nav Items */}
      <div className="flex-1 space-y-4">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="flex items-center space-x-3">
            <Skeleton circle width={24} height={24} />
            <Skeleton width={100} height={16} />
          </div>
        ))}
      </div>

      {/* Bottom User Section */}
      <div className="mt-auto flex items-center space-x-3">
        <Skeleton circle width={36} height={36} />
        <Skeleton width={80} height={16} />
      </div>
    </div>
  );
}
