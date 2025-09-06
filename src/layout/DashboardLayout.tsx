// src/layouts/DashboardLayout.tsx
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/layout/Header";
import { useState } from "react";

function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // ✅ single state
  const location = useLocation();
  const navigate = useNavigate();

  const handleSettingsClick = () => handleNavigate("/settings");
  const handleProfileClick = () => handleNavigate("/profile");

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  const handleToggleCollapse = () => {
    setSidebarCollapsed((prev) => !prev); // ✅ now toggles sidebar
  };

  const getPageTitle = () => {
    const path = location.pathname;
    switch (true) {
      case path === "/dashboard":
        return "Dashboard";
      case path.startsWith("/leads"):
        return "Leads Management";
      case path.startsWith("/users"):
        return "User Management";
      case path.startsWith("/professionals"):
        return "Professionals Management";
      case path.startsWith("/team"):
        return "Team Management";
      case path.startsWith("/analytics"):
        return "Analytics";
      case path.startsWith("/forms"):
        return "Forms";
      case path.startsWith("/user-create"):
        return "Create User";
      case path.startsWith("/user-view"):
        return "User Profile";
      case path.startsWith("/user-edit"):
        return "Edit User";
      case path.startsWith("/searches"):
        return "Searches";
      case path.startsWith("/status"):
        return "Status Management";
      case path.startsWith("/course"):
        return "Course Management";
      case path.startsWith("/category"):
        return "Category Management";
      case path.startsWith("/property"):
        return "Property View";
      case path.startsWith("/enquiry"):
        return "Enquiry Management";
      case path.startsWith("/legal"):
        return "Legal Management";
      case path.startsWith("/blogs"):
        return "Blogs Management";
      case path.startsWith("/events"):
        return "Events Management";
      case path.startsWith("/settings"):
        return "Settings";
      case path.startsWith("/profile"):
        return "Profile";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <Sidebar isCollapsed={sidebarCollapsed} />

      {/* Main content */}
      <div
        className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64"
        }`}
      >
        <Header
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={handleToggleCollapse}
          authUser={null} // ✅ pass real user later
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
