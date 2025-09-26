import React from 'react';
import { Clock, Plus, CreditCard as Edit, Trash2 } from 'lucide-react';

const ScheduleRestriction: React.FC = () => {
  const schedules = [
    { id: 1, name: 'School Hours', time: '8:00 AM - 3:00 PM', days: 'Mon-Fri', status: 'Active' },
    { id: 2, name: 'Bedtime', time: '10:00 PM - 6:00 AM', days: 'Daily', status: 'Active' },
    { id: 3, name: 'Study Time', time: '7:00 PM - 9:00 PM', days: 'Mon-Thu', status: 'Inactive' }
  ];

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Schedule Restriction</h1>
            <p className="text-gray-600">Set time-based restrictions for device usage</p>
          </div>
          <button className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            <Plus size={16} className="mr-2" />
            Add Schedule
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Current Schedules</h3>
        </div>

        <div className="divide-y divide-gray-200">
          {schedules.map((schedule) => (
            <div key={schedule.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <Clock className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{schedule.name}</h4>
                    <p className="text-sm text-gray-500">{schedule.time} • {schedule.days}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    schedule.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {schedule.status}
                  </span>
                  <button className="p-1 text-blue-600 hover:text-blue-800">
                    <Edit size={16} />
                  </button>
                  <button className="p-1 text-red-600 hover:text-red-800">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start">
          <Clock className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">How Schedule Restrictions Work</h4>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• Device access is blocked during scheduled restriction times</li>
              <li>• Emergency calls and contacts can still be made</li>
              <li>• Restrictions apply to apps, internet, and device functions</li>
              <li>• Schedules can be temporarily overridden if needed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleRestriction;