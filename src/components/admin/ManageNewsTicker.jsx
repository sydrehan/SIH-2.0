import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import AdminLayout from '../../layouts/AdminLayout';
import { Plus, Trash2, AlertCircle } from 'lucide-react';

const ManageNewsTicker = () => {
  const { newsTicker, addNewsTickerItem, deleteNewsTickerItem, getActiveNewsItems } = useAdmin();
  const [formData, setFormData] = useState({
    text: '',
    priority: 1
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.text) {
      alert('Please enter alert text');
      return;
    }

    await addNewsTickerItem(formData);
    setFormData({ text: '', priority: 1 });
    alert('News ticker item added successfully!');
  };

  const handleDelete = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this news ticker item?')) {
      await deleteNewsTickerItem(itemId);
    }
  };

  const activeNews = getActiveNewsItems();

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage News Ticker</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Plus className="h-5 w-5 mr-2" />
              Add News Ticker Item
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Alert Text *</label>
                <textarea
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Enter alert or announcement text..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority Level *</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value={1}>High Priority (1)</option>
                  <option value={2}>Medium Priority (2)</option>
                  <option value={3}>Low Priority (3)</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">Lower numbers appear first in the ticker</p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add to Ticker
              </button>
            </form>
          </div>

          {/* News List */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Current News Items</h2>
            
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {activeNews.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          item.priority === 1 ? 'bg-red-100 text-red-800' :
                          item.priority === 2 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          Priority {item.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{item.text}</p>
                      <p className="text-xs text-gray-500">
                        Added: {new Date(item.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="ml-2 text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {activeNews.length === 0 && (
              <p className="text-gray-500 text-center py-8">No news ticker items yet.</p>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Ticker Preview</h2>
          <div className="bg-red-600 text-white py-2 px-4 rounded overflow-hidden">
            <div className="animate-marquee whitespace-nowrap">
              {activeNews.map((item, index) => (
                <span key={item.id}>
                  {item.text}
                  {index < activeNews.length - 1 && ' • '}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ManageNewsTicker;
