import React, { useState } from 'react';
import { Plus, Eye, Edit, Copy, Trash2, BarChart3, FileText } from 'lucide-react';
import { CreateFormModal } from './CreateFormModal';

export function FormsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const forms = [
    {
      id: 1,
      name: 'Lead Capture Form',
      description: 'General lead capture for marketing campaigns',
      status: 'Active',
      submissions: 1247,
      conversionRate: 32.5,
      createdDate: '2024-01-15',
      lastModified: '2024-01-20'
    },
    {
      id: 2,
      name: 'Course Interest Form',
      description: 'Specific course interest and enrollment form',
      status: 'Active',
      submissions: 892,
      conversionRate: 28.3,
      createdDate: '2024-01-10',
      lastModified: '2024-01-18'
    },
    {
      id: 3,
      name: 'Contact Us Form',
      description: 'General contact and inquiry form',
      status: 'Draft',
      submissions: 156,
      conversionRate: 15.8,
      createdDate: '2024-01-05',
      lastModified: '2024-01-12'
    },
    {
      id: 4,
      name: 'Newsletter Signup',
      description: 'Email newsletter subscription form',
      status: 'Active',
      submissions: 2341,
      conversionRate: 45.2,
      createdDate: '2023-12-20',
      lastModified: '2024-01-08'
    }
  ];

  const formStats = [
    {
      title: 'Total Forms',
      value: '12',
      change: '+3',
      changeType: 'increase',
      icon: FileText,
      color: 'bg-blue-600'
    },
    {
      title: 'Active Forms',
      value: '8',
      change: '+2',
      changeType: 'increase',
      icon: Eye,
      color: 'bg-green-600'
    },
    {
      title: 'Total Submissions',
      value: '4,636',
      change: '+18%',
      changeType: 'increase',
      icon: BarChart3,
      color: 'bg-purple-600'
    },
    {
      title: 'Avg Conversion',
      value: '30.5%',
      change: '+5%',
      changeType: 'increase',
      icon: BarChart3,
      color: 'bg-orange-600'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400';
      case 'Draft':
        return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'Inactive':
        return 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const handleFormAction = (action: string, formId: number) => {
    console.log(`${action} form with ID: ${formId}`);
    // Add your form action logic here
    switch (action) {
      case 'view':
        alert(`Viewing form ${formId}`);
        break;
      case 'edit':
        alert(`Editing form ${formId}`);
        break;
      case 'copy':
        alert(`Copying form ${formId}`);
        break;
      case 'delete':
        if (confirm('Are you sure you want to delete this form?')) {
          alert(`Deleting form ${formId}`);
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Forms Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Create and manage your lead capture forms</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create New Form
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {formStats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <span className="text-sm font-medium text-green-600">{stat.change}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">vs last month</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {[
            { id: 'all', label: 'All Forms' },
            { id: 'active', label: 'Active' },
            { id: 'draft', label: 'Drafts' },
            { id: 'templates', label: 'Templates' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Forms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {forms.map((form) => (
          <div key={form.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{form.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{form.description}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(form.status)}`}>
                  {form.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{form.submissions}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Submissions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{form.conversionRate}%</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Created: {new Date(form.createdDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Modified: {new Date(form.lastModified).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleFormAction('view', form.id)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                    title="View Form"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleFormAction('edit', form.id)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                    title="Edit Form"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleFormAction('copy', form.id)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                    title="Copy Form"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleFormAction('delete', form.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                    title="Delete Form"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
                  View Analytics
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Form Modal */}
      {showCreateModal && (
        <CreateFormModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}