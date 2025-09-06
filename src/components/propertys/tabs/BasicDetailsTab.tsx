// src/pages/AddProperty.tsx
import { useState, useRef } from "react";
import { Pencil, Check, X } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import JoditEditor from "jodit-react";

export default function AddProperty() {
  const editor = useRef(null);
  const [formData, setFormData] = useState({
    Name: "Iyengar Yoga",
    Email: "info@yoga.com",
    Contact: "+91 34444",
    AltContact: "+91 34455",
    Website: "https://www.iyengaryoga.in/",
    AcademicType: "Yoga Studio",
    PropertyType: "Private",
    EstablishmentYear: "1993",
    Status: "Active",
    Description: "Short description here...",
  });

  const [editField, setEditField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState<any>("");

  const saveField = (name: string) => {
    setFormData({
      ...formData,
      [name]: tempValue,
    });
    setEditField(null);
  };

  const cancelEdit = () => {
    setEditField(null);
    setTempValue("");
  };

  // 🔹 Reusable Field with better styling
  const Field = ({
    label,
    name,
    type = "text",
    options,
    editable = true,
  }: {
    label: string;
    name: keyof typeof formData;
    type?: string;
    options?: string[];
    editable?: boolean;
  }) => (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>

      {editable ? (
        <div className="flex items-center gap-2">
          {editField === name ? (
            options ? (
              <select
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-2 focus:ring-blue-500"
              >
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : type === "tel" ? (
              <PhoneInput
                country={"in"}
                value={tempValue}
                onChange={(val) => setTempValue(val)}
                inputStyle={{
                  width: "100%",
                  height: "40px",
                  borderRadius: "0.5rem",
                  border: "1px solid #d1d5db",
                  backgroundColor: "transparent",
                }}
                buttonStyle={{
                  border: "none",
                  backgroundColor: "transparent",
                }}
              />
            ) : (
              <input
                type={type}
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-2 focus:ring-blue-500"
              />
            )
          ) : (
            <div className="flex justify-between w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 shadow-sm">
              {formData[name] || `No ${label} added`}
            </div>
          )}

          {editField === name ? (
            <>
              <button
                type="button"
                onClick={() => saveField(name)}
                className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-sm"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setEditField(name);
                setTempValue(formData[name]);
              }}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-sm cursor-not-allowed">
          {formData[name]}
        </div>
      )}
    </div>
  );

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen rounded-xl shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Read-only fields */}
        <Field label="Name" name="Name" editable={false} />
        <Field label="Email" name="Email" type="email" editable={false} />
        <Field label="Contact" name="Contact" type="tel" editable={false} />

        {/* Editable fields */}
        <Field label="Alt Contact" name="AltContact" type="tel" />
        <Field label="Website" name="Website" type="url" />
        <Field
          label="Academic Type"
          name="AcademicType"
          options={["Yoga Studio", "School", "College"]}
        />
        <Field
          label="Property Type"
          name="PropertyType"
          options={["Private", "Public"]}
        />
        <Field
          label="Establishment Year"
          name="EstablishmentYear"
          type="number"
        />
        <Field label="Status" name="Status" options={["Active", "Inactive"]} />
      </div>

      {/* ✅ Jodit Description */}
      <div className="mt-8">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Description
        </label>
        {editField === "Description" ? (
          <JoditEditor
            ref={editor}
            value={tempValue}
            config={{ readonly: false }}
            onBlur={(newContent) => setTempValue(newContent)}
          />
        ) : (
          <div
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 shadow-sm"
            dangerouslySetInnerHTML={{
              __html: formData.Description || "No description added",
            }}
          />
        )}

        {editField === "Description" ? (
          <div className="flex gap-2 mt-3">
            <button
              type="button"
              onClick={() => saveField("Description")}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-sm"
            >
              Save
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-sm"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setEditField("Description");
              setTempValue(formData.Description);
            }}
            className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm flex items-center gap-2"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
        )}
      </div>
    </div>
  );
}
