import React, { useState } from "react";
import { X } from "lucide-react";

export default function SkillsInput({ skills, setSkills }) {
  const [skillInput, setSkillInput] = useState("");

  const addSkill = () => {
    if (skillInput.trim()) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
        Skills Required
      </label>

      {/* Input + Button */}
      <div className="flex">
        <input
          type="text"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          placeholder="Enter Skill"
          className="flex-grow border border-gray-300 dark:border-gray-600 rounded-l-lg px-3 py-2 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                     placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none 
                     focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={addSkill}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-r-lg 
                     transition-colors duration-200"
        >
          Add
        </button>
      </div>

      {/* Skill Tags */}
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((s, idx) => (
          <span
            key={idx}
            className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 
                       px-3 py-1 rounded-full text-sm flex items-center gap-1 shadow-sm"
          >
            {s}
            <X
              size={14}
              className="cursor-pointer hover:text-red-500 dark:hover:text-red-400 transition-colors"
              onClick={() => removeSkill(idx)}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
