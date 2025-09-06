import { useState } from "react";
import { HiChevronDown } from "react-icons/hi";

export default function BlogDetails() {
    // Blog description as HTML string
    const descriptionHTML = `
    <p>
      Dhyana Yoga, often referred to as the practice of meditation,
      helps calm the mind, increase focus, and connect with your inner
      self. It is one of the most powerful tools for spiritual and
      personal growth.
    </p>
    <p>
      In this blog, we’ll explore the <strong>benefits of Dhyana</strong>,
      step-by-step practices, and how you can include it in your daily
      life for overall well-being.
    </p>
    <h3>Key Benefits of Dhyana Yoga:</h3>
    <ul>
      <li>Improves concentration and mental clarity</li>
      <li>Reduces stress and anxiety</li>
      <li>Promotes emotional balance</li>
      <li>Enhances self-awareness</li>
    </ul>
    <p>
      Practicing Dhyana regularly can bring peace, balance, and
      mindfulness into your life, helping you lead with clarity and
      purpose.
    </p>
    <p>
      <em>Tip:</em> Start with 5 minutes daily, then gradually
      increase your practice.
    </p>
  `;

    const [expanded, setExpanded] = useState(false);

    // Function to get first N words but keep HTML safe
    const getPreviewHTML = (html, wordLimit) => {
        const tempEl = document.createElement("div");
        tempEl.innerHTML = html;
        const text = tempEl.textContent || tempEl.innerText || "";
        const words = text.split(" ").slice(0, wordLimit).join(" ") + "...";
        return `<p>${words}</p>`;
    };

    const previewHTML = getPreviewHTML(descriptionHTML, 50);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 transition-colors duration-300">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Breadcrumb */}
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-2">
                    <a href="/dashboard" className="hover:underline">
                        Dashboard
                    </a>
                    <span>/</span>
                    <span className="text-gray-700 dark:text-gray-300">View Blog</span>
                </div>

                {/* Blog Header */}
                <div className="overflow-hidden rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <img
                        src="https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg"
                        alt="Blog Cover"
                        className="w-full h-[400px] object-cover"
                    />
                    <div className="p-6">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Dhyana Yoga – The Ultimate Guide To Dhyana Benefits
                        </h1>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                                Author: Prerna
                            </span>
                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                                Status: Active
                            </span>
                            <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                                Created: July 1, 2025 at 9:49 PM
                            </span>
                        </div>
                    </div>
                </div>

                {/* Blog Description */}
                <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Blog Description
                    </h2>

                    {/* Show preview or full content */}
                    <div
                        className="prose dark:prose-invert text-gray-900 dark:text-white max-w-none"
                        dangerouslySetInnerHTML={{
                            __html: expanded ? descriptionHTML : previewHTML,
                        }}
                    />

                    {/* Toggle Button */}
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="mt-4 flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                        {expanded ? "Read Less" : "Read More"}
                        <HiChevronDown
                            className={`w-4 h-4 transform transition-transform ${expanded ? "rotate-180" : ""
                                }`}
                        />
                    </button>
                </div>

                {/* Tags & Categories */}
                <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Tags */}
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
                                <svg
                                    className="w-5 h-5 text-blue-500"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M7 7h.01M4 4h16v16H4V4z"
                                    />
                                </svg>
                                Tags
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {["Yoga", "Meditation", "Mindfulness"].map((tag, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 text-sm font-medium rounded-full 
                      bg-gray-100 text-gray-700 
                      dark:bg-gray-700 dark:text-gray-300
                      hover:bg-blue-100 hover:text-blue-700 
                      dark:hover:bg-blue-900 dark:hover:text-blue-200
                      transition-colors cursor-pointer"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Categories */}
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
                                <svg
                                    className="w-5 h-5 text-green-500"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 7h18M3 12h18M3 17h18"
                                    />
                                </svg>
                                Categories
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {["Wellness", "Spirituality", "Lifestyle"].map((cat, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 text-sm font-medium rounded-full 
                      bg-gray-100 text-gray-700 
                      dark:bg-gray-700 dark:text-gray-300
                      hover:bg-green-100 hover:text-green-700 
                      dark:hover:bg-green-900 dark:hover:text-green-200
                      transition-colors cursor-pointer"
                                    >
                                        {cat}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
