import React, { useState } from "react";

interface CategoryProps {
  title: string;
  parent?: string;
  description?: string;
  image?: string;
  logo?: string;
}

export default function CategoryView({
  title = "Uncategorized",
  parent = "Uncategorized",
  description = "No description available.",
  image,
  logo = "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg", // default logo
}: CategoryProps) {
  const [showMore, setShowMore] = useState(false);

  // Limit description to 50 words
  const words = description.split(" ");
  const shortDescription =
    words.length > 50 ? words.slice(0, 50).join(" ") + "..." : description;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 flex justify-center">
      <div className="w-full ">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 sm:mb-6">
          View Category
        </h1>

        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
          {/* Banner with overlay */}
          <div
            className="relative w-full h-40 sm:h-64 bg-gray-300 dark:bg-gray-700 bg-center bg-cover"
            style={{
              backgroundImage: `url(${
                image ||
                "https://www.shutterstock.com/image-photo/traveler-woman-arms-raised-triumph-260nw-2457990309.jpg"
              })`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
          </div>

          {/* Floating Logo & Title */}
          <div className="relative px-4 sm:px-6 -mt-10 flex flex-col sm:flex-row items-center sm:items-end gap-3 sm:gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white dark:bg-gray-900 p-2 shadow-lg border border-gray-200 flex items-center justify-center">
              <img
                src={logo}
                alt="Category Logo"
                className="w-10 h-10 sm:w-14 sm:h-14 object-contain"
              />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 text-center sm:text-left">
              {title}
            </h2>
          </div>

          {/* Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-6">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3 sm:p-4 shadow-sm">
              <h2 className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase">
                Category
              </h2>
              <p className="text-base sm:text-lg font-medium text-gray-900 dark:text-gray-100">
                {title}
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3 sm:p-4 shadow-sm">
              <h2 className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase">
                Parent Category
              </h2>
              <p className="text-base sm:text-lg font-medium text-gray-900 dark:text-gray-100">
                {parent}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2 sm:mb-3">
              Category Description
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              {showMore ? description : shortDescription}
            </p>
            {words.length > 50 && (
              <button
                onClick={() => setShowMore(!showMore)}
                className="mt-2 sm:mt-3 inline-block text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                {showMore ? "Show less" : "Show more"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
