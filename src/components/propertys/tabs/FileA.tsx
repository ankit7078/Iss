import { useEffect, useState } from "react";
import GalleryTab from "./GalleryTab";
import { Plus, Minus, Trash2 } from "lucide-react";

export default function FileA() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    // Hardcoded images for testing
    setPhotos([
      {
        src: "https://media.yogprerna.com/100000/gallery/img-1746100188015-light+room+1-compressed.webp",
        alt: "Mountain Landscape",
      },
      {
        src: "https://media.yogprerna.com/100000/gallery/img-1746100186101-iyengar-yoga-practice-compressed.webp",
        alt: "Workspace",
      },
      {
        src: "https://media.yogprerna.com/100000/gallery/img-1746100186193-img_4749-compressed.webp",
        alt: "Sunset",
      },
      {
        src: "https://media.yogprerna.com/100000/gallery/img-1746100188893-iyengar%20yoga%20feature%20image-compressed.webp",
        alt: "Ocean View",
      },
    ]);
  }, []);

  return (
    <div>
      <div className="p-6  ">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
              <Plus size={18} /> Add Images
            </button>
            <button className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg shadow hover:bg-orange-600 transition">
              <Minus size={18} /> Remove Images
            </button>
            <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg shadow hover:bg-red-700 transition">
              <Trash2 size={18} /> Delete Gallery
            </button>
          </div>
        </div>

        {/* Gallery Component */}
        <GalleryTab photos={photos} />
      </div>
    </div>
  );
}
