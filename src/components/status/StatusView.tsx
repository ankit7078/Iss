import { useState } from "react";
import { ArrowLeft, Tag, User, FileText } from "lucide-react";

export default function StatusView() {
  const description =
    "This is a sample description that contains more than twenty words just to LOREMASDFJLKLKLKLKLKLKLKLK MN SDLFN KSDFDSFK demonstrate how the text will be truncated initially and then expanded when the user clicks on the Read More button.description that contains more than twenty words just to LOREMASDFJLKLKLKLKLKLKLKLK MN SDLFN KSDFDSFK demonstrate how the text will be truncated initially and then expanded when the user clicks on the Read More button.";

  const [showFull, setShowFull] = useState(false);

  const words = description.split(" ");
  const shortDescription = words.slice(0, 50).join(" ") + (words.length > 50 ? "..." : "");

  const data = [
    {
      label: "name",
      value: "Uncategorized",
      icon: <Tag className="w-4 h-4 text-blue-500" />,
      color: "blue",
    },
    {
      label: "parent_status",
      value: "User",
      icon: <User className="w-4 h-4 text-green-500" />,
      color: "green",
    },
    {
      label: "description",
      value: showFull ? description : shortDescription,
      icon: <FileText className="w-4 h-4 text-gray-500" />,
      color: "gray",
      isDescription: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 transition-colors duration-300">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">
            View Status
          </h2>
          <nav className="text-sm text-gray-500 dark:text-gray-400 flex flex-wrap gap-1 sm:gap-2">
            <ol className="flex flex-wrap gap-1 sm:gap-2">
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  Dashboard
                </a>
              </li>
              <li className="text-gray-400">›</li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  Status
                </a>
              </li>
              <li className="text-gray-400">›</li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  View
                </a>
              </li>
              <li className="text-gray-400">›</li>
              <li className="text-gray-800 dark:text-gray-200 font-medium">Uncategorized</li>
            </ol>
          </nav>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 sm:px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all text-sm sm:text-base">
          <ArrowLeft size={16} className="sm:w-5 sm:h-5" />
          Back
        </button>
      </div>

      {/* Table for Desktop */}
      <div className="hidden sm:block bg-white dark:bg-gray-800 shadow-xl rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors mb-6">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm sm:text-base">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-200 w-1/4 uppercase tracking-wide">
                  Field
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wide">
                  Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {data.map((item) => (
                <tr key={item.label} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-200 flex items-center gap-2">
                    {item.icon} {item.label}
                  </td>
                  <td className="px-6 py-4">
                    {item.isDescription ? (
                      <span className="inline-block text-sm text-gray-700 dark:text-gray-300 rounded-lg px-3 py-2">
                        {item.value}
                        {words.length > 20 && (
                          <button
                            onClick={() => setShowFull(!showFull)}
                            className="ml-2 text-blue-600 dark:text-blue-400 text-sm font-medium"
                          >
                            {showFull ? "Read Less" : "Read More"}
                          </button>
                        )}
                      </span>
                    ) : (
                      <span
                        className={`inline-block px-3 py-1 text-sm rounded-full ${
                          item.color === "blue"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        }`}
                      >
                        {item.value}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Card layout for Mobile */}
      <div className="sm:hidden space-y-4">
        {data.map((item) => (
          <div
            key={item.label}
            className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow border border-gray-200 dark:border-gray-700 transition-colors"
          >
            <div className="flex items-center gap-2 font-medium text-gray-800 dark:text-gray-200 mb-2">
              {item.icon} {item.label}
            </div>
            <div className="text-gray-700 dark:text-gray-300 text-sm">
              {item.value}
              {item.isDescription && words.length > 20 && (
                <button
                  onClick={() => setShowFull(!showFull)}
                  className="ml-2 text-blue-600 dark:text-blue-400 text-sm font-medium"
                >
                  {showFull ? "Read Less" : "Read More"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
