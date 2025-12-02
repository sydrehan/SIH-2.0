import { useAdmin } from '../../contexts/AdminContext';
import { useNavigate } from 'react-router-dom';
import UserLayout from '../../layouts/UserLayout';
import { BookOpen, Play } from 'lucide-react';

const MockDrills = () => {
  const { mockDrills } = useAdmin();
  const navigate = useNavigate();
  const drillList = Object.values(mockDrills);

  const handleStartDrill = (drillId) => {
    navigate(`/user/mock-drills/${drillId}`);
  };

  return (
    <UserLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Mock Drills</h1>
        <p className="text-gray-600 mb-8">Test your disaster preparedness knowledge with our interactive quizzes.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drillList.map((drill) => (
            <div key={drill.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                <BookOpen className="h-8 w-8 mb-2" />
                <h3 className="text-xl font-semibold">{drill.title}</h3>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                    {drill.category}
                  </span>
                  <span className="ml-2 text-gray-600 text-sm">10 Questions</span>
                </div>

                <button
                  onClick={() => handleStartDrill(drill.id)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Drill
                </button>
              </div>
            </div>
          ))}
        </div>

        {drillList.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No mock drills available yet.</p>
          </div>
        )}
      </div>
    </UserLayout>
  );
};

export default MockDrills;
