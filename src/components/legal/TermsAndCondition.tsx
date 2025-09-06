import React, { useState, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import JoditEditor from "jodit-react";

interface TermsAndConditionProps {
  onNavigate: (page: string) => void;
}

export function TermsAndCondition({ onNavigate }: TermsAndConditionProps) {
  const editor = useRef(null);
  const [formData, setFormData] = useState({
    categoryName: "",
    parentCategory: "",
    description: "",
    featuredImage: null as File | null,
    categoryIcon: null as File | null,
  });

  const [content, setContent] = useState("");

  const config = {
    readonly: false,
    placeholder: "Start writing...",
    height: 300,
    toolbar: true,
    spellcheck: true,
    language: "en",
    toolbarButtonSize: "medium",
    toolbarAdaptive: false,
    showCharsCounter: true,
    showWordsCounter: true,
    showXPathInStatusbar: false,
    askBeforePasteHTML: false,
    askBeforePasteFromWord: false,
    buttons: [
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "|",
      "font",
      "fontsize",
      "brush",
      "|",
      "ul",
      "ol",
      "|",
      "outdent",
      "indent",
      "|",
      "image",
      "link",
      "|",
      "undo",
      "redo",
      "|",
      "hr",
      "eraser",
      "copyformat",
      "|",
      "superscript",
      "subscript",
      "|",
      "left",
      "center",
      "right",
      "justify",
      "|",
      "paragraph",
      "|",
      "source",
    ],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating category:", { ...formData, description: content });
    onNavigate("dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className=" mx-auto py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Terms And Conditions
            </h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 ">
              <span className="text-blue-600 dark:text-blue-400">
                Dashboard
              </span>
              <span>/</span>
              <span className="text-blue-600 dark:text-blue-400">Legal</span>
              <span>/</span>
              <span>Terms And Conditions</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate("dashboard")}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
             Terms And Conditions
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <div className="border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                <JoditEditor
                  ref={editor}
                  value={content}
                  config={config}
                  onBlur={(newContent) => setContent(newContent)}
                  onChange={(newContent) => setContent(newContent)}
                />
              </div>
            </div>

            <div className="flex justify-start">
              <button
                type="submit"
                className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
               Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
