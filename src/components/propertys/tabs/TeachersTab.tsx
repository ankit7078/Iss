import { useState } from "react";
import { UserX, Image as ImageIcon } from "lucide-react";

// Reusable Input Styles
const inputClass =
  "w-full border rounded-lg px-3 py-2 " +
  "text-gray-900 dark:text-gray-100 " +
  "placeholder-gray-400 dark:placeholder-gray-500 " +
  "dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500";

const selectClass =
  "w-full border rounded-lg px-3 py-2 " +
  "text-gray-900 dark:text-gray-100 " +
  "placeholder-gray-400 dark:placeholder-gray-500 " +
  "dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500";

// Add Teacher Form
function AddTeacherForm({ onBack }: { onBack: () => void }) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 max-w-full sm:max-w-3xl lg:max-w-4xl mx-auto mt-6 transition-colors duration-300">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6 text-center sm:text-left">
        Add Teacher
      </h2>

      <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Teacher Name */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">
            Teacher Name
          </label>
          <input type="text" placeholder="Enter teacher name" className={inputClass} />
        </div>

        {/* Designation */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">
            Designation
          </label>
          <input type="text" placeholder="Enter designation" className={inputClass} />
        </div>

        {/* Experience */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">
            Experience
          </label>
          <input type="number" placeholder="Enter experience value" className={inputClass} />
        </div>

        {/* Experience Type */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">
            Experience Type
          </label>
          <select className={selectClass}>
            <option value="">--select type--</option>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>

        {/* Upload Profile */}
        <div className="col-span-1 sm:col-span-2">
          <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">
            Profile Picture
          </label>
          <label className="flex flex-col items-center justify-center w-full h-40 sm:h-48 lg:h-56 border border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            {preview ? (
              <img src={preview} alt="Preview" className="h-full object-contain rounded-lg" />
            ) : (
              <div className="flex flex-col items-center justify-center py-6">
                <ImageIcon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
                <p className="text-gray-500 dark:text-gray-300 mt-2 text-xs sm:text-sm">
                  Click to upload profile picture
                </p>
              </div>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </label>
        </div>

        {/* Buttons */}
        <div className="col-span-1 sm:col-span-2 flex flex-col sm:flex-row justify-between gap-3 mt-6">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto px-5 py-2 rounded-lg border dark:border-gray-600 dark:text-gray-200 
                       hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition"
          >
            Save Teacher
          </button>
        </div>
      </form>
    </section>
  );
}

// Main Component
export default function TeacherTabNoData() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      {showForm ? (
        <AddTeacherForm onBack={() => setShowForm(false)} />
      ) : (
        <section className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 max-w-full sm:max-w-3xl lg:max-w-4xl mx-auto transition-colors duration-300">
          <div className="flex flex-col items-center justify-center py-10 sm:py-12 text-center">
            <h3 className="mt-4 text-base sm:text-lg lg:text-xl font-semibold text-gray-800 dark:text-gray-200">
              No Teacher Data Found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm sm:text-base">
              You haven’t added any teachers yet. Click below to get started.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition w-full sm:w-auto"
            >
              Add Teacher
            </button>
          </div>
        </section>
      )}
    </>
  );
}
