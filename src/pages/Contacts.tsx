import React from 'react';
import { Users, Search, Filter, Phone, Mail } from 'lucide-react';

const Contacts: React.FC = () => {
  const contacts = [
    { id: 1, name: 'Alice Johnson', phone: '+1 555-0123', email: 'alice@example.com' },
    { id: 2, name: 'Bob Smith', phone: '+1 555-0456', email: 'bob@example.com' },
    { id: 3, name: 'Carol Brown', phone: '+1 555-0789', email: 'carol@example.com' },
    { id: 4, name: 'David Wilson', phone: '+1 555-0321', email: 'david@example.com' }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Contacts</h1>
        <p className="text-gray-600">View contact list from the monitored device</p>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search contacts..."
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
          {contacts.map((contact) => (
            <div key={contact.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{contact.name}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center">
                          <Phone size={12} className="text-gray-400 mr-1" />
                          <span className="text-sm text-gray-500">{contact.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Mail size={12} className="text-gray-400 mr-1" />
                          <span className="text-sm text-gray-500">{contact.email}</span>
                        </div>
                      </div>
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

export default Contacts;