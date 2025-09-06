// src/components/CourseView.tsx
import React, { useState } from "react";
import {
    FiBookOpen,
    FiClock,
    FiLayers,
    FiAward,
    FiTag,
    FiHash,
    FiCheckCircle,
} from "react-icons/fi";

export default function CourseView() {
    const [expanded, setExpanded] = useState(false);

    // Description with HTML
    const fullDescription = `
    <p>
      This course <strong>focuses on the scientific aspects of yoga</strong>, including physiology,
      biomechanics, and therapeutic applications. It equips students with a
      deep understanding of the discipline and its <em>real-world applications</em> in wellness and therapy.
    </p>
    <ul class="list-disc pl-6 mt-2">
      <li>Learn yoga physiology and biomechanics</li>
      <li>Explore traditional yoga philosophy</li>
      <li>Hands-on practice with guided sessions</li>
      <li>Therapeutic applications for health and wellness</li>
    </ul>
    <p class="mt-2">
      With <strong>case studies</strong> and practical learning, students can apply yoga
      effectively in diverse settings.
    </p>
  `;

    const shortDescription =
        "<p>Focuses on the scientific aspects of yoga, including physiology, biomechanics, and therapeutic applications...</p>";

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
            <div className="max-w-6xl mx-auto space-y-10">
                {/* Breadcrumb */}
                <nav className="text-sm text-gray-500 dark:text-gray-400">
                    <ol className="flex space-x-2">
                        <li>Home</li>
                        <li>/</li>
                        <li>Courses</li>
                        <li>/</li>
                        <li className="text-gray-900 dark:text-white font-medium">
                            B.Sc. in Yoga Science
                        </li>
                    </ol>
                </nav>

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            B.Sc. in Yoga Science
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Academic Degree • Beginner Level
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-4 py-2 text-sm font-medium bg-green-100 text-green-700 rounded-full dark:bg-green-800 dark:text-green-200">
                        <FiCheckCircle className="w-4 h-4" /> Active
                    </span>
                </div>

                {/* Image Preview */}
                <div className="w-full rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                    <img
                        src="https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg?cs=srgb&dl=pexels-chevanon-317155.jpg&fm=jpg"
                        alt="Course Preview"
                        className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Description with HTML + Show More / Less */}
                <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <FiBookOpen className="w-5 h-5 text-blue-500" />
                        Course Description
                    </h2>
                    <div
                        className="text-gray-600 dark:text-gray-300 leading-relaxed"
                        dangerouslySetInnerHTML={{
                            __html: expanded ? fullDescription : shortDescription,
                        }}
                    />
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="mt-3 text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                        {expanded ? "Show Less" : "Show More"}
                    </button>
                </div>

                {/* Course Info Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        {
                            icon: <FiBookOpen />,
                            label: "Course Name",
                            value: "B.Sc. in Yoga Science",
                        },
                        { icon: <FiLayers />, label: "Course Type", value: "Academic Degrees" },
                        { icon: <FiTag />, label: "Short Name", value: "B.Sc. in Yoga" },
                        { icon: <FiClock />, label: "Duration", value: "3 Years" },
                        { icon: <FiAward />, label: "Certification", value: "Degree" },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-5 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition"
                        >
                            <div className="flex items-center gap-3 mb-2 text-blue-600 dark:text-blue-400">
                                {item.icon}
                                <span className="font-semibold text-gray-700 dark:text-gray-300">
                                    {item.label}
                                </span>
                            </div>
                            <p className="text-gray-900 dark:text-white font-medium">
                                {item.value}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
