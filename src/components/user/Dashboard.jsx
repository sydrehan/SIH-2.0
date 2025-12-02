import UserLayout from '../../layouts/UserLayout';
import { useAuth } from '../../contexts/AuthContext';
import { Video, ClipboardCheck, Map, BookOpen, FileText, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser } = useAuth();

  const quickAccessCards = [
    {
      title: 'Training Videos',
      description: 'Watch educational videos on disaster preparedness',
      icon: Video,
      link: '/user/training-videos',
      color: 'primary'
    },
    {
      title: 'Mock Drills',
      description: 'Test your knowledge with interactive quizzes',
      icon: ClipboardCheck,
      link: '/user/mock-drills',
      color: 'success'
    },
    {
      title: 'Disaster Map',
      description: 'View disaster information across India',
      icon: Map,
      link: '/user/map',
      color: 'warning'
    },
    {
      title: "Do's & Don'ts",
      description: 'Learn safety guidelines for emergencies',
      icon: BookOpen,
      link: '/user/dos-and-donts',
      color: 'primary'
    },
    {
      title: 'My Reports',
      description: 'Submit and track your safety reports',
      icon: FileText,
      link: '/user/my-reports',
      color: 'success'
    },
    {
      title: 'Emergency Info',
      description: 'Quick access to emergency contacts',
      icon: AlertTriangle,
      link: '/user/help',
      color: 'danger'
    }
  ];

  const colorClasses = {
    primary: 'bg-primary-100 text-primary-600',
    success: 'bg-success-100 text-success-600',
    warning: 'bg-warning-100 text-warning-600',
    danger: 'bg-danger-100 text-danger-600',
  };

  return (
    <UserLayout>
      <div>
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome, {currentUser?.name}!
          </h1>
          <p className="text-gray-600">
            Stay prepared and informed about disaster management and safety measures.
          </p>
        </div>

        {/* Emergency Banner */}
        <div className="bg-danger-50 border-l-4 border-danger-500 p-4 mb-8 rounded-r-lg">
          <div className="flex items-start">
            <AlertTriangle className="w-6 h-6 text-danger-600 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-danger-900 font-semibold mb-1">Emergency Helplines</h3>
              <p className="text-danger-800 text-sm">
                National Emergency: <span className="font-bold">112</span> | 
                Disaster Management: <span className="font-bold">1078</span> | 
                Ambulance: <span className="font-bold">108</span> | 
                Fire: <span className="font-bold">101</span>
              </p>
            </div>
          </div>
        </div>

        {/* Quick Access Cards */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickAccessCards.map((card) => (
              <Link
                key={card.link}
                to={card.link}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${colorClasses[card.color]} group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="mt-8 bg-primary-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-primary-900 mb-4">Safety Tips</h2>
          <ul className="space-y-2 text-primary-800">
            <li className="flex items-start">
              <span className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2"></span>
              <span>Always keep an emergency kit ready with essential supplies</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2"></span>
              <span>Know your evacuation routes and emergency meeting points</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2"></span>
              <span>Stay informed about weather alerts and disaster warnings</span>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2"></span>
              <span>Practice disaster drills regularly with your family</span>
            </li>
          </ul>
        </div>
      </div>
    </UserLayout>
  );
};

export default Dashboard;
