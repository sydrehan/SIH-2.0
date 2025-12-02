import { useState, useMemo } from 'react';
import UserLayout from '../../layouts/UserLayout';
import { useAdmin } from '../../contexts/AdminContext';
import { Link } from 'react-router-dom';
import { Play, Clock } from 'lucide-react';

const TrainingVideos = () => {
  const { videos } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(Object.values(videos).map(v => v.category))];
    return cats;
  }, [videos]);

  // Filter videos by category
  const filteredVideos = useMemo(() => {
    const videoArray = Object.values(videos);
    if (selectedCategory === 'All') {
      return videoArray;
    }
    return videoArray.filter(v => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  // Group videos by category for display
  const groupedVideos = useMemo(() => {
    const groups = {};
    filteredVideos.forEach(video => {
      if (!groups[video.category]) {
        groups[video.category] = [];
      }
      groups[video.category].push(video);
    });
    return groups;
  }, [filteredVideos]);

  return (
    <UserLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Training Videos</h1>
        <p className="text-gray-600 mb-6">
          Learn disaster preparedness through educational videos
        </p>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Videos Grid */}
        {Object.keys(groupedVideos).length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600">No videos available in this category.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedVideos).map(([category, categoryVideos]) => (
              <div key={category}>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryVideos.map(video => (
                    <Link
                      key={video.id}
                      to={`/user/training-videos/${video.id}`}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
                    >
                      {/* Thumbnail */}
                      <div className="relative aspect-video bg-gray-200">
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                          <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110">
                            <Play className="w-8 h-8 text-white ml-1" fill="white" />
                          </div>
                        </div>
                        {video.duration && (
                          <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {video.duration}
                          </div>
                        )}
                      </div>

                      {/* Video Info */}
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                          {video.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {video.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-xs text-primary-600 font-medium">
                            {video.category}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  );
};

export default TrainingVideos;
