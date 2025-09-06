import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface TableButtonProps {
  buttontype?: "button" | "link";
  href?: string;
  onClick?: () => void;
  Icon: LucideIcon;
  tooltip?: string;
  color?: string;
  size?: string;
}

export function TableButton({
  buttontype = "button",
  href,
  onClick,
  Icon,
  tooltip = "",
  color = "gray",
  size = "sm",
}: TableButtonProps) {
  const colors: Record<string, string> = {
    red: "bg-red-100 hover:bg-red-800 text-red-950 hover:text-red-100",
    green:
      "bg-green-100 hover:bg-green-800 text-green-950 hover:text-green-100",
    blue: "bg-blue-100 hover:bg-blue-800 text-blue-950 hover:text-blue-100",
    gray: "bg-gray-100 hover:bg-gray-800 text-gray-950 hover:text-gray-100",
  };

  const sizes: Record<string, string> = {
    sm: "p-1 w-8 h-8",
    md: "p-2 w-10 h-10",
  };

  const content = (
    <div className="flex items-center justify-center w-full h-full">
      <Icon className="w-4 h-4" />
    </div>
  );

  if (buttontype === "link") {
    if (!href) throw new Error("Prop `href` is required when type='link'");
    return (
      <Link
        to={href}
        title={tooltip}
        className={`${colors[color]} ${sizes[size]} rounded-lg flex items-center justify-center transition-colors`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      title={tooltip}
      className={`${colors[color]} ${sizes[size]} rounded-lg flex items-center justify-center transition-colors`}
    >
      {content}
    </button>
  );
}

export default TableButton;
