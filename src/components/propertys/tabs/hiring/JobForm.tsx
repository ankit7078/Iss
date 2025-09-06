import  { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import JoditEditor from "jodit-react";
import SkillsInput from "./SkillsInput";
import QualificationsInput from "./QualificationsInput";

export default function JobForm({ onSave, editJob }) {
  const [skills, setSkills] = useState([]);
  const [qualifications, setQualifications] = useState([]);
  const [jobDescription, setJobDescription] = useState("");

  // Validation Schema
  const JobSchema = Yup.object().shape({
    title: Yup.string().required("Job title is required"),
    experience: Yup.string().required("Experience is required"),
    jobType: Yup.string().required("Job type is required"),
    startDate: Yup.date().required("Start date is required"),
    endDate: Yup.date().required("End date is required"),
    salary: Yup.number().required("Salary is required"),
    currency: Yup.string().required("Currency is required"),
  });

  const initialValues = editJob
    ? {
      title: editJob.title || "",
      experience: editJob.experience || "",
      jobType: editJob.jobType || "",
      startDate: editJob.startDate || "",
      endDate: editJob.endDate || "",
      salary: editJob.salary || "",
      currency: editJob.currency || "",
    }
    : {
      title: "",
      experience: "",
      jobType: "",
      startDate: "",
      endDate: "",
      salary: "",
      currency: "",
    };

  useEffect(() => {
    if (editJob) {
      setSkills(editJob.skills || []);
      setQualifications(editJob.qualifications || []);
      setJobDescription(editJob.jobDescription || "");
    }
  }, [editJob]);

  const handleSubmit = (values, { resetForm }) => {
    const job = {
      ...values,
      skills,
      qualifications,
      jobDescription,
      status: "Active",
      expired: "No",
    };
    onSave(job);
    resetForm();
    setSkills([]);
    setQualifications([]);
    setJobDescription("");
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={JobSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ setFieldValue, values }) => (
        <Form className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-200 dark:border-gray-700">

          {/* Job Title */}
          <div className="mb-5">
            <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
              Job Title
            </label>
            <Field
              type="text"
              name="title"
              placeholder="Enter Title"
              className="w-full border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white"
            />
            <ErrorMessage
              name="title"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Job Description */}
          <div className="mb-6">
            <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
              Job Description
            </label>
            <div className="border rounded-lg overflow-hidden dark:border-gray-600">
              <JoditEditor
                value={jobDescription}
                config={{ readonly: false, height: 200 }}
                onBlur={(newContent) => setJobDescription(newContent)}
              />
            </div>
          </div>

          {/* Skills & Qualifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <SkillsInput skills={skills} setSkills={setSkills} />
            <QualificationsInput
              qualifications={qualifications}
              setQualifications={setQualifications}
            />
          </div>

          {/* Experience & Job Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Experience
              </label>
              <Field
                as="select"
                name="experience"
                className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
              >
                <option value="">--Select Experience--</option>
                <option value="0-6 Months">0-6 Months</option>
                <option value="1-2 Years">1-2 Years</option>
                <option value="3-5 Years">3-5 Years</option>
              </Field>
              <ErrorMessage
                name="experience"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Job Type
              </label>
              <Field
                as="select"
                name="jobType"
                className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
              >
                <option value="">--Select Job Type--</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </Field>
              <ErrorMessage
                name="jobType"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Start Date
              </label>
              <Field
                type="date"
                name="startDate"
                className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
              />
              <ErrorMessage
                name="startDate"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <div>
              <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                End Date
              </label>
              <Field
                type="date"
                name="endDate"
                className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
              />
              <ErrorMessage
                name="endDate"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
          </div>

          {/* Salary */}
          <div className="mb-6 flex gap-2">
            <div>
              <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Currency
              </label>
              <Field
                as="select"
                name="currency"
                className="border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select Currency</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="INR">INR</option>
              </Field>
              <ErrorMessage
                name="currency"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <div className="flex-grow">
              <label className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                Salary
              </label>
              <Field
                type="number"
                name="salary"
                placeholder="Enter Amount"
                className="w-full border rounded-lg px-3 py-2 dark:bg-gray-700 dark:text-white"
              />
              <ErrorMessage
                name="salary"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            {editJob ? "Update Job" : "Submit Job"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
