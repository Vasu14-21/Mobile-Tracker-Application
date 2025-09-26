import React from 'react';
import { MapPin, Search, Filter, Navigation } from 'lucide-react';

const Locations: React.FC = () => {
  const locations = [
    {
      id: 1,
      address: '123 Main Street, New York, NY 10001',
      coordinates: '40.7128° N, 74.0060° W',
      time: '2 hours ago',
      accuracy: 'High'
    },
    {
      id: 2,
      address: '456 Central Park West, New York, NY 10024',
      coordinates: '40.7812° N, 73.9665° W',
      time: '4 hours ago',
      accuracy: 'Medium'
    },
    {
      id: 3,
      address: '789 Broadway, New York, NY 10003',
      coordinates: '40.7505° N, 73.9934° W',
      time: '6 hours ago',
      accuracy: 'High'
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Locations</h1>
        <p className="text-gray-600">Track device locations and movement history</p>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search locations..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full sm:w-80 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex space-x-2">
              <button className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Navigation size={16} className="mr-2" />
                Live Track
              </button>
              <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Filter size={16} className="mr-2" />
                Filter
              </button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {locations.map((location) => (
            <div key={location.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-blue-100 rounded-full">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{location.address}</p>
                      <p className="text-sm text-gray-500">{location.coordinates}</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-xs text-gray-500">{location.time}</p>
                      <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${
                        location.accuracy === 'High' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {location.accuracy} Accuracy
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-gray-50">
          <div className="w-full h-64 bg-gray-300 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-2" />
              <p className="text-gray-600">Map view would be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Locations;