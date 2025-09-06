import  { useState } from 'react';
import { Target, Users, TrendingUp, DollarSign, Star, ThermometerSun, Snowflake, CheckCircle } from 'lucide-react';
import { MetricCard } from '../components/dashboard/MetricCard';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const metrics = [
    {
      title: 'Total Leads',
      value: '1,247',
      change: '15%',
      changeType: 'increase' as const,
      icon: Target,
      iconColor: 'bg-blue-600'
    },
    {
      title: 'Team Members',
      value: '24',
      change: '8%',
      changeType: 'increase' as const,
      icon: Users,
      iconColor: 'bg-green-600'
    },
    {
      title: 'Conversion Rate',
      value: '32.5%',
      change: '5%',
      changeType: 'increase' as const,
      icon: TrendingUp,
      iconColor: 'bg-purple-600'
    },
    {
      title: 'Revenue',
      value: '$89,420',
      change: '12%',
      changeType: 'increase' as const,
      icon: DollarSign,
      iconColor: 'bg-orange-600'
    }
  ];

  const leadDistribution = [
    { label: 'Hot', count: 156, color: 'bg-red-500', icon: ThermometerSun },
    { label: 'Warm', count: 289, color: 'bg-orange-500', icon: Star },
    { label: 'Cold', count: 234, color: 'bg-blue-500', icon: Snowflake },
    { label: 'Converted', count: 568, color: 'bg-green-500', icon: CheckCircle }
  ];

  const leadSources = [
    { name: 'Google Ads', value: 342, color: 'bg-blue-500', percentage: 28 },
    { name: 'Facebook', value: 298, color: 'bg-green-500', percentage: 24 },
    { name: 'Website', value: 234, color: 'bg-orange-500', percentage: 19 },
    { name: 'Referrals', value: 189, color: 'bg-red-500', percentage: 15 },
    { name: 'Direct', value: 154, color: 'bg-purple-500', percentage: 12 },
    { name: 'Other', value: 89, color: 'bg-cyan-500', percentage: 7 }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'recent-leads', label: 'Recent Leads' },
    { id: 'team-performance', label: 'Team Performance' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Lead Distribution */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Lead Distribution</h3>
              <div className="space-y-4">
                {leadDistribution.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <div className="flex items-center space-x-2">
                        <item.icon className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</span>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{item.count}</span>
                  </div>
                ))}
              </div>
              
              {/* Pie Chart Representation */}
              <div className="mt-6 flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">1247</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Sources */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Lead Sources</h3>
              <div className="space-y-4">
                {leadSources.map((source, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{source.name}</span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">{source.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${source.color}`}
                        style={{ width: `${source.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'recent-leads':
        return (
          <div className="text-center py-12">
            <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Recent leads content coming soon</p>
          </div>
        );
      case 'team-performance':
        return (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Team performance content coming soon</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}