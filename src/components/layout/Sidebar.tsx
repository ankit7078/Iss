import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router";
import { SidbarNavigations } from "../../common/RouteData";

interface SidebarProps {
  isCollapsed: boolean;
}

export function Sidebar({ isCollapsed }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const MobileToggle = () => (
    <button
      onClick={() => setIsMobileOpen(!isMobileOpen)}
      className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
    >
      {isMobileOpen ? (
        <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      ) : (
        <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      )}
    </button>
  );

  // Mobile overlay
  const MobileOverlay = () =>
    isMobileOpen && (
      <div
        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={() => setIsMobileOpen(false)}
      />
    );

  // Sidebar inner content
  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center justify-center px-2 py-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        {isCollapsed && !isMobileOpen ? (
          <img
            src="/images/logo/logo2.png"
            alt="Logo Collapsed"
            className="h-8 w-auto"
          />
        ) : (
          <img src="/images/logo/logo.png" alt="Logo" className="h-8 w-auto" />
        )}
      </div>

      {/* Navigation (scrollable) */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-hide">
        {SidbarNavigations.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <div key={index}>
              <Link
                to={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                } ${isCollapsed && !isMobileOpen ? "justify-center" : ""}`}
              >
                <item.icon
                  className={`w-5 h-5 ${
                    isCollapsed && !isMobileOpen ? "" : "mr-3"
                  }`}
                />
                {(!isCollapsed || isMobileOpen) && item.name}
              </Link>
            </div>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      <MobileToggle />
      <MobileOverlay />

      {/* Desktop Sidebar */}
      <div
        className={`hidden lg:flex fixed inset-y-0 left-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-64"
        } flex-col z-40`}
      >
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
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