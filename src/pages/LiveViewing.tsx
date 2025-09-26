import React from 'react';
import { Eye, Play, Pause, Camera, Video } from 'lucide-react';

const LiveViewing: React.FC = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Live Viewing</h1>
        <p className="text-gray-600">View the device screen in real-time</p>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Device Screen</h3>
              <p className="text-sm text-gray-600">Real-time screen viewing</p>
            </div>
            <div className="flex space-x-2">
              <button className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                <Play size={16} className="mr-2" />
                Start Live View
              </button>
              <button className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Camera size={16} className="mr-2" />
                Take Screenshot
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <Eye className="mx-auto h-16 w-16 mb-4 text-gray-400" />
              <h4 className="text-xl font-semibold mb-2">Live View Not Active</h4>
              <p className="text-gray-400">Click "Start Live View" to begin real-time screen monitoring</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Status:</span>
              <span className="px-2 py-1 bg-red-100 text-red-800 text-sm rounded-full">Disconnected</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Quality:</span>
              <select className="border border-gray-300 rounded-md px-3 py-1 text-sm">
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveViewing;