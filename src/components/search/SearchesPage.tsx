import { useState, useMemo } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function SearchesPage({ onNavigate }) {
  const [compareEnabled, setCompareEnabled] = useState(false);
  const [timeRange, setTimeRange] = useState("All Time");

  const labels = useMemo(
    () => ["2025-06", "2025-06-07", "2025-06-14", "2025-06-21", "2025-06-28", "2025-07"],
    []
  );

  const datasets = useMemo(() => {
    const mainDataset = {
      label: "Yoga", // still needed for data but won't show in chart
      data: [2, 1.8, 1.5, 1.4, 1.2, 1],
      borderColor: "#3b82f6",
      backgroundColor: "rgba(59, 130, 246, 0.5)",
      fill: true,
      borderWidth: 3,
      pointRadius: 4,
      pointBackgroundColor: "#3b82f6",
      tension: 0.4
    };
    const compareDataset = {
      label: "Meditation",
      data: [1, 1.2, 1.4, 1.3, 1.6, 1.8],
      borderColor: "#10b981",
      backgroundColor: "rgba(16, 185, 129, 0.5)",
      fill: true,
      borderWidth: 3,
      pointRadius: 4,
      pointBackgroundColor: "#10b981",
      tension: 0.4
    };
    return compareEnabled ? [mainDataset, compareDataset] : [mainDataset];
  }, [compareEnabled]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false // hide the "Yoga" label
        },
        title: {
          display: false // remove "Search Trends"
        }
      },
      scales: {
      
      }
    }),
    []
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span className="text-blue-600 dark:text-blue-400">Dashboard</span>
            <span>/</span>
            <span className="text-blue-600 dark:text-blue-400">Searches</span>
            <span>/</span>
            <span>hatha</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Searches</h1>
        </div>
        <button
          onClick={() => onNavigate("dashboard")}
          className="inline-flex items-center px-4 py-2 rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>
      </div>

      {/* Info + Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div></div> {/* Removed the <h2> yoga heading */}
            <div className="flex items-center space-x-4">
              {/* Compare toggle */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCompareEnabled(!compareEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    compareEnabled ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      compareEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
                <span className="text-sm text-gray-700 dark:text-gray-300">Compare</span>
              </div>

              {/* Time range */}
              <div className="relative">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 pr-8 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All Time</option>
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                  <option>Last year</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Chart */}
          <div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4"
            style={{ height: "400px" }}
          >
            <Line options={options} data={{ labels, datasets }} />
          </div>
        </div>
      </div>
    </div>
  );
}
