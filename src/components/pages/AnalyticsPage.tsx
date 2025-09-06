import React from 'react';
import { BarChart3, TrendingUp, Users, Target, Calendar, Download } from 'lucide-react';

export function AnalyticsPage() {
  const analyticsData = [
    { month: 'Jan', leads: 245, conversions: 42, revenue: 15600 },
    { month: 'Feb', leads: 298, conversions: 58, revenue: 21400 },
    { month: 'Mar', leads: 342, conversions: 67, revenue: 24800 },
    { month: 'Apr', leads: 389, conversions: 82, revenue: 30200 },
    { month: 'May', leads: 421, conversions: 94, revenue: 34600 },
    { month: 'Jun', leads: 467, conversions: 108, revenue: 39800 }
  ];

  const keyMetrics = [
    {
      title: 'Total Leads Generated',
      value: '2,162',
      change: '+18.2%',
      period: 'Last 6 months',
      icon: Target,
      color: 'bg-blue-600'
    },
    {
      title: 'Conversion Rate',
      value: '23.4%',
      change: '+4.1%',
      period: 'This month',
      icon: TrendingUp,
      color: 'bg-green-600'
    },
    {
      title: 'Active Team Members',
      value: '24',
      change: '+2',
      period: 'This quarter',
      icon: Users,
      color: 'bg-purple-600'
    },
    {
      title: 'Revenue Generated',
      value: '$166,400',
      change: '+22.5%',
      period: 'Last 6 months',
      icon: BarChart3,
      color: 'bg-orange-600'
    }
  ];

  const topSources = [
    { name: 'Google Ads', leads: 842, percentage: 39, color: 'bg-blue-500' },
    { name: 'Facebook Ads', leads: 567, percentage: 26, color: 'bg-green-500' },
    { name: 'Organic Search', leads: 423, percentage: 20, color: 'bg-purple-500' },
    { name: 'Referrals', leads: 234, percentage: 11, color: 'bg-orange-500' },
    { name: 'Direct Traffic', leads: 96, percentage: 4, color: 'bg-red-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-400">Track your performance and growth metrics</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
            <Calendar className="w-4 h-4 mr-2" />
            Last 6 Months
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {keyMetrics.map((metric, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{metric.value}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  <span className="text-sm font-medium text-green-600">{metric.change}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">{metric.period}</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${metric.color}`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead Generation Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Lead Generation Trend</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {analyticsData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-900 dark:text-white w-8">{data.month}</span>
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${(data.leads / 500) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white min-w-[3rem] text-right">{data.leads}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Lead Sources */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Lead Sources</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topSources.map((source, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{source.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{source.leads} leads</span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">{source.percentage}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${source.color} transition-all duration-300`}
                      style={{ width: `${source.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Conversion Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Monthly Performance Overview</h3>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Month</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Leads</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Conversions</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Rate</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Revenue</th>
                </tr>
              </thead>
              <tbody className="space-y-3">
                {analyticsData.map((data, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-3 text-sm font-medium text-gray-900 dark:text-white">{data.month}</td>
                    <td className="py-3 text-sm text-gray-600 dark:text-gray-400">{data.leads}</td>
                    <td className="py-3 text-sm text-gray-600 dark:text-gray-400">{data.conversions}</td>
                    <td className="py-3 text-sm text-gray-600 dark:text-gray-400">
                      {((data.conversions / data.leads) * 100).toFixed(1)}%
                    </td>
                    <td className="py-3 text-sm font-medium text-green-600 dark:text-green-400">
                      ${data.revenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}