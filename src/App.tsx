import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AddDevice from './pages/AddDevice';
import SMSData from './pages/SMS/SMSData';
import SMSAlert from './pages/SMS/SMSAlert';
import MMS from './pages/MMS';
import Calls from './pages/Calls';
import Locations from './pages/Locations';
import Pictures from './pages/Pictures';
import Apps from './pages/Apps';
import Calendar from './pages/Calendar';
import Contacts from './pages/Contacts';
import SiteWeb from './pages/SiteWeb';
import Clipboard from './pages/Clipboard';
import Screenshot from './pages/Screenshot';
import InstantMessaging from './pages/InstantMessaging';
import RemoteControl from './pages/RemoteControl';
import LiveViewing from './pages/LiveViewing';
import FileExplorer from './pages/FileExplorer';
import ScheduleRestriction from './pages/ScheduleRestriction';
import SMSCommands from './pages/SMSCommands';
import Statistics from './pages/Statistics';
import MyAccount from './pages/MyAccount';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'add-device':
        return <AddDevice />;
      case 'sms-data':
        return <SMSData />;
      case 'sms-alert':
        return <SMSAlert />;
      case 'mms':
        return <MMS />;
      case 'calls':
        return <Calls />;
      case 'locations':
        return <Locations />;
      case 'pictures':
        return <Pictures />;
      case 'apps':
        return <Apps />;
      case 'calendar':
        return <Calendar />;
      case 'contacts':
        return <Contacts />;
      case 'site-web':
        return <SiteWeb />;
      case 'clipboard':
        return <Clipboard />;
      case 'screenshot':
        return <Screenshot />;
      case 'instant-messaging':
        return <InstantMessaging />;
      case 'remote-control':
        return <RemoteControl />;
      case 'live-viewing':
        return <LiveViewing />;
      case 'file-explorer':
        return <FileExplorer />;
      case 'schedule-restriction':
        return <ScheduleRestriction />;
      case 'sms-commands':
        return <SMSCommands />;
      case 'statistics':
        return <Statistics />;
      case 'my-account':
        return <MyAccount />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;