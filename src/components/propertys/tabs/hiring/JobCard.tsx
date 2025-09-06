import { FiEdit2, FiTrash2, FiStar, FiAward } from "react-icons/fi";

export default function JobCard({ job, onEdit, onDelete }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-xl hover:-translate-y-1 transition transform p-6 rounded-2xl flex flex-col relative">
      {/* Header */}
      <div className="pb-4 mb-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-semibold text-blue-700 dark:text-blue-400">
          {job.title}
        </h2>
        <p className="text-sm mt-2 font-medium text-gray-500 dark:text-gray-400 flex gap-2 flex-wrap">
          <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-md text-xs font-semibold">
            {job.jobType}
          </span>
          <span className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-md text-xs font-semibold">
            {job.experience}
          </span>
        </p>
      </div>

      {/* Description */}
      <div
        className="text-gray-700 dark:text-gray-300 text-sm mb-5 leading-relaxed flex-1"
        dangerouslySetInnerHTML={{ __html: job.jobDescription }}
      />

      {/* Skills */}
      <div className="mb-4">
        <strong className="block text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
          <FiStar className="text-blue-500" /> Skills
        </strong>
        <div className="flex flex-wrap gap-2">
          {job.skills.map((s, i) => (
            <span
              key={i}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Qualifications */}
      <div className="mb-4">
        <strong className="block text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
          <FiAward className="text-green-500" /> Qualifications
        </strong>
        <div className="flex flex-wrap gap-2">
          {job.qualifications.map((q, i) => (
            <span
              key={i}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow"
            >
              {q}
            </span>
          ))}
        </div>
      </div>

      {/* Dates & Salary */}
      <div className="text-sm text-gray-700 dark:text-gray-300 mb-5">
        <p className="mb-1">
          <strong className="text-gray-900 dark:text-gray-100">Start:</strong>{" "}
          {job.startDate}{" "}
          <strong className="ml-2 text-gray-900 dark:text-gray-100">End:</strong>{" "}
          {job.endDate}
        </p>
        <p>
          <strong className="text-gray-900 dark:text-gray-100">Salary:</strong>{" "}
          {job.currency} {job.salary}
        </p>
      </div>

      {/* Actions (sticky at bottom) */}
      <div className="flex gap-3 mt-auto">
        <button
          onClick={() => onEdit(job)}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg flex-1 shadow-md transition"
        >
          <FiEdit2 className="text-lg" /> Edit
        </button>
        <button
          onClick={onDelete}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded-lg flex-1 shadow-md transition"
        >
          <FiTrash2 className="text-lg" /> Delete
        </button>
      </div>
    </div>
  );
}
