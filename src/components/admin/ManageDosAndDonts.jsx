import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import AdminLayout from '../../layouts/AdminLayout';
import { Plus, Trash2, CheckCircle, XCircle } from 'lucide-react';

const ManageDosAndDonts = () => {
  const { dosAndDonts, addDosAndDontsItem, deleteDosAndDontsItem } = useAdmin();
  const [formData, setFormData] = useState({
    category: 'Cyclone',
    type: 'do',
    description: '',
    icon: ''
  });

  const categories = ['Cyclone', 'Earthquake', 'Flood', 'Landslide', 'Fire', 'Tsunami'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.description) {
      alert('Please enter a description');
      return;
    }

    await addDosAndDontsItem(formData.category, {
      type: formData.type,
      description: formData.description,
      icon: formData.icon || (formData.type === 'do' ? 'check' : 'x')
    });

    setFormData({
      ...formData,
      description: '',
      icon: ''
    });
    alert('Item added successfully!');
  };

  const handleDelete = async (category, itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      await deleteDosAndDontsItem(category, itemId);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Do's & Don'ts</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Plus className="h-5 w-5 mr-2" />
              Add New Item
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="do"
                      checked={formData.type === 'do'}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="mr-2"
                    />
                    <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
                    Do
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="dont"
                      checked={formData.type === 'dont'}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="mr-2"
                    />
                    <XCircle className="h-4 w-4 text-red-600 mr-1" />
                    Don't
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </button>
            </form>
          </div>

          {/* Items List */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Existing Items</h2>
            
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {categories.map(category => {
                const items = dosAndDonts[category] || [];
                if (items.length === 0) return null;

                return (
                  <div key={category} className="border-b border-gray-200 pb-4">
                    <h3 className="font-semibold text-gray-700 mb-2">{category}</h3>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-start justify-between p-3 rounded ${
                            item.type === 'do' ? 'bg-green-50' : 'bg-red-50'
                          }`}
                        >
                          <div className="flex items-start flex-1">
                            {item.type === 'do' ? (
                              <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                            )}
                            <p className="text-sm text-gray-700">{item.description}</p>
                          </div>
                          <button
                            onClick={() => handleDelete(category, item.id)}
                            className="ml-2 text-red-600 hover:text-red-800 flex-shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {Object.values(dosAndDonts).every(items => items.length === 0) && (
              <p className="text-gray-500 text-center py-8">No items added yet.</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ManageDosAndDonts;
