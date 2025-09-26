import React from 'react';
import { Globe, Search, Filter, ExternalLink } from 'lucide-react';

const SiteWeb: React.FC = () => {
  const browsing = [
    { id: 1, url: 'https://www.google.com', title: 'Google', time: '1 hour ago' },
    { id: 2, url: 'https://www.facebook.com', title: 'Facebook', time: '2 hours ago' },
    { id: 3, url: 'https://www.youtube.com', title: 'YouTube', time: '3 hours ago' },
    { id: 4, url: 'https://www.amazon.com', title: 'Amazon', time: '4 hours ago' }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Web Browsing</h1>
        <p className="text-gray-600">Monitor web browsing history and activity</p>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search browsing history..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full sm:w-80 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter size={16} className="mr-2" />
              Filter
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {browsing.map((item) => (
            <div key={item.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Globe className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-500 break-all">{item.url}</p>
                    </div>
                    <div className="flex items-center ml-4">
                      <span className="text-xs text-gray-500 mr-2">{item.time}</span>
                      <ExternalLink size={16} className="text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SiteWeb;