import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react"; // Import icons

const experiences = [
  {
    id: 1,
    company: "Parmarth Niketan",
    role: "Web Developer",
    duration: "January 2025 to Present",
    location: "Kerala",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Example.jpg",
  },
];

export default function Experience() {
  return (
    <div className="p-3 sm:p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-5 sm:p-8 border border-gray-200 dark:border-gray-700">
        {/* Title with Icon */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full">
            <Briefcase className="w-6 h-6 text-gray-800 dark:text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Experience
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="space-y-4 sm:space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-all duration-300"
            >
              {/* Logo */}
              <img
                src={exp.logo}
                alt={exp.company}
                className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-full border border-gray-300 dark:border-gray-600 shadow-sm"
              />

              {/* Details */}
              <div className="flex-1 flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-4">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {exp.company}
                  </h3>
                  <p className="text-sm sm:text-base text-indigo-600 dark:text-indigo-400 font-medium mb-2 sm:mb-3">
                    {exp.role}
                  </p>

                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 mb-1 flex-wrap">
                    <Calendar className="w-4 h-4" />
                    <span>
                      <strong>Duration:</strong> {exp.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 flex-wrap">
                    <MapPin className="w-4 h-4" />
                    <span>
                      <strong>Location:</strong> {exp.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
