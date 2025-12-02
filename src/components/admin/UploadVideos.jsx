import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import AdminLayout from '../../layouts/AdminLayout';
import { Upload, Trash2, Edit, Video } from 'lucide-react';

const UploadVideos = () => {
  const { videos, addVideo, deleteVideo } = useAdmin();
  const [formData, setFormData] = useState({
    title: '',
    category: 'Cyclone',
    description: '',
    videoUrl: '',
    thumbnailUrl: ''
  });

  const categories = ['Cyclone', 'Earthquake', 'Flood', 'Landslide', 'Fire', 'Tsunami'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.category || !formData.description || !formData.videoUrl) {
      alert('Please fill in all required fields');
      return;
    }

    await addVideo(formData);
    setFormData({
      title: '',
      category: 'Cyclone',
      description: '',
      videoUrl: '',
      thumbnailUrl: ''
    });
    alert('Video uploaded successfully!');
  };

  const handleDelete = async (videoId) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      await deleteVideo(videoId);
    }
  };

  const videoList = Object.values(videos);

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Upload Videos</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Upload className="h-5 w-5 mr-2" />
              Upload New Video
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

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
                <label className="block text-sm font-medium text-gray-700 mb-1">Video URL *</label>
                <input
                  type="url"
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/video.mp4"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail URL</label>
                <input
                  type="url"
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/thumbnail.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="4"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Video
              </button>
            </form>
          </div>

          {/* Video List */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Uploaded Videos</h2>
            
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {videoList.map((video) => (
                <div key={video.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Video className="h-4 w-4 text-blue-500 mr-2" />
                        <h3 className="font-semibold text-gray-800">{video.title}</h3>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{video.description}</p>
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {video.category}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDelete(video.id)}
                      className="ml-2 text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {videoList.length === 0 && (
              <p className="text-gray-500 text-center py-8">No videos uploaded yet.</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default UploadVideos;
