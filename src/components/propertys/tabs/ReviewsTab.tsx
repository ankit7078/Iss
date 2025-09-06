import { useState } from "react";
import { Star } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function ReviewTab() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div className="p-6 bg-white dark:bg-gray-800  max-w-7xl mx-auto  dark:border-gray-700">
      {/* <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Add Review
      </h2> */}

      {/* Name & Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium mb-1 text-gray-700 dark:text-gray-300">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>
      </div>

      {/* Phone Number */}
      <div className="mt-4">
        <label className="block font-medium mb-1 text-gray-700 dark:text-gray-300">
          Phone Number
        </label>
        <PhoneInput
          country={"in"}
          value={phone}
          onChange={setPhone}
          inputStyle={{
            width: "100%",
            height: "42px",
            backgroundColor: "var(--tw-bg-opacity, white)",
            color: "inherit",
            borderRadius: "0.5rem",
            border: "1px solid",
          }}
          containerClass="dark:bg-gray-800 dark:text-gray-100"
          buttonClass="dark:bg-gray-700 dark:border-gray-600"
        />
      </div>

      {/* Rating */}
      <div className="mt-4">
        <label className="block font-medium mb-1 text-gray-700 dark:text-gray-300">
          Rating
        </label>
        <div className="flex space-x-1">
          {[...Array(5)].map((_, index) => {
            const currentRating = index + 1;
            return (
              <Star
                key={index}
                size={28}
                className={`cursor-pointer transition-colors ${
                  currentRating <= (hover || rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-400 dark:text-gray-500"
                }`}
                onClick={() => setRating(currentRating)}
                onMouseEnter={() => setHover(currentRating)}
                onMouseLeave={() => setHover(0)}
              />
            );
          })}
        </div>
      </div>

      {/* Review */}
      <div className="mt-4">
        <label className="block font-medium mb-1 text-gray-700 dark:text-gray-300">
          Review
        </label>
        <textarea
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          maxLength={1500}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg resize-none h-28 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {review.length} / 1500
        </p>
      </div>

      {/* Submit */}
      <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        Submit
      </button>
    </div>
  );
}
