import React, { useState } from 'react';
import { ArrowLeft, Clock } from 'lucide-react';

interface StatusPageProps {
  onNavigate: (page: string) => void;
}

export function StatusPage({ onNavigate }: StatusPageProps) {
  const [formData, setFormData] = useState({
    statusName: '',
    parentStatus: '',
    description: ''
  });

  const [charCount, setCharCount] = useState(0);
  const maxChars = 200;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creating status:', formData);
    // Here you would typically send the data to your backend
    onNavigate('dashboard');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (name === 'description') {
      setCharCount(value.length);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto py-6 px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span className="text-blue-600 dark:text-blue-400">Dashboard</span>
              <span>/</span>
              <span className="text-blue-600 dark:text-blue-400">Status</span>
              <span>/</span>
              <span>Create</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Status</h1>
          </div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Create Status</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status Name
                </label>
                <select
                  name="statusName"
                  value={formData.statusName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Parent Status
                </label>
                <input
                  type="text"
                  name="parentStatus"
                  value={formData.parentStatus}
                  onChange={handleChange}
                  placeholder="Enter parent status"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <div className="relative">
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  maxLength={maxChars}
                  placeholder="Enter description (max 200 characters)"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <div className="absolute bottom-3 right-3 text-xs text-gray-500 dark:text-gray-400">
                  {charCount}/{maxChars} characters
                </div>
              </div>
            </div>

            <div className="flex justify-start">
              <button
                type="submit"
                className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <Clock className="w-4 h-4 mr-2" />
                Submit
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Copyright © 2025. Designed with ❤️ by{' '}
          <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
            Yogprema
          </a>{' '}
          All rights reserved
        </div>
      </div>
    </div>
  );
}