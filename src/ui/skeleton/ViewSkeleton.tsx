import Skeleton from "react-loading-skeleton";

export default function ViewSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Skeleton width={200} height={30} /> {/* Professional */}
        <Skeleton width={300} height={20} /> {/* Breadcrumb */}
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl p-6 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Skeleton circle width={80} height={80} /> {/* Profile Pic */}
          <div>
            <Skeleton width={180} height={20} /> {/* Name */}
            <Skeleton width={250} height={15} /> {/* Bio */}
            <div className="flex space-x-4 mt-2">
              <Skeleton width={50} height={15} /> {/* Skills */}
              <Skeleton width={70} height={15} /> {/* Languages */}
            </div>
          </div>
        </div>
        <Skeleton width={100} height={40} borderRadius={8} />{" "}
        {/* View CV button */}
      </div>

      {/* Tabs */}
      <div className="flex space-x-6 border-b border-gray-200 dark:border-gray-600 pb-2">
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <Skeleton key={i} width={100} height={25} />
          ))}
      </div>

      {/* Basic Details Card */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl p-6">
        <Skeleton width={250} height={25} /> {/* Section Title */}
        <div className="grid grid-cols-2 gap-6 mt-4">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="flex flex-col space-y-1">
                <Skeleton width={100} height={15} /> {/* Label */}
                <Skeleton width={180} height={20} /> {/* Value */}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
