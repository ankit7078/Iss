import React, { useRef, useState } from "react";
import { ArrowLeft, Upload } from "lucide-react";
import JoditEditor from "jodit-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

interface EventFormProps {
  onNavigate: (page: string) => void;
}

export function EventForm({ onNavigate }: EventFormProps) {
  const editor = useRef(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Validation Schema
  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    entranceType: Yup.string().required("Entrance type is required"),
    eventStartDate: Yup.string().required("Start date is required"),
    eventEndDate: Yup.string().required("End date is required"),
    visibilityStartDate: Yup.string().required("Visibility start date is required"),
    visibilityEndDate: Yup.string().required("Visibility end date is required"),
    eventLevel: Yup.string().required("Event level is required"),
    yogaType: Yup.string().required("Yoga type is required"),
    duration: Yup.number().required("Duration is required").positive(),
    durationType: Yup.string().required("Duration type is required"),
    featuredImage: Yup.mixed().required("Featured image is required"),
    description: Yup.string().required("Description is required"),
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto py-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Event Details
            </h2>
          </div>

          <Formik
            initialValues={{
              title: "",
              entranceType: "",
              eventStartDate: "",
              eventEndDate: "",
              visibilityStartDate: "",
              visibilityEndDate: "",
              eventLevel: "",
              yogaType: "",
              duration: "",
              durationType: "",
              featuredImage: null as File | null,
              description: "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              console.log("Event Data:", values);
              onNavigate("dashboard");
            }}
          >
            {({ setFieldValue, values }) => (
              <Form className="p-6 space-y-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <Field
                    type="text"
                    name="title"
                    placeholder="Enter event title"
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white"
                  />
                  <ErrorMessage
                    name="title"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <div className="border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                    <JoditEditor
                      ref={editor}
                      value={values.description}
                      config={{
                        readonly: false,
                        placeholder: "Write event description...",
                        height: 300,
                      }}
                      onBlur={(newContent) =>
                        setFieldValue("description", newContent)
                      }
                    />
                  </div>
                  <ErrorMessage
                    name="description"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Entrance Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Entrance Type
                  </label>
                  <Field
                    as="select"
                    name="entranceType"
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">Select type</option>
                    <option value="free">Free</option>
                    <option value="paid">Paid</option>
                  </Field>
                  <ErrorMessage
                    name="entranceType"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: "Event Start Date", name: "eventStartDate" },
                    { label: "Event End Date", name: "eventEndDate" },
                    { label: "Visibility Start Date", name: "visibilityStartDate" },
                    { label: "Visibility End Date", name: "visibilityEndDate" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {field.label}
                      </label>
                      <Field
                        type="date"
                        name={field.name}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white"
                      />
                      <ErrorMessage
                        name={field.name}
                        component="p"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  ))}
                </div>

                {/* Event Level */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Event Level
                  </label>
                  <Field
                    as="select"
                    name="eventLevel"
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">Select level</option>
                    <option value="advanced">Advanced</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="beginner">Beginner</option>
                  </Field>
                  <ErrorMessage
                    name="eventLevel"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Yoga Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Yoga Type
                  </label>
                  <Field
                    as="select"
                    name="yogaType"
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">Select yoga type</option>
                    <option value="hatha">Hatha Yoga</option>
                    <option value="vinyasa">Vinyasa Yoga</option>
                    <option value="ashtanga">Ashtanga Yoga</option>
                    <option value="yin">Yin Yoga</option>
                    <option value="kundalini">Kundalini Yoga</option>
                  </Field>
                  <ErrorMessage
                    name="yogaType"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Duration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration
                    </label>
                    <Field
                      type="number"
                      name="duration"
                      placeholder="Enter duration"
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white"
                    />
                    <ErrorMessage
                      name="duration"
                      component="p"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration Type
                    </label>
                    <Field
                      as="select"
                      name="durationType"
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white"
                    >
                      <option value="">Select type</option>
                      <option value="hours">Hours</option>
                      <option value="days">Days</option>
                      <option value="weeks">Weeks</option>
                      <option value="months">Months</option>
                      <option value="years">Years</option>
                    </Field>
                    <ErrorMessage
                      name="durationType"
                      component="p"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                </div>

                {/* Featured Image */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Featured Image (JPG/PNG)
                  </label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-blue-500 transition relative">
                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setFieldValue("featuredImage", file);
                        if (file) {
                          setImagePreview(URL.createObjectURL(file));
                        } else {
                          setImagePreview(null);
                        }
                      }}
                      className="hidden"
                      id="featured-image"
                    />

                    {/* If no image → show upload placeholder */}
                    {!imagePreview && (
                      <label htmlFor="featured-image" className="cursor-pointer flex flex-col items-center justify-center h-40">
                        <Upload className="w-10 h-10 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Click to upload featured image
                        </p>
                      </label>
                    )}

                    {/* If image → show preview inside same box */}
                    {imagePreview && (
                      <label htmlFor="featured-image" className="cursor-pointer block">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-40 object-cover rounded-md"
                        />
                      </label>
                    )}
                  </div>
                  <ErrorMessage
                    name="featuredImage"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>


                {/* Submit */}
                <div>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Create Event
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
