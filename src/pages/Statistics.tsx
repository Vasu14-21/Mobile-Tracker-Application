import React from 'react';
import { BarChart3, TrendingUp, Users, Clock, MessageSquare, Phone } from 'lucide-react';

const Statistics: React.FC = () => {
  const stats = [
    { label: 'Total Messages', value: '1,247', change: '+12%', icon: MessageSquare, color: 'blue' },
    { label: 'Phone Calls', value: '89', change: '-3%', icon: Phone, color: 'green' },
    { label: 'Screen Time', value: '6.2h', change: '+8%', icon: Clock, color: 'purple' },
    { label: 'Apps Used', value: '23', change: '+2%', icon: Users, color: 'orange' }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return { bg: 'bg-blue-100', text: 'text-blue-600' };
      case 'green':
        return { bg: 'bg-green-100', text: 'text-green-600' };
      case 'purple':
        return { bg: 'bg-purple-100', text: 'text-purple-600' };
      case 'orange':
        return { bg: 'bg-orange-100', text: 'text-orange-600' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-600' };
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Statistics</h1>
        <p className="text-gray-600">Device usage analytics and reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          const colors = getColorClasses(stat.color);
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${colors.bg} rounded-full`}>
                  <IconComponent className={`h-6 w-6 ${colors.text}`} />
                </div>
                <div className={`flex items-center text-sm ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp size={16} className="mr-1" />
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Daily Activity</h3>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <BarChart3 className="mx-auto h-12 w-12 mb-2" />
                <p>Activity Chart</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">App Usage</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                { app: 'WhatsApp', usage: '2.5h', percentage: 65 },
                { app: 'Instagram', usage: '1.8h', percentage: 45 },
                { app: 'Chrome', usage: '1.2h', percentage: 30 },
                { app: 'YouTube', usage: '0.7h', percentage: 20 }
              ].map((app, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{app.app}</p>
                    <p className="text-xs text-gray-500">{app.usage}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{ width: `${app.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 w-8">{app.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;