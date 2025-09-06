import { useState } from "react";
import { X } from "lucide-react";

export default function QualificationsInput({ qualifications, setQualifications }) {
    const [qualificationInput, setQualificationInput] = useState("");

    const addQualification = () => {
        if (qualificationInput.trim()) {
            setQualifications([...qualifications, qualificationInput.trim()]);
            setQualificationInput("");
        }
    };

    const removeQualification = (index) => {
        setQualifications(qualifications.filter((_, i) => i !== index));
    };

    return (
        <div>
            <label className="block text-gray-900 dark:text-white font-semibold mb-2">Qualifications Required</label>
            <div className="flex ">
                <input
                    type="text"
                    value={qualificationInput}
                    onChange={(e) => setQualificationInput(e.target.value)}
                    placeholder="Enter Qualification"
                    className="flex-grow border rounded-l-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
                />
                <button
                    type="button"
                    onClick={addQualification}
                    className="bg-green-600 border hover:bg-green-700 text-white px-4 rounded-r-lg"
                >
                    Add
                </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
                {qualifications.map((q, idx) => (
                    <span
                        key={idx}
                        className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                    >
                        {q}
                        <X size={14} className="cursor-pointer" onClick={() => removeQualification(idx)} />
                    </span>
                ))}
            </div>
        </div>
    );
}
