import React from "react";

interface BadgeProps {
  label: string | React.ReactNode;
  color?: string;
  size?: "sm" | "md";
}

export function Badge({ label, color = "gray", size = "sm" }: BadgeProps) {
  const colors: Record<string, string> = {
    green:
      "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    red: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
    yellow:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    gray: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
  };

  const sizes: Record<string, string> = {
    sm: "px-2.5 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${colors[color]} ${sizes[size]}`}
    >
      {label}
    </span>
  );
}

export default Badge;
