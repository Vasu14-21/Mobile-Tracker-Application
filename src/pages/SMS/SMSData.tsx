import React, { useState } from 'react';
import { MessageSquare, Search, ChevronRight, Download, Settings } from 'lucide-react';

const SMSData: React.FC = () => {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  const smsData = [
    {
      id: 1,
      type: 'OUTGOING',
      name: 'Samantha',
      message: 'Hello, how are you doing ? Are you coming tonight ?',
      number: '0656160387',
      date: '2019/03/25 15:46:15',
      address: 'Chicago, Illinois, États-Unis'
    },
    {
      id: 2,
      type: 'INCOMING',
      name: 'Samantha',
      message: 'Hello John :)',
      number: '0656160387',
      date: '2019/03/25 15:45:02',
      address: 'Chicago, Illinois, États-Unis'
    },
    {
      id: 3,
      type: 'INCOMING',
      name: 'Samantha',
      message: 'Yes of course :)',
      number: '0656160387',
      date: '2019/03/25 10:46:58',
      address: 'Chicago, Illinois, États-Unis'
    }
  ];

  const filteredData = smsData.filter(sms => 
    sms.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sms.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sms.number.includes(searchTerm)
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Dashboard</span>
            <ChevronRight size={16} />
            <span className="text-gray-900 font-medium">SMS</span>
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
          {/* SMS Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5 text-cyan-500" />
                <h2 className="text-lg font-medium text-cyan-500">SMS</h2>
              </div>
              <button className="border border-red-300 text-red-600 px-4 py-2 rounded-md text-sm hover:bg-red-50 transition-colors flex items-center">
                <Settings size={16} className="mr-2" />
                TOOLS
              </button>
            </div>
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
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Message
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Address
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((sms) => (
                  <tr key={sms.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                        sms.type === 'OUTGOING' 
                          ? 'bg-cyan-100 text-cyan-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {sms.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{sms.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">{sms.message}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{sms.number}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{sms.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{sms.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Filter Row */}
          <div className="px-6 py-4 border-t border-gray-200 bg-red-50">
            <div className="flex items-center space-x-4">
              <button className="p-2 text-red-600 hover:bg-red-100 rounded">
                <MessageSquare size={16} />
              </button>
              <input type="text" placeholder="Name" className="border border-gray-300 rounded px-3 py-1 text-sm" />
              <input type="text" placeholder="Message" className="border border-gray-300 rounded px-3 py-1 text-sm flex-1" />
              <input type="text" placeholder="Number" className="border border-gray-300 rounded px-3 py-1 text-sm" />
              <input type="text" placeholder="Date" className="border border-gray-300 rounded px-3 py-1 text-sm" />
              <input type="text" placeholder="Address" className="border border-gray-300 rounded px-3 py-1 text-sm" />
            </div>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing 1 to 3 of 3 entries
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">‹</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">‹‹</button>
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">››</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">›</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SMSData;