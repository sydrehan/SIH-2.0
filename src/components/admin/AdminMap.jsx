import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import AdminLayout from '../../layouts/AdminLayout';
import { MapPin, Filter, Save, X } from 'lucide-react';

const AdminMap = () => {
  const { disasters, updateDisaster } = useAdmin();
  const [selectedDisaster, setSelectedDisaster] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [editData, setEditData] = useState(null);

  const disasterTypes = ['Cyclone', 'Flood', 'Landslide', 'Earthquake', 'Fire', 'Tsunami'];

  const filteredDisasters = Object.values(disasters).filter(
    d => filterType === 'all' || d.type === filterType
  );

  const handleDisasterClick = (disaster) => {
    setSelectedDisaster(disaster);
    setEditData({ ...disaster });
  };

  const handleSave = async () => {
    if (editData) {
      await updateDisaster(editData.id, editData);
      setSelectedDisaster(editData);
      alert('Disaster information updated successfully!');
    }
  };

  const handleClose = () => {
    setSelectedDisaster(null);
    setEditData(null);
  };

  const getDisasterColor = (type) => {
    const colors = {
      Cyclone: 'bg-blue-500',
      Flood: 'bg-cyan-500',
      Landslide: 'bg-yellow-600',
      Earthquake: 'bg-red-500',
      Fire: 'bg-orange-500',
      Tsunami: 'bg-indigo-500'
    };
    return colors[type] || 'bg-gray-500';
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Admin Map</h1>
          
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-600" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Disasters</option>
              {disasterTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <div className="relative bg-gray-100 rounded-lg h-[600px] overflow-hidden">
              {/* Map Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <MapPin className="h-16 w-16 mx-auto mb-2" />
                  <p>Interactive Map of India</p>
                  <p className="text-sm">(Map integration placeholder)</p>
                </div>
              </div>

              {/* Disaster Markers */}
              <div className="absolute inset-0 p-8">
                {filteredDisasters.map((disaster, index) => (
                  <button
                    key={disaster.id}
                    onClick={() => handleDisasterClick(disaster)}
                    className={`absolute ${getDisasterColor(disaster.type)} text-white rounded-full p-3 shadow-lg hover:scale-110 transition-transform`}
                    style={{
                      left: `${(index * 15 + 20) % 80}%`,
                      top: `${(index * 20 + 15) % 70}%`
                    }}
                    title={disaster.location}
                  >
                    <MapPin className="h-6 w-6" />
                  </button>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-3">
              {disasterTypes.map(type => (
                <div key={type} className="flex items-center">
                  <div className={`w-4 h-4 ${getDisasterColor(type)} rounded-full mr-2`}></div>
                  <span className="text-sm text-gray-600">{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Details Panel */}
          <div className="bg-white rounded-lg shadow-md p-6">
            {selectedDisaster && editData ? (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">Edit Disaster Info</h2>
                  <button onClick={handleClose} className="text-gray-600 hover:text-gray-800">
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                    <select
                      value={editData.type}
                      onChange={(e) => setEditData({ ...editData, type: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {disasterTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      value={editData.location}
                      onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Basic Info</label>
                    <textarea
                      value={editData.info}
                      onChange={(e) => setEditData({ ...editData, info: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Best Practices</label>
                    <textarea
                      value={editData.bestPractices}
                      onChange={(e) => setEditData({ ...editData, bestPractices: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Safe Actions</label>
                    <textarea
                      value={editData.safeActions}
                      onChange={(e) => setEditData({ ...editData, safeActions: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                    />
                  </div>

                  <button
                    onClick={handleSave}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <MapPin className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p>Click on a disaster marker to view and edit details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminMap;
