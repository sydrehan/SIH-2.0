import { useState } from 'react';
import UserLayout from '../../layouts/UserLayout';
import { useAdmin } from '../../contexts/AdminContext';
import DisasterInfoPanel from './DisasterInfoPanel';
import { MapPin, Search, AlertTriangle, Waves, Wind, Mountain } from 'lucide-react';

const MapView = () => {
  const { disasters } = useAdmin();
  const [selectedDisaster, setSelectedDisaster] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapZoom, setMapZoom] = useState(1);

  const disastersArray = Object.values(disasters);

  const getDisasterIcon = (type) => {
    switch (type) {
      case 'Earthquake':
        return AlertTriangle;
      case 'Flood':
        return Waves;
      case 'Cyclone':
        return Wind;
      case 'Landslide':
        return Mountain;
      default:
        return MapPin;
    }
  };

  const getDisasterColor = (severity) => {
    switch (severity) {
      case 'Very High':
        return 'danger';
      case 'High':
        return 'warning';
      case 'Medium':
        return 'primary';
      default:
        return 'success';
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Simulate zoom animation
      setMapZoom(1.5);
      setTimeout(() => setMapZoom(1), 500);
      
      // Find disaster matching search
      const found = disastersArray.find(d => 
        d.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
      if (found) {
        setSelectedDisaster(found);
      }
    }
  };

  return (
    <UserLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Disaster Map of India</h1>
        <p className="text-gray-600 mb-6">
          View disaster-prone areas and safety information across India
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a location..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Search
            </button>
          </form>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div 
                className="relative bg-gray-100 rounded-lg overflow-hidden transition-transform duration-500"
                style={{ 
                  height: '600px',
                  transform: `scale(${mapZoom})`
                }}
              >
                {/* Map Placeholder - In production, use Mapbox/Leaflet */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Interactive Map Placeholder</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Integrate with Mapbox or Leaflet for production
                    </p>
                  </div>
                </div>

                {/* Disaster Markers */}
                {disastersArray.map((disaster, index) => {
                  const Icon = getDisasterIcon(disaster.type);
                  const color = getDisasterColor(disaster.severity);
                  
                  // Simple positioning for demo (in production, use actual lat/lng)
                  const positions = [
                    { top: '20%', left: '30%' },
                    { top: '40%', left: '70%' },
                    { top: '60%', left: '50%' },
                    { top: '30%', left: '60%' },
                    { top: '50%', left: '25%' },
                    { top: '70%', left: '45%' }
                  ];
                  const position = positions[index % positions.length];

                  return (
                    <button
                      key={disaster.id}
                      onClick={() => setSelectedDisaster(disaster)}
                      className={`absolute transform -translate-x-1/2 -translate-y-1/2 group`}
                      style={position}
                    >
                      <div className={`w-10 h-10 bg-${color}-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform cursor-pointer animate-pulse`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        {disaster.location}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <div className="flex items-center">
                  <AlertTriangle className="w-5 h-5 text-warning-600 mr-2" />
                  <span className="text-gray-700">Earthquake</span>
                </div>
                <div className="flex items-center">
                  <Waves className="w-5 h-5 text-primary-600 mr-2" />
                  <span className="text-gray-700">Flood</span>
                </div>
                <div className="flex items-center">
                  <Wind className="w-5 h-5 text-danger-600 mr-2" />
                  <span className="text-gray-700">Cyclone</span>
                </div>
                <div className="flex items-center">
                  <Mountain className="w-5 h-5 text-success-600 mr-2" />
                  <span className="text-gray-700">Landslide</span>
                </div>
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-1">
            {selectedDisaster ? (
              <DisasterInfoPanel
                disaster={selectedDisaster}
                onClose={() => setSelectedDisaster(null)}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Disaster Information</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Click on a marker to view detailed information about disaster-prone areas.
                </p>
                
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900 text-sm">Quick Stats</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-danger-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-danger-600">
                        {disastersArray.filter(d => d.severity === 'Very High').length}
                      </div>
                      <div className="text-xs text-danger-800">Very High Risk</div>
                    </div>
                    <div className="bg-warning-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-warning-600">
                        {disastersArray.filter(d => d.severity === 'High').length}
                      </div>
                      <div className="text-xs text-warning-800">High Risk</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default MapView;
