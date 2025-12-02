import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Shield, Users } from 'lucide-react';

const RoleSelection = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = async (role) => {
    await login(role);
    const redirectPath = role === 'admin' ? '/admin' : '/user/dashboard';
    navigate(redirectPath);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            Disaster Preparedness Portal
          </h1>
          <p className="text-lg text-gray-700">
            Government of India - National Disaster Management Authority
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* User Panel Card */}
          <button
            onClick={() => handleRoleSelect('user')}
            className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 text-left group"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6 group-hover:bg-primary-200 transition-colors">
              <Users className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Citizen Portal
            </h2>
            <p className="text-gray-600 mb-4">
              Access training materials, take mock drills, view disaster maps, and submit safety reports.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                Training Videos
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                Mock Drills & Quizzes
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                Interactive Disaster Map
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                Report Safety Concerns
              </li>
            </ul>
            <div className="mt-6 text-primary-600 font-semibold group-hover:text-primary-700">
              Enter as Citizen →
            </div>
          </button>

          {/* Admin Panel Card */}
          <button
            onClick={() => handleRoleSelect('admin')}
            className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 text-left group"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-danger-100 rounded-full mb-6 group-hover:bg-danger-200 transition-colors">
              <Shield className="w-8 h-8 text-danger-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Admin Portal
            </h2>
            <p className="text-gray-600 mb-4">
              Manage content, monitor user activity, moderate reports, and update disaster information.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-danger-500 rounded-full mr-2"></span>
                Content Management
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-danger-500 rounded-full mr-2"></span>
                User Monitoring
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-danger-500 rounded-full mr-2"></span>
                Report Moderation
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-danger-500 rounded-full mr-2"></span>
                Disaster Data Updates
              </li>
            </ul>
            <div className="mt-6 text-danger-600 font-semibold group-hover:text-danger-700">
              Enter as Admin →
            </div>
          </button>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>This is a mock authentication system for demonstration purposes.</p>
          <p className="mt-2">Emergency Helpline: <span className="font-semibold text-danger-600">112</span> | Disaster Management: <span className="font-semibold text-danger-600">1078</span></p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
