import { useState, useMemo } from 'react';
import UserLayout from '../../layouts/UserLayout';
import { useAdmin } from '../../contexts/AdminContext';
import { CheckCircle, XCircle } from 'lucide-react';

const DosAndDonts = () => {
  const { dosAndDonts } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState('earthquake');

  // Get unique categories
  const categories = useMemo(() => {
    return Object.keys(dosAndDonts);
  }, [dosAndDonts]);

  // Get items for selected category
  const categoryItems = dosAndDonts[selectedCategory] || [];
  
  const dos = categoryItems.filter(item => item.type === 'do');
  const donts = categoryItems.filter(item => item.type === 'dont');

  return (
    <UserLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Do's & Don'ts</h1>
        <p className="text-gray-600 mb-6">
          Essential safety guidelines for different disaster scenarios
        </p>

        {/* Category Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors capitalize ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {categoryItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600">No guidelines available for this category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Do's Section */}
            <div>
              <div className="bg-success-50 border-l-4 border-success-500 p-4 mb-4 rounded-r-lg">
                <h2 className="text-xl font-bold text-success-900 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2" />
                  Do's
                </h2>
              </div>
              
              <div className="space-y-3">
                {dos.length === 0 ? (
                  <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-600">
                    No do's available
                  </div>
                ) : (
                  dos.map(item => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start">
                        <div className="w-10 h-10 bg-success-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                          <CheckCircle className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900 font-medium">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Don'ts Section */}
            <div>
              <div className="bg-danger-50 border-l-4 border-danger-500 p-4 mb-4 rounded-r-lg">
                <h2 className="text-xl font-bold text-danger-900 flex items-center">
                  <XCircle className="w-6 h-6 mr-2" />
                  Don'ts
                </h2>
              </div>
              
              <div className="space-y-3">
                {donts.length === 0 ? (
                  <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-600">
                    No don'ts available
                  </div>
                ) : (
                  donts.map(item => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start">
                        <div className="w-10 h-10 bg-danger-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                          <XCircle className="w-6 h-6 text-danger-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900 font-medium">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Emergency Contact */}
        <div className="mt-8 bg-warning-50 rounded-lg p-6">
          <h3 className="font-semibold text-warning-900 mb-3">
            Emergency Contacts
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="font-bold text-warning-900">National Emergency</div>
              <div className="text-warning-800">112</div>
            </div>
            <div>
              <div className="font-bold text-warning-900">Disaster Management</div>
              <div className="text-warning-800">1078</div>
            </div>
            <div>
              <div className="font-bold text-warning-900">Ambulance</div>
              <div className="text-warning-800">108</div>
            </div>
            <div>
              <div className="font-bold text-warning-900">Fire</div>
              <div className="text-warning-800">101</div>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default DosAndDonts;
