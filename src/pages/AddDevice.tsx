import React, { useState } from 'react';
import { Info, Download, HelpCircle, AlertTriangle, ChevronRight } from 'lucide-react';

const AddDevice: React.FC = () => {
  const [showWarning, setShowWarning] = useState(true);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center text-sm text-gray-600">
        <span>Dashboard</span>
        <ChevronRight size={16} className="mx-2" />
        <span className="text-gray-900 font-medium">Add phone</span>
      </div>

      {/* Warning Banner */}
      {showWarning && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
          <div className="flex items-start">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Important Information - Regular Connection Required
              </h3>
              <p className="text-yellow-700 mb-2">
                For customers using the free offer, without connecting to the site{' '}
                <span className="font-semibold">7 days from the last login</span>, the target phone will be automatically deleted.
              </p>
              <p className="text-yellow-700 mb-4">
                For customers using the basic or premium offer, without connecting to the site{' '}
                <span className="font-semibold">for a month from the last login</span>, the target phone will be automatically deleted.
              </p>
              <div className="flex space-x-3">
                <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                  MORE INFORMATION
                </button>
                <button 
                  onClick={() => setShowWarning(false)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  OK I UNDERSTOOD
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Phone Section */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-blue-600 font-bold">📱</span>
          </div>
          <h1 className="text-xl font-semibold text-blue-600 uppercase tracking-wide">
            Add a phone to your account
          </h1>
        </div>

        <div className="max-w-3xl">
          <p className="text-gray-700 text-center mb-8 text-lg leading-relaxed">
            Add a phone to your account, for that you just need to download and install the application on the phone you want to follow.
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
              <div className="text-center flex-1">
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Please read and follow all steps correctly before downloading and installing the application.</span>
                </p>
                <p className="text-gray-600">
                  If this is not done, the application may not work properly.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button className="flex items-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors">
              <HelpCircle className="mr-2" size={20} />
              HELP FOR INSTALLATION
            </button>
            <button className="flex items-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors">
              <Download className="mr-2" size={20} />
              DOWNLOAD APPLICATION
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Installation Steps</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                <li>Download the application</li>
                <li>Enable installation from unknown sources</li>
                <li>Install the application on target device</li>
                <li>Grant all required permissions</li>
                <li>The device will appear in your dashboard</li>
              </ol>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">System Requirements</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Android 4.4 or higher</li>
                <li>• At least 50MB free storage</li>
                <li>• Internet connection required</li>
                <li>• Location services enabled</li>
                <li>• Administrative privileges</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDevice;