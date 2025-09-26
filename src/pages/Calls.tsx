import React from 'react';
import { Phone, Search, Filter, PhoneIncoming, PhoneOutgoing, PhoneMissed } from 'lucide-react';

const Calls: React.FC = () => {
  const calls = [
    {
      id: 1,
      contact: 'Mom',
      phone: '+1 555-0123',
      type: 'incoming',
      duration: '5:32',
      time: '1 hour ago'
    },
    {
      id: 2,
      contact: 'Office',
      phone: '+1 555-0456',
      type: 'outgoing',
      duration: '12:45',
      time: '3 hours ago'
    },
    {
      id: 3,
      contact: 'Unknown',
      phone: '+1 555-0789',
      type: 'missed',
      duration: '0:00',
      time: '5 hours ago'
    }
  ];

  const getCallIcon = (type: string) => {
    switch (type) {
      case 'incoming':
        return <PhoneIncoming className="h-5 w-5 text-green-600" />;
      case 'outgoing':
        return <PhoneOutgoing className="h-5 w-5 text-blue-600" />;
      case 'missed':
        return <PhoneMissed className="h-5 w-5 text-red-600" />;
      default:
        return <Phone className="h-5 w-5 text-gray-600" />;
    }
  };

  const getCallBg = (type: string) => {
    switch (type) {
      case 'incoming':
        return 'bg-green-100';
      case 'outgoing':
        return 'bg-blue-100';
      case 'missed':
        return 'bg-red-100';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Call Logs</h1>
        <p className="text-gray-600">Monitor all phone call activity</p>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search calls..."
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
          {calls.map((call) => (
            <div key={call.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-full ${getCallBg(call.type)}`}>
                  {getCallIcon(call.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{call.contact}</p>
                      <p className="text-sm text-gray-500">{call.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-900">{call.duration}</p>
                      <p className="text-xs text-gray-500">{call.time}</p>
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

export default Calls;