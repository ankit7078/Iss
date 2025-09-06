import React, { useState } from "react";
import Select from "react-select";
import {
  Edit3,
  Trash2,
  Tag,
  FileText,
  Hash,
  Key,
  Info,
  Save,
  X,
} from "lucide-react";

export default function SEODetails() {
  const [isEditing, setIsEditing] = useState(false);

  // Data state (later connect with backend API)
  const [seoData, setSeoData] = useState({
    title: "IYENGAR YOGA CENTRE",
    slug: "iyengar-yoga-centre",
    primaryKeyword: ["iyengar yoga centre"],
    jsonSchema: "",
    metaDescription:
      "Patanjala Yoga Kendra is an Authorized Iyengar Yoga Centre that was established in 1993 on the banks of the Holy River Ganges in Rishikesh.",
  });

  const handleSave = (updatedData) => {
    setSeoData(updatedData);
    setIsEditing(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-10">
      {!isEditing ? (
        <SEOView seoData={seoData} onEdit={() => setIsEditing(true)} />
      ) : (
        <SEOEditForm
          seoData={seoData}
          onCancel={() => setIsEditing(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

/* ------- SEO Details View ------- */
function SEOView({ seoData, onEdit }) {
  const details = [
    { label: "Title", value: seoData.title, icon: Tag },
    { label: "Slug", value: seoData.slug, icon: Hash },
    {
      label: "Primary Focus Keywords",
      value: seoData.primaryKeyword.join(", "),
      icon: Key,
    },
    {
      label: "JSON Schema",
      value: seoData.jsonSchema || "(No schema provided)",
      icon: FileText,
    },
    { label: "Meta Description", value: seoData.metaDescription, icon: Info },
  ];

  return (
    <div className="">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
          SEO Details
        </h2>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={onEdit}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition duration-200"
          >
            <Edit3 size={18} />
            Edit
          </button>
          <button className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition duration-200">
            <Trash2 size={18} />
            Delete
          </button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {details.map((item, idx) => (
          <DetailItem
            key={idx}
            label={item.label}
            value={item.value}
            Icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}

/* ------- SEO Edit Form ------- */
function SEOEditForm({ seoData, onCancel, onSave }) {
  const [formData, setFormData] = useState(seoData);

  // Example options (could come from API later)
  const keywordOptions = [
    { value: "iyengar yoga centre", label: "Iyengar Yoga Centre" },
    { value: "yoga in rishikesh", label: "Yoga in Rishikesh" },
    { value: "patanjala yoga", label: "Patanjala Yoga" },
    { value: "meditation classes", label: "Meditation Classes" },
  ];

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        Edit SEO
      </h2>

      <form className="space-y-6">
        {/* Title (Read Only) */}
        <FormGroup label="Title (cannot edit)">
          <input
            type="text"
            value={formData.title}
            disabled
            className="w-full px-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
          />
        </FormGroup>

        {/* Slug (Read Only) */}
        <FormGroup label="Slug (cannot edit)">
          <input
            type="text"
            value={formData.slug}
            disabled
            className="w-full px-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
          />
        </FormGroup>

        {/* Primary Focus Keyword (React Select) */}
        <FormGroup label="Primary Focus Keywords">
          <Select
            isMulti
            name="primaryKeyword"
            options={keywordOptions}
            value={formData.primaryKeyword.map((kw) => ({
              value: kw,
              label: kw,
            }))}
            onChange={(selected) =>
              handleChange(
                "primaryKeyword",
                selected ? selected.map((s) => s.value) : []
              )
            }
            className="text-sm"
            classNamePrefix="react-select"
            styles={{
              control: (base) => ({
                ...base,
                backgroundColor: "var(--tw-bg-opacity)",
                borderColor: "rgb(209 213 219)",
                padding: "2px",
              }),
            }}
          />
        </FormGroup>

        {/* JSON Schema */}
        <FormGroup label="JSON Schema">
          <textarea
            name="jsonSchema"
            value={formData.jsonSchema}
            onChange={(e) => handleChange("jsonSchema", e.target.value)}
            rows="3"
            className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </FormGroup>

        {/* Meta Description */}
        <FormGroup label="Meta Description">
          <textarea
            name="metaDescription"
            value={formData.metaDescription}
            onChange={(e) => handleChange("metaDescription", e.target.value)}
            rows="4"
            className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </FormGroup>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            type="button"
            onClick={() => onSave(formData)}
            className="flex items-center justify-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition duration-200 w-full sm:w-auto"
          >
            <Save size={18} />
            Update
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center justify-center gap-2 px-5 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg shadow-md transition duration-200 w-full sm:w-auto"
          >
            <X size={18} />
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

/* ------- Reusable Detail Item ------- */
function DetailItem({ label, value, Icon }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-700">
      <div className="flex-shrink-0 p-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-800 dark:text-gray-300">
          {label}
        </p>
        <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed break-words">
          {value}
        </p>
      </div>
    </div>
  );
}

/* ------- Reusable Form Group ------- */
function FormGroup({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
        {label}
      </label>
      {children}
    </div>
  );
}
