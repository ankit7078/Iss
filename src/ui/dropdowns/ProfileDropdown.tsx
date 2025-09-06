import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import { ChevronDown, LucideIcon } from "lucide-react";

interface DropdownItemBase {
  label: string;
  icon?: LucideIcon;
}

interface DropdownLink extends DropdownItemBase {
  type: "link";
  to: string;
}

interface DropdownButton extends DropdownItemBase {
  type: "button";
  onClick: () => void;
  danger?: boolean;
}

type DropdownItem = DropdownLink | DropdownButton;

interface ProfileDropdownProps {
  username: string | undefined;
  avatarUrl: string;
  items: DropdownItem[];
}

export function ProfileDropdown({
  username,
  avatarUrl,
  items,
}: ProfileDropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center space-x-2 p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
      >
        <img
          src={avatarUrl}
          alt={username}
          className="w-8 h-8 rounded-full object-cover"
        />
        <span className="hidden sm:block text-sm font-medium">{username}</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-2">
            {items.map((item, idx) =>
              item.type === "link" ? (
                <Link
                  key={idx}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="w-full flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  {item.icon && (
                    <span className="mr-3">
                      <item.icon className="w-4 h-4" />
                    </span>
                  )}
                  {item.label}
                </Link>
              ) : (
                <button
                  key={idx}
                  onClick={() => {
                    item.onClick();
                    setOpen(false);
                  }}
                  className={`w-full flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
                    item.danger
                      ? "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {item.icon && (
                    <span className="mr-3">
                      <item.icon className="w-4 h-4" />
                    </span>
                  )}
                  {item.label}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
