import  { useState } from "react";
import JobForm from "./hiring/JobForm";
import JobCard from "./hiring/JobCard";

export default function HiringTab() {
  const [jobs, setJobs] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleSave = (job) => {
    if (editIndex !== null) {
      const updated = [...jobs];
      updated[editIndex] = job;
      setJobs(updated);
      setEditIndex(null);
    } else {
      setJobs([...jobs, job]);
    }
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (index) => {
    setJobs(jobs.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <JobForm
        onSave={handleSave}
        editJob={editIndex !== null ? jobs[editIndex] : null}
      />

      {/* Job Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 mt-12">
        {jobs.map((job, index) => (
          <JobCard
            key={index}
            job={job}
            onEdit={() => handleEdit(index)}
            onDelete={() => handleDelete(index)}
          />
        ))}
      </div>
    </div>
  );
}
