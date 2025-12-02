import { useMemo } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import StatCard from '../common/StatCard';
import { Users, Award, ClipboardCheck, AlertTriangle } from 'lucide-react';
import usersData from '../../data/users.json';

const AdminDashboard = () => {
  // Calculate statistics
  const stats = useMemo(() => {
    const usersArray = Object.values(usersData);
    
    // Count registered users (excluding admin)
    const registeredUsers = usersArray.filter(u => u.role === 'user').length;
    
    // Calculate average preparation score
    let totalScore = 0;
    let totalDrills = 0;
    usersArray.forEach(user => {
      if (user.mockDrillScores) {
        Object.values(user.mockDrillScores).forEach(drill => {
          totalScore += drill.score;
          totalDrills++;
        });
      }
    });
    const avgScore = totalDrills > 0 ? Math.round((totalScore / totalDrills) * 10) : 0;
    
    // Count total mock drills completed
    const totalMockDrillsCompleted = totalDrills;
    
    // Count active alerts (from news ticker)
    const activeAlerts = 6; // This would come from newsTicker context in production
    
    return {
      registeredUsers,
      avgScore,
      totalMockDrillsCompleted,
      activeAlerts
    };
  }, []);

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 mb-8">Monitor portal activity and manage content</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            label="Registered Users"
            value={stats.registeredUsers}
            color="primary"
          />
          <StatCard
            icon={Award}
            label="Avg Preparation Score"
            value={`${stats.avgScore}/10`}
            color="success"
          />
          <StatCard
            icon={ClipboardCheck}
            label="Mock Drills Completed"
            value={stats.totalMockDrillsCompleted}
            color="warning"
          />
          <StatCard
            icon={AlertTriangle}
            label="Active Alerts"
            value={stats.activeAlerts}
            color="danger"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a
              href="/admin/videos"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
            >
              <div className="text-2xl mb-2">📹</div>
              <div className="font-medium text-gray-900">Upload Videos</div>
            </a>
            <a
              href="/admin/mock-drills"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
            >
              <div className="text-2xl mb-2">📝</div>
              <div className="font-medium text-gray-900">Manage Drills</div>
            </a>
            <a
              href="/admin/reports"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
            >
              <div className="text-2xl mb-2">📋</div>
              <div className="font-medium text-gray-900">Review Reports</div>
            </a>
            <a
              href="/admin/news-ticker"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
            >
              <div className="text-2xl mb-2">📢</div>
              <div className="font-medium text-gray-900">Manage Alerts</div>
            </a>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">System Overview</h2>
          <div className="space-y-4 text-sm text-gray-700">
            <div className="flex items-center justify-between py-2 border-b">
              <span>Total Training Videos</span>
              <span className="font-semibold">6</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span>Total Mock Drills</span>
              <span className="font-semibold">3</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span>Disaster Markers</span>
              <span className="font-semibold">6</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span>Pending Reports</span>
              <span className="font-semibold text-warning-600">2</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
