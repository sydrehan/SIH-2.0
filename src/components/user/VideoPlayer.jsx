import { useParams, Link, useNavigate } from 'react-router-dom';
import UserLayout from '../../layouts/UserLayout';
import { useAdmin } from '../../contexts/AdminContext';
import { ArrowLeft, Clock, Tag } from 'lucide-react';

const VideoPlayer = () => {
  const { videoId } = useParams();
  const { videos } = useAdmin();
  const navigate = useNavigate();
  
  const video = videos[videoId];

  if (!video) {
    return (
      <UserLayout>
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Video Not Found</h2>
          <p className="text-gray-600 mb-6">The video you're looking for doesn't exist.</p>
          <Link
            to="/user/training-videos"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Training Videos
          </Link>
        </div>
      </UserLayout>
    );
  }

  // Get related videos from same category
  const relatedVideos = Object.values(videos)
    .filter(v => v.category === video.category && v.id !== video.id)
    .slice(0, 3);

  return (
    <UserLayout>
      <div>
        {/* Back Button */}
        <button
          onClick={() => navigate('/user/training-videos')}
          className="flex items-center text-primary-600 hover:text-primary-700 mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Training Videos
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Video Section */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="bg-black rounded-lg overflow-hidden aspect-video mb-6">
              <iframe
                src={video.videoUrl}
                title={video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-2xl font-bold text-gray-900 flex-1">
                  {video.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Tag className="w-4 h-4 mr-2 text-primary-600" />
                  <span className="font-medium text-primary-600">{video.category}</span>
                </div>
                {video.duration && (
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{video.duration}</span>
                  </div>
                )}
              </div>

              <div className="border-t pt-4">
                <h2 className="font-semibold text-gray-900 mb-2">Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {video.description}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar - Related Videos */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Related Videos
              </h2>
              
              {relatedVideos.length === 0 ? (
                <p className="text-gray-600 text-sm">No related videos available.</p>
              ) : (
                <div className="space-y-4">
                  {relatedVideos.map(relatedVideo => (
                    <Link
                      key={relatedVideo.id}
                      to={`/user/training-videos/${relatedVideo.id}`}
                      className="block group"
                    >
                      <div className="flex space-x-3">
                        <div className="relative w-32 h-20 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                          <img
                            src={relatedVideo.thumbnailUrl}
                            alt={relatedVideo.title}
                            className="w-full h-full object-cover"
                          />
                          {relatedVideo.duration && (
                            <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1 rounded">
                              {relatedVideo.duration}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 text-sm line-clamp-2 group-hover:text-primary-600 transition-colors">
                            {relatedVideo.title}
                          </h3>
                          <p className="text-xs text-gray-600 mt-1">
                            {relatedVideo.category}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Safety Tips */}
            <div className="bg-warning-50 rounded-lg p-6 mt-6">
              <h3 className="font-semibold text-warning-900 mb-3">
                Remember
              </h3>
              <ul className="space-y-2 text-sm text-warning-800">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-warning-600 rounded-full mr-2 mt-1.5"></span>
                  <span>Practice what you learn regularly</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-warning-600 rounded-full mr-2 mt-1.5"></span>
                  <span>Share knowledge with family and friends</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-warning-600 rounded-full mr-2 mt-1.5"></span>
                  <span>Stay updated with latest guidelines</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default VideoPlayer;
