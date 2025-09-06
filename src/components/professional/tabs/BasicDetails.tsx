import React, { useState } from "react";
import {
  User,
  Mail,
  Smartphone,
  ShieldCheck,
  BadgeCheck,
  LogIn,
  X,
  Edit3,
} from "lucide-react";

export default function ProfessionalDetails() {
  const [status, setStatus] = useState("Active");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(status);

  const handleSave = () => {
    setStatus(selectedStatus);
    setIsModalOpen(false);
  };

  return (
    <div className="p-3 sm:p-6">
      <div className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-5 sm:p-8 border border-gray-200 dark:border-gray-700">
        {/* Heading */}
        <h2 className="text-xl sm:text-3xl font-bold text-black dark:text-white mb-5 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-500 dark:text-indigo-300" />
          Professional Basic Details
        </h2>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-gray-800 dark:text-gray-200">
          {/* Left Column */}
          <div className="space-y-3 sm:space-y-5">
            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
              <User className="w-5 h-5 text-indigo-500" />
              <span className="font-semibold">Username:</span> saurav
            </p>
            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base flex-wrap">
              <Mail className="w-5 h-5 text-indigo-500" />
              <span className="font-semibold">Email:</span>
              <a
                href="mailto:sauravchauhantech@gmail.com"
                className="text-blue-600 dark:text-blue-400 hover:underline ml-1 sm:ml-2 break-all"
              >
                sauravchauhantech@gmail.com
              </a>
            </p>

            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base flex-wrap">
              <BadgeCheck className="w-5 h-5 text-green-500" />
              <span className="font-semibold">Status:</span>
              <span
                className={`ml-2 px-2 py-1 text-xs sm:text-sm rounded-full shadow-sm transition
                  ${status === "Active" ? "bg-green-500/90 text-white" : ""}
                  ${status === "Pending" ? "bg-yellow-500/90 text-white" : ""}
                  ${status === "Suspended" ? "bg-red-500/90 text-white" : ""}
                  ${status === "Inactive" ? "bg-gray-500/90 text-white" : ""}
                `}
              >
                {status}
              </span>
              <button
                onClick={() => setIsModalOpen(true)}
                className="ml-1 sm:ml-2 text-gray-500 hover:text-indigo-600"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </p>

            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              <span className="font-semibold">Role:</span> Professional
            </p>
          </div>

          {/* Right Column */}
          <div className="space-y-3 sm:space-y-5">
            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
              <User className="w-5 h-5 text-indigo-500" />
              <span className="font-semibold">Name:</span> Saurav Chauhan
            </p>
            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base flex-wrap">
              <Smartphone className="w-5 h-5 text-indigo-500" />
              <span className="font-semibold">Mobile No:</span>
              <a
                href="tel:+918658658655"
                className="text-blue-600 dark:text-blue-400 hover:underline ml-1 sm:ml-2 break-all"
              >
                +91 8658658655
              </a>
            </p>
            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
              <LogIn className="w-5 h-5 text-orange-500" />
              <span className="font-semibold">Login:</span>
              <span className="bg-orange-500/90 text-white text-xs sm:text-sm px-2 py-1 rounded-full shadow-sm ml-2">
                Email
              </span>
            </p>
            <p className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
              <BadgeCheck className="w-5 h-5 text-teal-500" />
              <span className="font-semibold">Verified:</span>
              <span className="bg-teal-500/90 text-white text-xs sm:text-sm px-2 py-1 rounded-full shadow-sm ml-2">
                Verified
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-3 sm:p-0">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-sm sm:max-w-md p-4 sm:p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-red-500"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-lg sm:text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">
              Update Status
            </h3>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white text-sm sm:text-base"
            >
              <option>Active</option>
              <option>Pending</option>
              <option>Suspended</option>
              <option>Inactive</option>
            </select>

            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-400 w-full sm:w-auto"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 w-full sm:w-auto"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
