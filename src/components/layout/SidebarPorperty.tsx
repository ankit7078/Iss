import React, { useState } from "react";
import {
  Home,
  Target,
  MessageSquare,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  selectedPropertyId?: number;
}

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  show: boolean;
}

function Tooltip({ children, content, show }: TooltipProps) {
  if (!show) return <>{children}</>;
  return (
    <div className="relative group">
      {children}
      <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 pointer-events-none">
        {content}
      </div>
    </div>
  );
}

const navigation = [
  { name: "Dashboard", id: "dashboard", icon: Home, type: "route", path: "/dashboard" },
  { name: "Analytics", id: "analytics", icon: BarChart3, type: "route", path: "/analytics" },
  { name: "Enquiry", id: "enquiry", icon: MessageSquare, type: "tab", tabKey: "enquiry" },
  { name: "Basic Details", id: "basic_details", icon: MessageSquare, type: "tab", tabKey: "basic_details" },
  { name: "Location", id: "location", icon: MessageSquare, type: "tab", tabKey: "location" },
  { name: "Working Hours", id: "working_hours", icon: MessageSquare, type: "tab", tabKey: "working_hours" },
  { name: "Accommodation", id: "accommodation", icon: MessageSquare, type: "tab", tabKey: "accommodation" },
  { name: "Amenities", id: "amenities", icon: MessageSquare, type: "tab", tabKey: "amenities" },
  { name: "Teachers", id: "teachers", icon: MessageSquare, type: "tab", tabKey: "teachers" },
  { name: "Courses", id: "courses", icon: MessageSquare, type: "tab", tabKey: "courses" },
  { name: "Gallery", id: "gallery", icon: MessageSquare, type: "tab", tabKey: "gallery" },
  { name: "Reviews", id: "reviews", icon: MessageSquare, type: "tab", tabKey: "reviews" },
  { name: "Faqs", id: "faqs", icon: MessageSquare, type: "tab", tabKey: "faqs" },
  { name: "Certification", id: "certification", icon: MessageSquare, type: "tab", tabKey: "certification" },
  { name: "Hiring", id: "hiring", icon: MessageSquare, type: "tab", tabKey: "hiring" },
  { name: "Application", id: "application", icon: MessageSquare, type: "tab", tabKey: "application" },
  { name: "Seo", id: "seo", icon: MessageSquare, type: "tab", tabKey: "seo" },
  { name: "Coupons", id: "coupons", icon: MessageSquare, type: "tab", tabKey: "coupons" },
];

export function Sidebar({
  currentPage,
  isCollapsed,
  onToggleCollapse,
  selectedPropertyId = 1,
}: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("Yoga Niketan Ashram");

  const properties = ["Yoga Niketan Ashram", "Om Yoga School", "Rishikesh Retreat"];

  const MobileToggle = () => (
    <button
      onClick={() => setIsMobileOpen(!isMobileOpen)}
      className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
    >
      {isMobileOpen ? <X className="w-5 h-5 text-gray-600 dark:text-gray-400" /> : <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />}
    </button>
  );

  const MobileOverlay = () =>
    isMobileOpen && (
      <div
        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={() => setIsMobileOpen(false)}
      />
    );

  const SidebarContent = () => (
    <>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between px-2 py-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          {(!isCollapsed || isMobileOpen) && (
            <span className="text-xl font-bold text-gray-900 dark:text-white">LeadFlow</span>
          )}
        </div>
        <button
          onClick={onToggleCollapse}
          className="hidden lg:block p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-400" /> : <ChevronLeft className="w-5 h-5 text-gray-500 dark:text-gray-400" />}
        </button>
      </div>

      {/* Property Selector */}
      <div className="p-3 relative">
        <div
          className={`flex items-center justify-between border rounded-full px-3 py-2 cursor-pointer bg-white dark:bg-gray-800 dark:border-gray-700 hover:border-blue-500 ${
            isCollapsed && !isMobileOpen ? "justify-center" : ""
          }`}
          onClick={() => setSearchOpen(!searchOpen)}
        >
          {!isCollapsed && !isMobileOpen && (
            <input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="flex-1 outline-none text-sm bg-transparent text-gray-900 dark:text-white"
            />
          )}
          <ChevronDownIcon className="w-4 h-4 text-gray-500 dark:text-gray-300" />
        </div>
        {searchOpen && (
          <div className="absolute mt-1 w-full bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md shadow-lg z-50">
            {properties
              .filter((p) => p.toLowerCase().includes(searchValue.toLowerCase()))
              .map((p, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 text-sm dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-gray-700 cursor-pointer"
                  onClick={() => {
                    setSearchValue(p);
                    setSearchOpen(false);
                  }}
                >
                  {p}
                </div>
              ))}
            <div
              className="px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
              onClick={() => {
                setSearchValue("");
                setSearchOpen(false);
              }}
            >
              Add New Property
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item, index) => {
          const isActive = currentPage === item.id;
          const linkTo =
            item.type === "route"
              ? item.path
              : `/property/view/${selectedPropertyId}?tab=${item.tabKey}`;
          return (
            <Tooltip key={index} content={item.name} show={isCollapsed && !isMobileOpen}>
              <Link
                to={linkTo}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                } ${isCollapsed && !isMobileOpen ? "justify-center" : ""}`}
              >
                <item.icon className={`w-5 h-5 ${isCollapsed && !isMobileOpen ? "" : "mr-3"}`} />
                {(!isCollapsed || isMobileOpen) && item.name}
              </Link>
            </Tooltip>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      <MobileToggle />
      <MobileOverlay />
      <div
        className={`hidden lg:flex bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-64"
        } flex-col`}
      >
        <SidebarContent />
      </div>
      <div
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } flex flex-col`}
      >
        <SidebarContent />
      </div>
    </>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
