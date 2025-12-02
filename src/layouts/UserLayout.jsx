import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import NewsTicker from '../components/common/NewsTicker';
import { Home, Video, BookOpen, Map, CheckSquare, FileText, HelpCircle } from 'lucide-react';

const UserLayout = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/user/dashboard', label: 'Dashboard', icon: Home },
    { path: '/user/training-videos', label: 'Training Videos', icon: Video },
    { path: '/user/mock-drills', label: 'Mock Drills', icon: BookOpen },
    { path: '/user/map', label: 'Map of India', icon: Map },
    { path: '/user/dos-and-donts', label: "Do's & Don'ts", icon: CheckSquare },
    { path: '/user/my-reports', label: 'My Reports', icon: FileText },
    { path: '/user/help', label: 'Help/About', icon: HelpCircle }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <NewsTicker />
      
      <div className="flex">
        <Sidebar
          menuItems={menuItems}
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          currentPath={location.pathname}
        />
        
        <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
