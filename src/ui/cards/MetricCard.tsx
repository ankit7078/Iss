import { LucideIcon, TrendingUp, TrendingDown, Box } from "lucide-react";

interface MetricData {
  title?: string;
  value?: number;
  change?: number;
  changeType?: string;
  icon?: LucideIcon;
  iconColor?: string;
}

interface MetricCardProps {
  data: MetricData;
}

export function MetricCard({ data }: MetricCardProps) {
  const {
    title = "No Title",
    value = 0,
    change,
    changeType,
    icon: Icon = Box,
    iconColor = "bg-gray-400",
  } = data;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {value}
          </p>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          {change && (
            <div className="flex items-center mt-2">
              {changeType === "increase" ? (
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
              )}
              <span
                className={`text-sm font-medium ${
                  changeType === "increase" ? "text-green-600" : "text-red-600"
                }`}
              >
                {change}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                vs last month
              </span>
            </div>
          )}
        </div>
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconColor}`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
