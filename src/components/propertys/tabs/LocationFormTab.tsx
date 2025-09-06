import { useState } from "react";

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

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    // Reusable Dropdown (Country, State, City)
    const DropdownField = ({ label, field, options, customField }) => (
        <div className="w-full">
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-1">
                {label}
            </label>
            <select
                value={formData[field]}
                onChange={(e) => handleChange(field, e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                {options.map((opt) => (
                    <option key={opt} value={opt}>
                        {opt}
                    </option>
                ))}
                <option value="Other">Other</option>
            </select>

            {/* Show custom input if "Other" is selected */}
            {formData[field] === "Other" && (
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

    // Normal Input Field
    const InputField = ({ label, field }) => (
        <div className="w-full">
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-1">
                {label}
            </label>
            <input
                type="text"
                value={formData[field]}
                onChange={(e) => handleChange(field, e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    );

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl space-y-4 p-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
                Location
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Property Address" field="address" />
                <InputField label="Property Pincode" field="pincode" />

                {/* Country dropdown */}
                <DropdownField
                    label="Country"
                    field="country"
                    customField="customCountry"
                    options={["India", "USA", "UK", "Canada"]}
                />

                {/* State dropdown */}
                <DropdownField
                    label="State"
                    field="state"
                    customField="customState"
                    options={["Uttarakhand", "Delhi", "Maharashtra", "Punjab"]}
                />

                {/* City dropdown */}
                <DropdownField
                    label="City"
                    field="city"
                    customField="customCity"
                    options={["Rishikesh", "Dehradun", "Mumbai", "Chandigarh"]}
                />
            </div>
        </div>
    );
}
