import { useState } from "react";
import {
  MapPin,
  Clock,
  BookOpen,
  Globe,
  User,
  Mail,
  FileText,
} from "lucide-react";

import BasicDetails from "./tabs/BasicDetails";
import Location from "./tabs/Location";
import Experience from "./tabs/Experience";
import Education from "./tabs/Education";
import SkillsLanguages from "./tabs/SkillsLanguages";

interface ProfessionalsViewProps {
  onNavigate?: (page: string) => void;
}

export function ProfessionalsView({ onNavigate }: ProfessionalsViewProps) {
  const [activeTab, setActiveTab] = useState("basic-details");

  const tabs = [
    { id: "basic-details", label: "Basic Details", icon: User, component: <BasicDetails /> },
    { id: "location", label: "Location", icon: MapPin, component: <Location /> },
    { id: "experience", label: "Experience", icon: Clock, component: <Experience /> },
    { id: "education", label: "Education", icon: BookOpen, component: <Education /> },
    { id: "skills-languages", label: "Skills & Languages", icon: Globe, component: <SkillsLanguages /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-6 sm:px-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col md:flex-row md:items-center md:space-x-6">
          {/* Profile Image */}
          <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 mx-auto md:mx-0">
            <img
              src="https://via.placeholder.com/150"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center md:text-left mt-4 md:mt-0">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Jane Doe
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Yoga Instructor</p>

            {/* Stats */}
            <div className="flex justify-center md:justify-start space-x-8 mt-4">
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">120</p>
                <p className="text-sm text-gray-500">Posts</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">4.2k</p>
                <p className="text-sm text-gray-500">Followers</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">350</p>
                <p className="text-sm text-gray-500">Following</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 md:mt-0 flex space-x-3 justify-center md:justify-end">
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              <FileText className="w-4 h-4 mr-2" />
              View CV
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
              <Mail className="w-4 h-4 mr-2" />
              Email
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex space-x-8 px-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm whitespace-nowrap ${activeTab === tab.id
                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                    }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-0 sm:p-6">
            {tabs.find((t) => t.id === activeTab)?.component}
          </div>
        </div>
      </div>
    </div>
  );
}
