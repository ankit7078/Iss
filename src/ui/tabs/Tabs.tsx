import { useEffect, useState, ReactNode } from "react";
import { useSearchParams } from "react-router-dom";

interface Tab {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultActive?: string;
  queryKey?: string;
}

export function Tabs({ tabs, defaultActive, queryKey = "tab" }: TabsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab =
    searchParams.get(queryKey) ||
    defaultActive ||
    (tabs.length > 0 ? tabs[0].id : "");

  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tabFromUrl = searchParams.get(queryKey);
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams, queryKey, activeTab]);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    searchParams.set(queryKey, tabId);
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Tab headers */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex space-x-8 px-6 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content */}
      <div>{tabs.find((t) => t.id === activeTab)?.content}</div>
    </div>
  );
}
