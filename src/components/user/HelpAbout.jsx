import UserLayout from '../../layouts/UserLayout';
import { Phone, Mail, MapPin, Info, AlertTriangle } from 'lucide-react';

const HelpAbout = () => {
  return (
    <UserLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Help & About</h1>

        {/* About Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center mb-4">
            <Info className="h-6 w-6 text-blue-600 mr-2" />
            <h2 className="text-2xl font-semibold text-gray-800">About This Portal</h2>
          </div>
          <p className="text-gray-600 mb-4">
            The Disaster Preparedness Portal is a comprehensive platform designed to enhance public safety and disaster readiness. 
            Our mission is to educate citizens about disaster preparedness, provide real-time alerts, and facilitate community 
            reporting of safety concerns.
          </p>
          <p className="text-gray-600">
            This portal offers training videos, interactive mock drills, disaster maps, safety guidelines, and a reporting system 
            to help you stay prepared and informed during emergencies.
          </p>
        </div>

        {/* How to Use */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">How to Use This Portal</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">📚 Training Videos</h3>
              <p className="text-gray-600">Browse and watch educational videos organized by disaster type to learn proper safety procedures.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">📝 Mock Drills</h3>
              <p className="text-gray-600">Test your knowledge with interactive quizzes and track your preparedness score.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">🗺️ Map of India</h3>
              <p className="text-gray-600">View disaster information across different regions and learn about local risks.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">✅ Do's & Don'ts</h3>
              <p className="text-gray-600">Quick reference guide for appropriate actions during different disaster scenarios.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">📸 My Reports</h3>
              <p className="text-gray-600">Submit reports with images and location information to contribute to community safety.</p>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center mb-4">
            <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
            <h2 className="text-2xl font-semibold text-gray-800">Emergency Contacts</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center p-4 bg-red-50 rounded-lg">
              <Phone className="h-5 w-5 text-red-600 mr-3" />
              <div>
                <p className="font-semibold text-gray-800">Emergency Services</p>
                <p className="text-2xl font-bold text-red-600">112</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-blue-50 rounded-lg">
              <Phone className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="font-semibold text-gray-800">Disaster Management</p>
                <p className="text-2xl font-bold text-blue-600">1078</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-orange-50 rounded-lg">
              <Phone className="h-5 w-5 text-orange-600 mr-3" />
              <div>
                <p className="font-semibold text-gray-800">Fire Services</p>
                <p className="text-2xl font-bold text-orange-600">101</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-green-50 rounded-lg">
              <Phone className="h-5 w-5 text-green-600 mr-3" />
              <div>
                <p className="font-semibold text-gray-800">Ambulance</p>
                <p className="text-2xl font-bold text-green-600">102</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Us</h2>
          <div className="space-y-3">
            <div className="flex items-center text-gray-600">
              <Mail className="h-5 w-5 mr-3 text-blue-600" />
              <span>support@disaster-portal.gov.in</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Phone className="h-5 w-5 mr-3 text-blue-600" />
              <span>1800-XXX-XXXX (Toll Free)</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-3 text-blue-600" />
              <span>National Disaster Management Authority, New Delhi, India</span>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default HelpAbout;
