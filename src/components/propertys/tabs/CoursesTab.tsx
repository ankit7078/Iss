import { useState } from "react";
import { Search, Plus } from "lucide-react";

export default function CourseRetreat() {
  const [searchTerm, setSearchTerm] = useState("");

  // Course states
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [courseName, setCourseName] = useState("");
  const [shortName, setShortName] = useState("");
  const [courseLevel, setCourseLevel] = useState("");
  const [courseType, setCourseType] = useState("");
  const [duration, setDuration] = useState("");
  const [durationType, setDurationType] = useState("");
  const [certificationType, setCertificationType] = useState("");
  const [currency, setCurrency] = useState("");
  const [price, setPrice] = useState("");
  const [prerequisites, setPrerequisites] = useState("");
  const [bestForPeople, setBestForPeople] = useState("");
  const [keyOutcomes, setKeyOutcomes] = useState("");
  const [languages, setLanguages] = useState("");
  const [courseFormat, setCourseFormat] = useState("");

  const saveCourse = () => {
    console.log({
      courseName,
      shortName,
      courseLevel,
      courseType,
      duration,
      durationType,
      certificationType,
      currency,
      price,
      prerequisites,
      bestForPeople,
      keyOutcomes,
      languages,
      courseFormat,
    });
    alert("Course saved!");
    setShowCourseForm(false);
  };

  // Retreat states
  const [retreatName, setRetreatName] = useState("");
  const [retreatShortName, setRetreatShortName] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const addTask = () => {
    if (task && startTime && endTime) {
      setTasks([...tasks, { task, startTime, endTime }]);
      setTask("");
      setStartTime("");
      setEndTime("");
    }
  };

  const saveRetreat = () => {
    console.log({
      retreatName,
      retreatShortName,
      schedule: tasks,
    });
    alert("Retreat saved!");
    setShowForm(false);
  };

  return (
    <div className="space-y-8 p-4">
      {/* View Courses */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg text-gray-800 dark:text-white font-semibold">View Courses</h2>
          <button
            onClick={() => setShowCourseForm(!showCourseForm)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />{" "}
            {showCourseForm ? "Close" : "Add Course"}
          </button>
        </div>

        {!showCourseForm && (
          <>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search Courses"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="text-center py-6 text-gray-500">
              There are no records to display
            </div>
          </>
        )}

        {/* Course Form */}
        {showCourseForm && (
          <div className="space-y-4">
            <h3 className="text-md font-semibold">Course Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1">Course Name</label>
                <select
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                >
                  <option value="">Select Course</option>
                  <option value="Course 1">Course 1</option>
                  <option value="Course 2">Course 2</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Short Name</label>
                <input
                  type="text"
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                  placeholder="e.g. WD101"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Course Level</label>
                <select
                  value={courseLevel}
                  onChange={(e) => setCourseLevel(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                >
                  <option value="">Select Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Course Type</label>
                <select
                  value={courseType}
                  onChange={(e) => setCourseType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                >
                  <option value="">Select Type</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Duration</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 3"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Duration Type</label>
                <select
                  value={durationType}
                  onChange={(e) => setDurationType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                >
                  <option value="">Select</option>
                  <option value="Days">Days</option>
                  <option value="Weeks">Weeks</option>
                  <option value="Months">Months</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">
                  Certification Type
                </label>
                <select
                  value={certificationType}
                  onChange={(e) => setCertificationType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                >
                  <option value="">Select Certification</option>
                  <option value="Certificate">Certificate</option>
                  <option value="Diploma">Diploma</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Currency</label>
                <div className="flex">
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="border border-gray-300 rounded-l-lg p-2 w-1/3"
                  >
                    <option value="">Select Currency</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Enter price"
                    className="border border-gray-300 rounded-r-lg p-2 w-2/3"
                  />
                </div>
              </div>
              <div>
                <label className="block font-medium mb-1">Pre-requisites</label>
                <input
                  type="text"
                  value={prerequisites}
                  onChange={(e) => setPrerequisites(e.target.value)}
                  placeholder="Choose Requirement"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Best For People</label>
                <input
                  type="text"
                  value={bestForPeople}
                  onChange={(e) => setBestForPeople(e.target.value)}
                  placeholder="Enter Best For People"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Key Outcomes</label>
                <input
                  type="text"
                  value={keyOutcomes}
                  onChange={(e) => setKeyOutcomes(e.target.value)}
                  placeholder="What will you learn?"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Languages</label>
                <input
                  type="text"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  placeholder="Enter Languages"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Course Format</label>
                <select
                  value={courseFormat}
                  onChange={(e) => setCourseFormat(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                >
                  <option value="">--Select Format--</option>
                  <option value="Video">Video</option>
                  <option value="Text">Text</option>
                  <option value="Live">Live</option>
                </select>
              </div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button
                onClick={saveCourse}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Save Course
              </button>
              <button
                onClick={() => setShowCourseForm(false)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* View Retreat */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">View Retreat</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" /> {showForm ? "Close" : "Add Retreat"}
          </button>
        </div>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search Retreat"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {!showForm && (
          <div className="text-center py-6 text-gray-500">
            There are no records to display
          </div>
        )}

        {/* Retreat Form */}
        {showForm && (
          <div className="space-y-4">
            <h3 className="text-md font-semibold">Attach / Edit Retreat</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1">Retreat Name</label>
                <select
                  value={retreatName}
                  onChange={(e) => setRetreatName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                >
                  <option value="">Select Retreat</option>
                  <option value="Retreat 1">Retreat 1</option>
                  <option value="Retreat 2">Retreat 2</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Retreat Short Name</label>
                <input
                  type="text"
                  value={retreatShortName}
                  onChange={(e) => setRetreatShortName(e.target.value)}
                  placeholder="Enter retreat short name"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
            </div>

            <h3 className="text-md font-semibold mt-4">Schedule</h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-end">
              <div>
                <label className="block font-medium mb-1">Start Time</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">End Time</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Task</label>
                <input
                  type="text"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  placeholder="Enter task"
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
              <button
                onClick={addTask}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Add
              </button>
            </div>

            {tasks.length > 0 && (
              <div className="mt-4 border border-gray-200 rounded-lg p-2 space-y-1">
                {tasks.map((t, idx) => (
                  <div key={idx} className="flex justify-between text-gray-700">
                    <span>{t.task}</span>
                    <span>
                      {t.startTime} - {t.endTime}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={saveRetreat}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Save Retreat
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
