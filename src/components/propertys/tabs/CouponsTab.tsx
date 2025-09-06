import  { useState } from "react";
import {
  Zap,
  Ticket,
  CheckCircle,
  Clipboard,
  Edit,
  Trash2,
} from "lucide-react";

export default function CouponManager() {
  const [prefix] = useState("IYC");
  const [code, setCode] = useState("");
  const [finalCode, setFinalCode] = useState(prefix);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [discount, setDiscount] = useState("");
  const [description, setDescription] = useState("");
  const [coupons, setCoupons] = useState([]);
  const [editId, setEditId] = useState(null);

  // Generate random code
  const generateCode = () => {
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    setCode(random);
    setFinalCode(`${prefix}${random}`);
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!editId && coupons.length >= 3) {
      alert("You can only create up to 3 coupons at a time.");
      return;
    }

    if (editId) {
      setCoupons(
        coupons.map((c) =>
          c.id === editId
            ? { ...c, code: finalCode, startDate, endDate, discount, description }
            : c
        )
      );
      setEditId(null);
    } else {
      setCoupons([
        ...coupons,
        {
          id: Date.now(),
          code: finalCode,
          startDate,
          endDate,
          discount,
          description,
          status: "Active",
        },
      ]);
    }
    resetForm();
  };

  const resetForm = () => {
    setCode("");
    setFinalCode(prefix);
    setStartDate("");
    setEndDate("");
    setDiscount("");
    setDescription("");
    setEditId(null);
  };

  const handleDelete = (id) => {
    setCoupons(coupons.filter((c) => c.id !== id));
    if (editId === id) resetForm();
  };

  const handleEdit = (coupon) => {
    setEditId(coupon.id);
    setCode(coupon.code.replace(prefix, ""));
    setFinalCode(coupon.code);
    setStartDate(coupon.startDate);
    setEndDate(coupon.endDate);
    setDiscount(coupon.discount);
    setDescription(coupon.description);
  };

  return (
    <div className="px-0 sm:px-6 lg:px-2 py-2">
      {/* Coupon Create / Edit Form */}
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 ">
        <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          <Ticket className="w-6 h-6 sm:w-7 sm:h-7 " />
          {editId ? "Edit Coupon" : "Create Coupon"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Coupon Code */}
          <div>
            <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">
              Coupon Code
            </label>
            <div className="flex flex-col sm:flex-row sm:items-center overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600 focus-within:ring-2 focus-within:ring-blue-400">
              <span className="bg-gray-100 dark:bg-gray-700 px-4 py-2 font-semibold text-gray-700 dark:text-gray-200">
                {prefix}
              </span>
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setFinalCode(`${prefix}${e.target.value}`);
                }}
                placeholder="Enter code or Generate Code"
                className="flex-grow px-3 py-2 outline-none dark:bg-gray-700 dark:text-white"
              />
              <button
                type="button"
                onClick={generateCode}
                className="bg-blue-600 hover:bg-blue-700 transition px-4 sm:px-5 py-2 flex items-center justify-center text-white font-semibold"
              >
                <Zap className="w-5 h-5 mr-1" /> Generate
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Final Code: <span className="text-blue-600">{finalCode}</span>
            </p>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">
                Start From
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">
                Valid Upto
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Discount */}
          <div>
            <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">
              Discount (%)
            </label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="Enter discount percentage (example: 10)"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-200">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={!editId && coupons.length >= 3}
              className={`flex items-center justify-center gap-2 px-6 py-2 rounded-lg font-semibold shadow-md ${
                !editId && coupons.length >= 3
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
            >
              <CheckCircle className="w-5 h-5" />
              {editId ? "Update" : "Submit"}
            </button>
          </div>
        </form>
      </div>

      {/* Coupon View Cards */}
      <div className="grid gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3">
        {coupons.map((coupon) => (
          <div
            key={coupon.id}
            className="bg-white dark:bg-gray-800 p-5 sm:p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 flex flex-col"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-100 break-all">
                {coupon.code}
              </h3>
              <button
                onClick={() => navigator.clipboard.writeText(coupon.code)}
                className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                title="Copy Code"
              >
                <Clipboard className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              <span className="bg-green-600 text-white px-3 py-1 text-xs sm:text-sm rounded">
                {coupon.status}
              </span>
              <span className="bg-orange-500 text-white px-3 py-1 text-xs sm:text-sm rounded">
                {coupon.discount}% OFF
              </span>
            </div>

            <div className="flex flex-col text-sm text-gray-600 dark:text-gray-400 mb-4 gap-1">
              <p>Start: {coupon.startDate}</p>
              <p>Valid Upto: {coupon.endDate}</p>
            </div>

            <p className="text-gray-700 dark:text-gray-200 mb-4 text-sm sm:text-base flex-grow">
              <strong>Description:</strong> {coupon.description}
            </p>

            <div className="flex justify-between gap-2 mt-auto">
              <button
                onClick={() => handleEdit(coupon)}
                className="flex-1 flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded shadow text-sm"
              >
                <Edit className="w-4 h-4" /> Edit
              </button>
              <button
                onClick={() => handleDelete(coupon.id)}
                className="flex-1 flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded shadow text-sm"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
