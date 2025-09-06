import React, { useState } from "react";
import Select from "react-select";
import { ArrowLeft, Send } from "lucide-react";
import PhoneInput from "react-phone-input-2";

interface CreateUserPageProps {
  onNavigate: (page: string) => void;
}

const permissionOptions = [
  { value: "Create User", label: "Create User" },
  { value: "Read User", label: "Read User" },
  { value: "Update User", label: "Update User" },
  { value: "Delete User", label: "Delete User" },
  { value: "Create Status", label: "Create Status" },
  { value: "Read Status", label: "Read Status" },
  { value: "Update Status", label: "Update Status" },
  { value: "Delete Status", label: "Delete Status" },
];

export function CreateUserPage({ onNavigate }: CreateUserPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    role: "",
    permissions: [] as { value: string; label: string }[],
  });

  const [selectAll, setSelectAll] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submittedData = {
      ...formData,
      permissions: formData.permissions.map((p) => p.value),
    };
    console.log("Creating user:", submittedData);
    onNavigate("users");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePermissionsChange = (selected: any) => {
    setFormData((prev) => ({
      ...prev,
      permissions: selected || [],
    }));
    setSelectAll(selected?.length === permissionOptions.length);
  };

  const handleSelectAllToggle = () => {
    const newValue = !selectAll;
    setSelectAll(newValue);
    setFormData((prev) => ({
      ...prev,
      permissions: newValue ? permissionOptions : [],
    }));
  };

  // const handlePhoneChange = (value: string) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     contact: value,
  //   }));
  // };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span className="text-blue-600 dark:text-blue-400">Dashboard</span>
            <span>/</span>
            <span className="text-blue-600 dark:text-blue-400">User</span>
            <span>/</span>
            <span>Create</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create User
          </h1>
        </div>
        <button
          onClick={() => onNavigate("users")}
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
            Create User
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Contact Number
              </label>
              <PhoneInput
                country={"in"}
                value={formData.PropertyContact}
                onChange={(phone) =>
                  setFormData({ ...formData, PropertyContact: phone })
                }
                inputClass="!w-full !py-2 !pl-14 !pr-3 !text-gray-900 dark:!text-white !bg-white dark:!bg-gray-800 !border !border-gray-300 dark:!border-gray-600 !rounded-lg placeholder-gray-500 dark:placeholder-gray-400"
                containerClass="!w-full"
                inputProps={{
                  name: "PropertyContact",
                  required: true,
                  autoFocus: false,
                }}
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select Role</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Property Manager">Property Manager</option>
                <option value="User">User</option>
              </select>
            </div>
          </div>

          {/* Permissions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Permissions
            </label>
            <div className="z-50">
              <Select
                options={permissionOptions}
                isMulti
                value={formData.permissions}
                onChange={handlePermissionsChange}
                placeholder="Select permissions"
                menuPlacement="auto"
                menuPortalTarget={
                  typeof window !== "undefined" ? document.body : null
                }
                styles={{
                  menu: (base) => ({
                    ...base,
                    maxHeight: 200,
                    overflowY: "auto",
                    zIndex: 9999,
                  }),
                }}
              />
            </div>
            <div className="flex items-center mt-2">
              <input
                type="checkbox"
                checked={selectAll}
                onChange={handleSelectAllToggle}
                className="mr-2 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
              />
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Select All Permissions
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-start">
            <button
              type="submit"
              className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
