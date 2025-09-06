import { ArrowLeft, LucideIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface Breadcrumbs {
  label: string;
  path?: string;
}

interface ExtraButton {
  label: string;
  path?: string; // if provided → Link
  onClick?: () => void; // if provided → button
  icon?: LucideIcon;
  variant?: "primary" | "secondary";
}

interface BreadcrumbsProps {
  title: string;
  breadcrumbs: Breadcrumbs[];
  extraButtons?: ExtraButton[]; // now an array
}

export function Breadcrumbs({
  title,
  breadcrumbs,
  extraButtons,
}: BreadcrumbsProps) {
  const navigate = useNavigate();

  const btnBase =
    "inline-flex items-center px-4 py-2 rounded-lg shadow-sm text-sm font-medium transition-colors";

  const btnVariants = {
    primary: "text-white bg-blue-600 hover:bg-blue-700",
    secondary:
      "text-gray-700 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700",
  };

  return (
    <div className="flex items-center justify-between mb-5">
      <div>
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {title}
        </h1>

        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mt-2">
          {breadcrumbs.map((crumb, index) => (
            <span key={index} className="flex items-center space-x-2">
              {crumb.path ? (
                <Link
                  to={crumb.path}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span>{crumb.label}</span>
              )}
              {index < breadcrumbs.length - 1 && <span>/</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Extra buttons */}
        {extraButtons?.map((btn, index) => {
          const Icon = btn.icon; // store the icon component
          return btn.path ? (
            <Link
              key={index}
              to={btn.path}
              className={`${btnBase} ${
                btnVariants[btn.variant || "secondary"]
              }`}
            >
              {Icon && (
                <span className="mr-2">
                  <Icon className="w-4 h-4" />
                </span>
              )}
              {btn.label}
            </Link>
          ) : (
            <button
              key={index}
              onClick={btn.onClick}
              className={`${btnBase} ${
                btnVariants[btn.variant || "secondary"]
              }`}
            >
              {Icon && (
                <span className="mr-2">
                  <Icon className="w-4 h-4" />
                </span>
              )}
              {btn.label}
            </button>
          );
        })}

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className={`${btnBase} ${btnVariants.primary}`}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>
      </div>
    </div>
  );
}
