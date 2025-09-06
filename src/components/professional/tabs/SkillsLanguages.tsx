import React from "react";
import { Star, Languages } from "lucide-react"; // icons

interface SectionProps {
  title: string;
  items: string[];
  icon?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, items, icon }) => {
  return (
    <div>
      {/* Outer Heading */}
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
        {title}
      </h1>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-300 dark:border-gray-700 mb-8 overflow-hidden">
        {/* Card Title */}
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
          <div className="p-2 bg-gray-200 dark:bg-gray-800 rounded-lg flex items-center justify-center">
            {icon}
          </div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h2>
        </div>

        {/* Items */}
        <div className="px-4 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {items.map((item, index) => (
            <span
              key={index}
              className="bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white text-sm sm:text-base font-medium px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 text-center"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function ProfileDetails() {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 m-3 py-8 px-4 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 sm:px-6 md:px-10 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Skills Section */}
        <Section
          title="Skills"
          items={[
            "Yoga",
            "Meditation",
            "Breathing Techniques",
            "Mindfulness",
            "Flexibility",
            "Stress Relief",
          ]}
          icon={
            <Star className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900 dark:text-white" />
          }
        />

        {/* Languages Section */}
        <Section
          title="Languages"
          items={["English", "Hindi", "Sanskrit", "French"]}
          icon={
            <Languages className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900 dark:text-white" />
          }
        />
      </div>
    </div>
  );
}
