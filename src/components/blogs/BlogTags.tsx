import  { useState } from "react";
import { ArrowLeft, Search, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function BlogTags() {
  const [tag, setTag] = useState("");
  const [tags, setTags] = useState(["yoga"]);
  const [search, setSearch] = useState("");

  const handleAddTag = (e) => {
    e.preventDefault();
    if (tag.trim() && !tags.includes(tag.trim())) {
      setTags([...tags, tag.trim()]);
      setTag("");
    }
  };

  const handleDelete = (deleteTag) => {
    setTags(tags.filter((t) => t !== deleteTag));
  };

  const filteredTags = tags.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Breadcrumb + Back */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Blogs</h1>
          <div className="text-sm text-blue-600">
            <Link to="/dashboard" className="hover:underline">
              Dashboard
            </Link>{" "}
            / Blogs
          </div>
        </div>
        <Link
          to="/blogs"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Link>
      </div>

      {/* Create Tag */}
      <div className="bg-white rounded-lg shadow border mb-6">
        <div className="px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Create Tag</h2>
        </div>
        <form onSubmit={handleAddTag} className="p-4 space-y-4">
          <div>
            <label className="block font-medium mb-1">Blog Tag</label>
            <input
              type="text"
              placeholder="Enter tag name"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Tags List */}
      <div className="bg-white rounded-lg shadow border">
        <div className="px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Tags List</h2>
        </div>
        <div className="p-4">
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search Blogs"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 w-full border-b border-gray-300 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Table */}
          <table className="w-full text-left border-t">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-2 px-3 font-medium">Tag</th>
                <th className="py-2 px-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTags.length > 0 ? (
                filteredTags.map((t) => (
                  <tr key={t} className="border-b">
                    <td className="py-2 px-3">{t}</td>
                    <td className="py-2 px-3">
                      <button
                        onClick={() => handleDelete(t)}
                        className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-3 px-3 text-gray-500" colSpan={2}>
                    No tags found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
