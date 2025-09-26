import React, { useState } from 'react';
import { AlertTriangle, Search, ChevronRight, Download, Plus } from 'lucide-react';

const SMSAlert: React.FC = () => {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [newKeyword, setNewKeyword] = useState('');

  const alertData = [
    {
      id: 1,
      keyword: 'DRUG',
      date: '2019/03/29 14:16:55',
      active: true
    },
    {
      id: 2,
      keyword: 'SEX',
      date: '2019/03/13 12:56:58',
      active: true
    },
    {
      id: 3,
      keyword: 'JOHN',
      date: '2019/01/06 13:46:05',
      active: true
    },
    {
      id: 4,
      keyword: 'KISSES',
      date: '2016/05/24 21:38:53',
      active: false
    }
  ];

  const filteredData = alertData.filter(alert => 
    alert.keyword.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      // Add keyword logic here
      setNewKeyword('');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Dashboard</span>
            <ChevronRight size={16} />
            <span className="text-gray-900 font-medium">SMS Alert</span>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center">
              <Download size={16} className="mr-2" />
              INSTALL APPLICATION FREE
            </button>
            <button className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors">
              QUIT DEMO
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-sm">
          {/* SMS Alert Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-cyan-500" />
                <h2 className="text-lg font-medium text-cyan-500">SMS ALERT</h2>
              </div>
              <button className="border border-red-300 text-red-600 px-4 py-2 rounded-md text-sm hover:bg-red-50 transition-colors">
                TOOLS
              </button>
            </div>
          </div>

          {/* Info Section */}
          <div className="px-6 py-4 bg-blue-50 border-b border-gray-200">
            <p className="text-sm text-gray-700 text-center">
              <strong>To receive alerts, install the application on your own phone.</strong> You will receive a notification when a keyword is found in an SMS.
            </p>
            <div className="flex justify-center mt-3">
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                DOWNLOAD SMS ALERT APP
              </button>
            </div>
            <p className="text-xs text-gray-600 text-center mt-2">
              See the end of the page to add a keyword.
            </p>
          </div>

          {/* Controls */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <select 
                    value={entriesPerPage}
                    onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm w-64"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Keyword
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Active
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((alert) => (
                  <tr key={alert.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                        alert.keyword === 'DRUG' ? 'bg-blue-100 text-blue-800' :
                        alert.keyword === 'SEX' ? 'bg-cyan-100 text-cyan-800' :
                        alert.keyword === 'JOHN' ? 'bg-blue-100 text-blue-800' :
                        'bg-cyan-100 text-cyan-800'
                      }`}>
                        {alert.keyword}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{alert.date}</td>
                    <td className="px-6 py-4">
                      <input 
                        type="checkbox" 
                        checked={alert.active}
                        className="rounded border-gray-300"
                        readOnly
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Filter Row */}
          <div className="px-6 py-4 border-t border-gray-200 bg-red-50">
            <div className="flex items-center space-x-4">
              <button className="p-2 text-red-600 hover:bg-red-100 rounded">
                <AlertTriangle size={16} />
              </button>
              <input type="text" placeholder="Keyword" className="border border-gray-300 rounded px-3 py-1 text-sm" />
              <input type="text" placeholder="Date" className="border border-gray-300 rounded px-3 py-1 text-sm" />
            </div>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing 1 to 4 of 4 entries
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">‹</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">‹‹</button>
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">››</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">›</button>
            </div>
          </div>

          {/* Add Keyword Section */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Add a keyword"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm w-64"
                />
                <button
                  onClick={handleAddKeyword}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm flex items-center"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SMSAlert;