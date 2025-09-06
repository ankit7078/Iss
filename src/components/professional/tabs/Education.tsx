import React from "react";
import { GraduationCap, CalendarDays, School } from "lucide-react"; // icons

const education = [
  {
    id: 1,
    degree: "High School",
    institute: "Yoga Samadhi",
    duration: "July 2018 to Present",
  },
  {
    id: 2,
    degree: "Bachelor of Technology",
    institute: "Tech University",
    duration: "Aug 2019 – May 2023",
  },
];

export default function Education() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 flex justify-center border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg m-3 sm:m-6">
      <div className="w-full max-w-4xl p-4 sm:p-6 relative">
        {/* Title with Icon */}
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-600 dark:text-indigo-300" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            Education
          </h2>
        </div>

        {/* Education List */}
        <div className="space-y-6 sm:space-y-10">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon badge */}
              <div className="p-3 sm:p-4 bg-indigo-100 dark:bg-indigo-900 rounded-xl shadow-sm flex-shrink-0">
                <School className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 dark:text-indigo-300" />
              </div>

              {/* Details */}
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {edu.degree}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mt-1">
                  <span className="font-semibold">Institute:</span> {edu.institute}
                </p>
                <p className="flex items-center gap-2 text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2 flex-wrap">
                  <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500 dark:text-indigo-300" />
                  <span className="italic">{edu.duration}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
