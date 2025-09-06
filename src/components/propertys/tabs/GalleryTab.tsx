import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import { Pencil, Check, Plus, Trash2, X } from "lucide-react";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

export default function GalleryTab({ photos = [] }) {
  const [gallery, setGallery] = useState(
    photos.map((item) => (typeof item === "string" ? { src: item } : item))
  );
  const [index, setIndex] = useState(-1);
  const [title, setTitle] = useState("Gallery");
  const [isEditing, setIsEditing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newImageFile, setNewImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Add image to gallery
  const handleAddImage = () => {
    if (newImageFile) {
      const newImg = { src: URL.createObjectURL(newImageFile) };
      setGallery([...gallery, newImg]);
      setNewImageFile(null);
      setPreview("");
      setShowAddForm(false);
    }
  };

  // Delete single image
  const handleDeleteImage = (i) => {
    setGallery(gallery.filter((_, idx) => idx !== i));
  };

  // Delete all images
  const handleDeleteGallery = () => {
    setGallery([]);
  };

  if (!gallery || gallery.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600 dark:text-gray-300">
        No images found
        <div className="mt-4">
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 mx-auto"
          >
            <Plus className="w-4 h-4" /> Add Image
          </button>
        </div>

        {/* Upload Form */}
        {showAddForm && (
          <div className="mt-4 space-y-2 max-w-sm mx-auto border p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm text-gray-700 dark:text-gray-200"
            />

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-full h-40 object-cover rounded-lg mt-2"
              />
            )}

            <div className="flex gap-2 justify-center mt-2">
              <button
                onClick={handleAddImage}
                disabled={!newImageFile}
                className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewImageFile(null);
                  setPreview("");
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg max-w-6xl mx-auto mt-8 border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-gray-300 dark:border-gray-700 pb-3 mb-6">
        <div className="flex items-center gap-2">
          {isEditing ? (
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-semibold px-2 py-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800"
            />
          ) : (
            <h2 className="font-semibold text-2xl text-gray-900 dark:text-gray-100">
              {title}
            </h2>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Image
          </button>
          <button
            type="button"
            onClick={handleDeleteGallery}
            className="p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" /> Delete Gallery
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className={`p-2 rounded-lg text-white ${
              isEditing
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            {isEditing ? <Check className="w-5 h-5" /> : <Pencil className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Upload Form */}
      {showAddForm && (
        <div className="mb-6 space-y-2 border p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-sm text-gray-700 dark:text-gray-200"
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-40 object-cover rounded-lg mt-2"
            />
          )}

          <div className="flex gap-2 mt-2">
            <button
              onClick={handleAddImage}
              disabled={!newImageFile}
              className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
            >
              Add
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewImageFile(null);
                setPreview("");
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Thumbnails Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {gallery.map((slide, i) => (
          <div key={i} className="relative group cursor-pointer">
            <img
              src={slide.src}
              alt={`Gallery ${i}`}
              className="w-full h-48 object-cover rounded-lg shadow group-hover:opacity-80 transition"
              onClick={() => setIndex(i)}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <span className="text-white font-medium">View</span>
            </div>

            {/* Delete Button */}
            <button
              onClick={() => handleDeleteImage(i)}
              className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={gallery}
        plugins={[Thumbnails]}
      />
    </section>
  );
}
