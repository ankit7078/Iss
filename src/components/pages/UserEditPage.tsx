import React, { useState } from "react";
import { ArrowLeft, Save, User, Mail } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import Select from "react-select";
import "react-phone-input-2/lib/style.css";

interface UserEditPageProps {
  onNavigate: (page: string) => void;
  userId?: string;
}

export function UserEditPage({ onNavigate }: UserEditPageProps) {
  // Permission options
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

  // Form state
  const [formData, setFormData] = useState({
    name: "Mohit Singh",
    email: "ms649289@gmail.com",
    phone: "+91 (555) 123-4567",
    pincode: "248001",
    address: "Sheetla Vihar, Ajabpur Khurd",
    city: "New York",
    state: "Uttarakhand",
    role: "Super Admin",
    status: "Active",
    verified: true,
    permissions: [] as any[], // array for multi-select
  });

  const [selectAll, setSelectAll] = useState(false);

  // Handle form input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  // Handle permission changes
  const handlePermissionsChange = (selectedOptions: any) => {
    setFormData((prev) => ({
      ...prev,
      permissions: selectedOptions || [],
    }));
  };

  // Toggle select all permissions
  const handleSelectAllToggle = () => {
    if (!selectAll) {
      setFormData((prev) => ({
        ...prev,
        permissions: permissionOptions, // Select all
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        permissions: [], // Deselect all
      }));
    }
    setSelectAll(!selectAll);
  };

  // Submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Updating user:", formData);
    onNavigate("users");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Edit User
          </h1>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
            <a
              href="/dashboard"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Dashboard
            </a>
            <span>/</span>
            <a
              href="/users"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              User
            </a>
            <span>/</span>
            <a
              href="/users/edit"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Edit User
            </a>
            <span>/</span>
            <span>Mohit Singh</span>
          </div>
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
            Edit User Information
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <User className="w-5 h-5 mr-2" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter full name"
                />
              </div>
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full  px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>
              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Contact Number
                </label>
                <PhoneInput
                  country={"in"}
                  value={formData.phone}
                  onChange={(phone) => setFormData({ ...formData, phone })}
                  inputClass="!w-full !py-2 !pl-14 !pr-3 !text-gray-900 dark:!text-white !bg-white dark:!bg-gray-800 !border !border-gray-300 dark:!border-gray-600 !rounded-lg placeholder-gray-500 dark:placeholder-gray-400"
                  containerClass="!w-full"
                  inputProps={{
                    name: "phone",
                    required: true,
                  }}
                />
              </div>
              {/* pincode */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pincode
                </label>
                <input
                  type="text"
                  name="pincode"
                  required
                  value={formData.pincode}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter pincode"
                />
              </div>
              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter address"
                />
              </div>
              {/* State */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  State
                </label>
                <select
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select State</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="UttaraKhand">UttaraKhand</option>
                </select>
              </div>
              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  City
                </label>
                <select
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select City</option>
                  <option value="Bageshwar">Bageshwar</option>
                  <option value="Dharchula">Dharchula</option>
                  <option value="Dwarahat">Dwarahat</option>
                  <option value="Garhwal">Garhwal</option>
                  <option value="Joshimath">Joshimath</option>
                  <option value="Laksar">Laksar</option>
                  <option value="Naini Tal">Naini Tal</option>
                  <option value="Raiwala Bara">Raiwala Bara</option>
                  <option value="Chamoli">Chamoli</option>
                  <option value="Champawat">Champawat</option>
                  <option value="Tehri-Garhwal">Tehri-Garhwal</option>
                  <option value="Almora">Almora</option>
                  <option value="Barkot">Barkot</option>
                </select>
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status *
              </label>
              <select
                name="status"
                required
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Verified */}
          {/* <div className="mt-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="verified"
                checked={formData.verified}
                onChange={handleChange}
                className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                Verified User
              </span>
            </label>
          </div> */}

          {/* Permissions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Permissions
            </label>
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

            {/* Select All Toggle */}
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

          {/* Form Actions */}
          <div className="flex justify-start space-x-3 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => onNavigate("users")}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
