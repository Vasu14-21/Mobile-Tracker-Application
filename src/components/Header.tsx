import React from 'react';
import { User, ShoppingCart, LogOut } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-700 text-white p-4 flex justify-between items-center">
      <div className="flex items-center">
        <div className="w-6 h-6 bg-blue-500 rounded-full mr-2"></div>
        <h1 className="text-xl font-semibold">MobileTracker</h1>
        <span className="text-sm text-blue-300 ml-2">free</span>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-slate-600 rounded-lg transition-colors">
          <User size={20} />
        </button>
        <button className="p-2 hover:bg-slate-600 rounded-lg transition-colors">
          <ShoppingCart size={20} />
        </button>
        <button className="p-2 hover:bg-slate-600 rounded-lg transition-colors">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;