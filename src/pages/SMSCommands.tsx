import React from 'react';
import { Command, Send, MessageSquare, Settings } from 'lucide-react';

const SMSCommands: React.FC = () => {
  const commands = [
    { command: 'LOCATE', description: 'Get current device location', example: 'Send: LOCATE' },
    { command: 'RING', description: 'Make device ring for 30 seconds', example: 'Send: RING' },
    { command: 'LOCK', description: 'Lock the device remotely', example: 'Send: LOCK [password]' },
    { command: 'WIPE', description: 'Wipe device data (use with caution)', example: 'Send: WIPE CONFIRM' }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">SMS Commands</h1>
        <p className="text-gray-600">Send remote commands via SMS messages</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Send Command</h3>
            <p className="text-sm text-gray-600">Send an SMS command to the monitored device</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Command
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Select a command...</option>
                  {commands.map((cmd, index) => (
                    <option key={index} value={cmd.command}>{cmd.command} - {cmd.description}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Parameters (if required)
                </label>
                <input
                  type="text"
                  placeholder="e.g., password for LOCK command"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="w-full flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Send size={16} className="mr-2" />
                Send Command
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Available Commands</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {commands.map((cmd, index) => (
              <div key={index} className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-1 bg-blue-100 rounded">
                    <Command className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900">{cmd.command}</h4>
                    <p className="text-sm text-gray-600 mt-1">{cmd.description}</p>
                    <p className="text-xs text-gray-500 mt-1 font-mono bg-gray-100 px-2 py-1 rounded">
                      {cmd.example}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-start">
          <Settings className="h-5 w-5 text-yellow-600 mt-0.5 mr-3" />
          <div>
            <h4 className="font-semibold text-yellow-800 mb-2">Important Security Notes</h4>
            <ul className="text-yellow-700 text-sm space-y-1">
              <li>• SMS commands require the app to be installed and active on the target device</li>
              <li>• Commands are sent from your registered phone number</li>
              <li>• The WIPE command will permanently delete all data - use with extreme caution</li>
              <li>• Some carriers may charge for SMS messages</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SMSCommands;