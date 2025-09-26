import React from 'react';
import { 
  Home, MessageSquare, Mail, Phone, MapPin, Image, Grid3x3, 
  Calendar, Users, Globe, Clipboard, Camera, MessageCircle, 
  Settings, Eye, FolderOpen, Clock, Command, BarChart3, User,
  ChevronDown, ChevronRight, Database, AlertTriangle
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
  const [expandedMenus, setExpandedMenus] = React.useState<string[]>(['sms']);

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { 
      id: 'sms', 
      label: 'SMS', 
      icon: MessageSquare, 
      hasSubmenu: true,
      submenu: [
        { id: 'sms-data', label: 'Data', icon: Database },
        { id: 'sms-alert', label: 'SMS Alert', icon: AlertTriangle }
      ]
    },
    { id: 'mms', label: 'MMS', icon: Mail },
    { id: 'calls', label: 'Calls', icon: Phone },
    { id: 'locations', label: 'Locations', icon: MapPin },
    { id: 'pictures', label: 'Pictures', icon: Image },
    { id: 'apps', label: 'Apps', icon: Grid3x3 },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'site-web', label: 'Site Web', icon: Globe },
    { id: 'clipboard', label: 'Clipboard', icon: Clipboard },
    { id: 'screenshot', label: 'Screenshot', icon: Camera },
    { id: 'instant-messaging', label: 'Instant messaging', icon: MessageCircle },
    { id: 'remote-control', label: 'Remote control', icon: Settings },
    { id: 'live-viewing', label: 'Live viewing', icon: Eye },
    { id: 'file-explorer', label: 'File Explorer', icon: FolderOpen },
    { id: 'schedule-restriction', label: 'Schedule restriction', icon: Clock },
    { id: 'sms-commands', label: 'SMS Commands', icon: Command },
    { id: 'statistics', label: 'Statistics', icon: BarChart3 },
    { id: 'my-account', label: 'My account', icon: User },
  ];

  return (
    <div className="w-64 bg-slate-700 text-white flex flex-col">
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isExpanded = expandedMenus.includes(item.id);
            const isActive = currentPage === item.id || (item.submenu && item.submenu.some(sub => sub.id === currentPage));
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => item.hasSubmenu ? toggleMenu(item.id) : onNavigate(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-colors ${
                    isActive
                      ? 'bg-cyan-500 text-white'
                      : 'text-slate-300 hover:bg-slate-600 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <IconComponent size={20} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  {item.hasSubmenu && (
                    isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                  )}
                </button>
                
                {item.hasSubmenu && isExpanded && (
                  <ul className="mt-2 ml-4 space-y-1">
                    {item.submenu?.map((subItem) => {
                      const SubIconComponent = subItem.icon;
                      return (
                        <li key={subItem.id}>
                          <button
                            onClick={() => onNavigate(subItem.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-left transition-colors ${
                              currentPage === subItem.id
                                ? 'bg-slate-600 text-white'
                                : 'text-slate-400 hover:bg-slate-600 hover:text-white'
                            }`}
                          >
                            <SubIconComponent size={16} />
                            <span className="text-sm">{subItem.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;