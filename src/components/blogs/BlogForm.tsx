import React, { useState, useRef } from "react";
import { ArrowLeft, Image } from "lucide-react";
import JoditEditor from "jodit-react";
import Select from "react-select";
import CreatableSelect from "react-select/creatable";

interface BlogFormProps {
  onNavigate: (page: string) => void;
}

export function BlogForm({ onNavigate }: BlogFormProps) {
  const editor = useRef(null);
  const [title, setTitle] = useState("");
  const [categories, setCategories] = useState<{ value: string; label: string }[]>([]);
  const [tags, setTags] = useState<{ value: string; label: string }[]>([]);
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [content, setContent] = useState("");

  const config = {
    readonly: false,
    placeholder: "Write your blog content here...",
    height: 300,
    toolbarButtonSize: "medium",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Blog Created:", {
      title,
      categories: categories.map((c) => c.value),
      tags: tags.map((t) => t.value),
      featuredImage,
      content,
    });
    onNavigate("dashboard");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFeaturedImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  // Options for category select
  const categoryOptions = [
    { value: "Technology", label: "Technology" },
    { value: "Business", label: "Business" },
    { value: "Education", label: "Education" },
    { value: "Health", label: "Health" },
    { value: "Sports", label: "Sports" },
  ];

  // Custom styles for react-select (dark/light support)
  const selectStyles = {
    control: (base: any) => ({
      ...base,
      backgroundColor: "transparent",
      borderColor: "#4B5563", // gray-600
      borderRadius: "0.5rem",
      padding: "2px",
      color: "inherit",
    }),
    menu: (base: any) => ({
      ...base,
      backgroundColor: "#1F2937", // gray-800 for dark
      color: "white",
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isFocused ? "#2563EB" : "transparent",
      color: state.isFocused ? "white" : "inherit",
    }),
    multiValue: (base: any) => ({
      ...base,
      backgroundColor: "#2563EB", // blue
      color: "white",
      borderRadius: "9999px",
      padding: "2px 6px",
    }),
    multiValueLabel: (base: any) => ({
      ...base,
      color: "white",
    }),
    multiValueRemove: (base: any) => ({
      ...base,
      color: "white",
      ":hover": {
        backgroundColor: "red",
        color: "white",
      },
    }),
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create Blog
          </h1>
          <button
            onClick={() => onNavigate("dashboard")}
            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Blog Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter blog title"
                className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                required
              />
            </div>

            {/* Categories */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Categories
              </label>
              <Select
                isMulti
                options={categoryOptions}
                value={categories}
                onChange={(selected) => setCategories(selected as any)}
                styles={selectStyles}
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tags (type to add)
              </label>
              <CreatableSelect
                isMulti
                value={tags}
                onChange={(selected) => setTags(selected as any)}
                styles={selectStyles}
              />
            </div>

            {/* Featured Image */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Featured Image
              </label>
              <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-blue-500 transition-colors relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="featured-image"
                />
                <label htmlFor="featured-image" className="cursor-pointer block">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  ) : (
                    <>
                      <Image className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Click to upload featured image
                      </p>
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* Blog Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Blog Content
              </label>
              <div className="border rounded-lg overflow-hidden">
                <JoditEditor
                  ref={editor}
                  value={content}
                  config={config}
                  onBlur={(newContent) => setContent(newContent)}
                  onChange={(newContent) => setContent(newContent)}
                />
              </div>
            </div>

            {/* Submit */}
            <div>
              <button
                type="submit"
                className="px-6 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                Create Blog
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
