import React, { useState } from "react";
import JoditEditor from "jodit-react";
import { X } from "lucide-react";

export default function CoEdSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    name: "Co. Ed.",
    currency: "",
    price: "",
    description: "Coming Soon wait",
  });

  // Upload images
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages([...images, ...Array.from(e.target.files)]);
    }
  };

  // Remove a single image
  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // Update form fields
  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  // Submit data
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("currency", formData.currency);
    data.append("price", formData.price);
    data.append("description", formData.description);
    images.forEach((img) => data.append("images", img));

    console.log("Submitting Data:");
    for (let pair of data.entries()) {
      console.log(pair[0], pair[1]);
    }

    setIsEditing(false);
  };

  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-3 sm:p-6 max-w-7xl mx-auto mt-4 sm:mt-10 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-300 dark:border-gray-700 pb-3 mb-4 gap-3">
        <h2 className="font-semibold text-lg sm:text-2xl text-gray-900 dark:text-gray-100">
          {formData.name}
        </h2>
        <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
          {/* Add Images */}
          <label className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer text-xs sm:text-sm md:text-base w-full sm:w-auto text-center">
            Add Images
            <input
              type="file"
              multiple
              hidden
              accept="image/*"
              onChange={handleImageUpload}
            />
          </label>

          {/* Toggle Edit */}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-3 sm:px-4 py-1.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-xs sm:text-sm md:text-base w-full sm:w-auto"
          >
            {isEditing ? "Close Edit" : "Edit Accommodation"}
          </button>
        </div>
      </div>

      {/* If editing, show form */}
      {isEditing ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 sm:border border-gray-300 dark:border-gray-600 rounded-lg p-3 sm:p-6"
        >
          {/* Accommodation Name */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
              Accommodation Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none text-sm sm:text-base"
            />
          </div>

          {/* Prices */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
              Prices
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={formData.currency}
                onChange={(e) => handleChange("currency", e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none text-sm sm:text-base w-full sm:w-auto"
              >
                <option value="">--select currency--</option>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => handleChange("price", e.target.value)}
                placeholder="Enter price"
                className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
              Accommodation Description
            </label>
            <JoditEditor
              value={formData.description}
              onBlur={(newContent) => handleChange("description", newContent)}
            />
          </div>

          {/* Image Preview with remove icon */}
          {images.length > 0 && (
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Uploaded Images
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                {images.map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img
                      src={URL.createObjectURL(img)}
                      alt="preview"
                      className="rounded-lg shadow object-cover h-24 sm:h-28 md:h-32 w-full overflow-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-80 hover:opacity-100"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow text-xs sm:text-sm md:text-base w-full sm:w-auto"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow text-xs sm:text-sm md:text-base w-full sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        // Default view with images or Coming Soon
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 sm:p-6 text-center">
          {images.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {images.map((img, idx) => (
                <div key={idx} className="relative group">
                  <img
                    src={URL.createObjectURL(img)}
                    alt="Uploaded"
                    className="rounded-lg shadow object-cover h-24 sm:h-28 md:h-32 w-full overflow-hidden"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-80 hover:opacity-100"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-semibold text-gray-700 dark:text-gray-300 text-sm sm:text-lg">
              Coming Soon — please wait
            </p>
          )}
        </div>
      )}
    </section>
  );
}
