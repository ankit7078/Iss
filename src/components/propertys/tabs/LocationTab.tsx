import { useState } from "react";
import { Pencil, Check } from "lucide-react";

export default function LocationForm() {
  const [formData, setFormData] = useState({
    address: "Swami Swatantranand Ashram, Next to Swami Dayananda Ashram",
    pincode: "249137",
    country: "India",
    state: "Uttarakhand",
    city: "Rishikesh",
    customCountry: "",
    customState: "",
    customCity: "",
  });

  const [editableField, setEditableField] = useState(null);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleEdit = (field) => {
    setEditableField(editableField === field ? null : field);
  };

  // Reusable Dropdown with Edit (Country, State, City)
  const DropdownWithEdit = ({ label, field, options, customField }) => (
    <div className="w-full">
      <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-1">
        {label}
      </label>
      <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
        {editableField === field ? (
          <select
            value={formData[field]}
            onChange={(e) => handleChange(field, e.target.value)}
            className="flex-1 px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none"
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        ) : (
          <input
            type="text"
            value={formData[field]}
            readOnly
            className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white cursor-not-allowed"
          />
        )}

        <button
          type="button"
          onClick={() => toggleEdit(field)}
          className={`${editableField === field
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
            } text-white px-3 flex items-center justify-center`}
        >
          {editableField === field ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
        </button>
      </div>

      {/* Show custom input if "Other" is selected */}
      {editableField === field && formData[field] === "Other" && (
        <div className="mt-2">
          <input
            type="text"
            placeholder={`Enter your ${label.toLowerCase()}`}
            value={formData[customField]}
            onChange={(e) => handleChange(customField, e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
    </div>
  );

  const InputWithEdit = ({ label, field }) => (
    <div className="w-full">
      <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-1">
        {label}
      </label>
      <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
        <input
          type="text"
          value={formData[field]}
          readOnly={editableField !== field}
          onChange={(e) => handleChange(field, e.target.value)}
          className={`flex-1 px-4 py-2 text-gray-900 dark:text-white focus:outline-none 
            ${editableField === field
              ? "bg-white dark:bg-gray-800"
              : "bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
            }
          `}
        />
        <button
          type="button"
          onClick={() => toggleEdit(field)}
          className={`${editableField === field
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
            } text-white px-3 flex items-center justify-center`}
        >
          {editableField === field ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl space-y-4">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
        Location
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputWithEdit label="Property Address" field="address" />
        <InputWithEdit label="Property Pincode" field="pincode" />

        {/* Country dropdown */}
        <DropdownWithEdit
          label="Country"
          field="country"
          customField="customCountry"
          options={["India", "USA", "UK", "Canada"]}
        />

        {/* State dropdown */}
        <DropdownWithEdit
          label="State"
          field="state"
          customField="customState"
          options={["Uttarakhand", "Delhi", "Maharashtra", "Punjab"]}
        />

        {/* City dropdown */}
        <DropdownWithEdit
          label="City"
          field="city"
          customField="customCity"
          options={["Rishikesh", "Dehradun", "Mumbai", "Chandigarh"]}
        />
      </div>
    </div>
  );
}
