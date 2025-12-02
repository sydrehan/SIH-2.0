import { useLocation, useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import UserLayout from '../../layouts/UserLayout';
import { Award, RotateCcw } from 'lucide-react';

const MockDrillResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, correct, wrong, skipped, total, drillTitle } = location.state || {};

  if (!location.state) {
    navigate('/user/mock-drills');
    return null;
  }

  const data = [
    { name: 'Correct', value: correct, color: '#10b981' },
    { name: 'Wrong', value: wrong, color: '#ef4444' },
    { name: 'Skipped', value: skipped, color: '#f59e0b' }
  ];

  const getScoreMessage = () => {
    if (score >= 80) return { text: 'Excellent!', color: 'text-green-600' };
    if (score >= 60) return { text: 'Good Job!', color: 'text-blue-600' };
    if (score >= 40) return { text: 'Keep Practicing!', color: 'text-yellow-600' };
    return { text: 'Need Improvement', color: 'text-red-600' };
  };

  const scoreMessage = getScoreMessage();

  return (
    <UserLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <Award className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h1>
            <h2 className="text-xl text-gray-600">{drillTitle}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Score Display */}
            <div className="text-center">
              <div className="mb-4">
                <div className="text-6xl font-bold text-blue-600 mb-2">{score.toFixed(0)}%</div>
                <div className={`text-2xl font-semibold ${scoreMessage.color}`}>
                  {scoreMessage.text}
                </div>
              </div>

              <div className="space-y-2 text-left bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Questions:</span>
                  <span className="font-semibold">{total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-600">Correct:</span>
                  <span className="font-semibold text-green-600">{correct}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Wrong:</span>
                  <span className="font-semibold text-red-600">{wrong}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yellow-600">Skipped:</span>
                  <span className="font-semibold text-yellow-600">{skipped}</span>
                </div>
              </div>
            </div>

            {/* Pie Chart */}
            <div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate('/user/mock-drills')}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 flex items-center justify-center"
            >
              <RotateCcw className="h-5 w-5 mr-2" />
              Back to Mock Drills
            </button>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default MockDrillResults;
