import { useState } from "react";
import JoditEditor from "jodit-react";
import { Pencil, Trash2, ChevronDown, Check, X } from "lucide-react";

export default function AddFAQ() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [faqs, setFaqs] = useState<
    { id: number; question: string; answer: string }[]
  >([]);
  const [openId, setOpenId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editQuestion, setEditQuestion] = useState("");
  const [editAnswer, setEditAnswer] = useState("");

  const editorConfig = {
    readonly: false,
    placeholder: "Write your answer...",
    height: 150,
    theme: "default",
  };

  const handleAddFAQ = () => {
    if (!question.trim() || !answer.trim()) return;
    const newFAQ = {
      id: Date.now(),
      question,
      answer,
    };
    setFaqs([...faqs, newFAQ]);
    setQuestion("");
    setAnswer("");
  };

  const handleDelete = (id: number) => {
    setFaqs(faqs.filter((faq) => faq.id !== id));
  };

  const handleEdit = (faq: { id: number; question: string; answer: string }) => {
    setEditingId(faq.id);
    setEditQuestion(faq.question);
    setEditAnswer(faq.answer);
    setOpenId(faq.id);
  };

  const handleSaveEdit = (id: number) => {
    setFaqs(
      faqs.map((faq) =>
        faq.id === id ? { ...faq, question: editQuestion, answer: editAnswer } : faq
      )
    );
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 p-3 sm:p-0 transition-colors duration-300">
      {/* Add FAQ Form */}
      <div className="mb-8  border border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl ">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          Add FAQ
        </h2>

        {/* Question Field */}
        <div className="mb-4">
          <label className="block font-medium mb-1 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
            Question
          </label>
          <input
            type="text"
            placeholder="Enter your question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg 
                       bg-white dark:bg-gray-800 
                       text-gray-900 dark:text-gray-100 
                       border-gray-300 dark:border-gray-600 
                       focus:outline-none focus:ring-2 focus:ring-blue-500
                       text-sm sm:text-base"
          />
        </div>

        {/* Answer Field */}
        <div className="mb-4">
          <label className="block font-medium mb-1 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
            Answer
          </label>
          <div className="border rounded-lg overflow-hidden border-gray-300 dark:border-gray-600">
            <JoditEditor
              value={answer}
              config={editorConfig}
              onBlur={(newContent) => setAnswer(newContent)}
            />
          </div>
        </div>

        {/* Add Button */}
        <button
          onClick={handleAddFAQ}
          className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
        >
          + Add FAQ
        </button>
      </div>

      {/* FAQ List - Accordion Style */}
      {faqs.length > 0 && (
        <div className="bg-white dark:bg-gray-800 border border-gray-700 p-1 sm:p-6 rounded-xl ">
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800 dark:text-gray-100">
            FAQ List
          </h3>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                {/* Accordion Header */}
                <button
                  className="w-full flex justify-between items-center px-3 sm:px-4 py-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg transition"
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                >
                  <div className="flex flex-col text-left">
                    <span className="font-medium text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                      {faq.question}
                    </span>
                    {/* Answer preview */}
                    {/* <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                      {faq.answer.replace(/<[^>]+>/g, "").slice(0, 80)}...
                    </span> */}
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300 transition-transform ${
                      openId === faq.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Accordion Content */}
                {openId === faq.id && (
                  <div className="p-3 sm:p-4 space-y-3 bg-white dark:bg-gray-900 rounded-lg">
                    {editingId === faq.id ? (
                      <>
                        <input
                          type="text"
                          value={editQuestion}
                          onChange={(e) => setEditQuestion(e.target.value)}
                          className="w-full px-2 py-2 border rounded-lg dark:bg-gray-800 dark:text-gray-100 text-sm sm:text-base"
                        />
                        <JoditEditor
                          value={editAnswer}
                          config={editorConfig}
                          onBlur={(newContent) => setEditAnswer(newContent)}
                        />
                        <div className="flex justify-end gap-2 mt-3">
                          <button
                            onClick={() => handleSaveEdit(faq.id)}
                            className="p-2 sm:p-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="p-2 sm:p-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div
                          className="text-sm sm:text-base text-gray-700 dark:text-gray-300"
                          dangerouslySetInnerHTML={{ __html: faq.answer }}
                        />
                        <div className="flex justify-end gap-2 mt-3">
                          <button
                            onClick={() => handleEdit(faq)}
                            className="p-2 sm:p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(faq.id)}
                            className="p-2 sm:p-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
