// src/components/layout/Header.tsx
import { Sun, Moon, LogOut, User, Menu, SmilePlus } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { Link } from "react-router-dom"; // ✅ FIXED
import { ProfileDropdown } from "../../ui/dropdowns/ProfileDropdown";
import { UserProps } from "../../types/types";
import { useCallback, useEffect, useState } from "react";
import { FaMagic } from "react-icons/fa";

interface HeaderProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  authUser: UserProps | null;
}

export function Header({ isCollapsed, onToggleCollapse, authUser }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [feedback, setFeedback] = useState("");

  const getFeedback = useCallback(async () => {
    setFeedback(""); // keep empty for now or fetch feedback
  }, [authUser?.uniqueId]);

  useEffect(() => {
    getFeedback();
  }, [getFeedback]);

  const handleLogout = useCallback(async () => {
    console.log("Logout clicked");
  }, []);

  return (
    <header className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Collapse button */}
        <button
          onClick={onToggleCollapse}
          className="p-2 text-gray-500 hover:text-gray-700 
                     dark:text-gray-400 dark:hover:text-gray-300 
                     hover:bg-gray-100 dark:hover:bg-gray-700 
                     rounded-lg transition-colors"
        >
          <Menu />
        </button>

        <div className="flex items-center space-x-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            title="Change Theme"
            className="p-2 text-gray-500 hover:text-gray-700 
                       dark:text-gray-400 dark:hover:text-gray-300 
                       hover:bg-gray-100 dark:hover:bg-gray-700 
                       rounded-lg transition-colors"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Feedback link */}
          {!feedback && (
            <Link
              to="/feedback"
              title="Give Feedback"
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <SmilePlus />
            </Link>
          )}

          {/* Sponsor link */}
          <Link
            to="/sponsor"
            title="Sponsor"
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <FaMagic className="w-5 h-5" />
          </Link>

          {/* Profile dropdown */}
          <ProfileDropdown
            username={authUser?.name}
            avatarUrl={
              authUser?.profile?.[0]
                ? authUser?.isGoogleLogin
                  ? authUser?.profile?.[0]
                  : `${import.meta.env.VITE_MEDIA_URL}/user/${authUser?.profile?.[0]}`
                : "/images/profile.png"
            }
            items={[
              {
                type: "link",
                label: "View Profile",
                icon: User,
                to: "/dashboard/profile",
              },
              {
                type: "button",
                label: "Sign Out",
                icon: LogOut,
                onClick: handleLogout,
                danger: true,
              },
            ]}
          />
        </div>
      </div>
    </header>
  );
}
