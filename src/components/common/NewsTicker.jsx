import { useAdmin } from '../../contexts/AdminContext';
import { useEffect, useState } from 'react';

const NewsTicker = () => {
  const { getActiveNewsItems } = useAdmin();
  const [newsItems, setNewsItems] = useState([]);

  useEffect(() => {
    const items = getActiveNewsItems();
    setNewsItems(items);
  }, [getActiveNewsItems]);

  if (newsItems.length === 0) {
    return null;
  }

  // Duplicate items for seamless loop
  const displayItems = [...newsItems, ...newsItems];

  return (
    <div className="bg-danger-600 text-white py-2 overflow-hidden relative">
      <div className="flex items-center">
        <div className="px-4 py-1 bg-danger-700 font-bold text-sm whitespace-nowrap flex-shrink-0 z-10">
          LATEST ALERTS
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="ticker-scroll flex hover:pause-animation">
            {displayItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="inline-flex items-center px-8 whitespace-nowrap"
              >
                <span className="text-sm">{item.text}</span>
                <span className="mx-4 text-danger-300">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .ticker-scroll {
          animation: ticker-scroll 30s linear infinite;
        }

        .ticker-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default NewsTicker;
