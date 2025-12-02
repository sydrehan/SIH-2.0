import { createContext, useContext, useState, useEffect } from 'react';
import videosData from '../data/videos.json';
import mockDrillsData from '../data/mockDrills.json';
import dosAndDontsData from '../data/dosAndDonts.json';
import newsTickerData from '../data/newsTicker.json';
import disastersData from '../data/disasters.json';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [videos, setVideos] = useState({});
  const [mockDrills, setMockDrills] = useState({});
  const [dosAndDonts, setDosAndDonts] = useState({});
  const [newsTicker, setNewsTicker] = useState({});
  const [disasters, setDisasters] = useState({});

  // Load initial data from JSON files
  useEffect(() => {
    setVideos(videosData);
    setMockDrills(mockDrillsData);
    setDosAndDonts(dosAndDontsData);
    setNewsTicker(newsTickerData);
    setDisasters(disastersData);
  }, []);

  // Video Management Functions
  const addVideo = (videoData) => {
    const id = `video${Date.now()}`;
    const newVideo = {
      id,
      ...videoData,
      uploadedAt: new Date().toISOString()
    };
    setVideos(prev => ({ ...prev, [id]: newVideo }));
    return Promise.resolve(newVideo);
  };

  const updateVideo = (id, updates) => {
    setVideos(prev => ({
      ...prev,
      [id]: { ...prev[id], ...updates }
    }));
    return Promise.resolve();
  };

  const deleteVideo = (id) => {
    setVideos(prev => {
      const newVideos = { ...prev };
      delete newVideos[id];
      return newVideos;
    });
    return Promise.resolve();
  };

  const getVideosByCategory = (category) => {
    return Object.values(videos).filter(video => video.category === category);
  };

  // Mock Drill Management Functions
  const addMockDrill = (drillData) => {
    const id = `drill${Date.now()}`;
    const newDrill = {
      id,
      ...drillData,
      createdAt: new Date().toISOString()
    };
    setMockDrills(prev => ({ ...prev, [id]: newDrill }));
    return Promise.resolve(newDrill);
  };

  const updateMockDrill = (id, updates) => {
    setMockDrills(prev => ({
      ...prev,
      [id]: { ...prev[id], ...updates }
    }));
    return Promise.resolve();
  };

  const deleteMockDrill = (id) => {
    setMockDrills(prev => {
      const newDrills = { ...prev };
      delete newDrills[id];
      return newDrills;
    });
    return Promise.resolve();
  };

  // Do's & Don'ts Management Functions
  const addDosAndDontsItem = (category, itemData) => {
    const id = `${category}_${itemData.type}_${Date.now()}`;
    const newItem = {
      id,
      category,
      ...itemData,
      createdAt: new Date().toISOString()
    };

    setDosAndDonts(prev => ({
      ...prev,
      [category]: [...(prev[category] || []), newItem]
    }));
    return Promise.resolve(newItem);
  };

  const updateDosAndDontsItem = (category, itemId, updates) => {
    setDosAndDonts(prev => ({
      ...prev,
      [category]: prev[category].map(item =>
        item.id === itemId ? { ...item, ...updates } : item
      )
    }));
    return Promise.resolve();
  };

  const deleteDosAndDontsItem = (category, itemId) => {
    setDosAndDonts(prev => ({
      ...prev,
      [category]: prev[category].filter(item => item.id !== itemId)
    }));
    return Promise.resolve();
  };

  const getDosAndDontsByCategory = (category) => {
    return dosAndDonts[category] || [];
  };

  // News Ticker Management Functions
  const addNewsTickerItem = (newsData) => {
    const id = `news${Date.now()}`;
    const newNews = {
      id,
      ...newsData,
      timestamp: new Date().toISOString(),
      active: true
    };
    setNewsTicker(prev => ({ ...prev, [id]: newNews }));
    return Promise.resolve(newNews);
  };

  const updateNewsTickerItem = (id, updates) => {
    setNewsTicker(prev => ({
      ...prev,
      [id]: { ...prev[id], ...updates }
    }));
    return Promise.resolve();
  };

  const deleteNewsTickerItem = (id) => {
    setNewsTicker(prev => {
      const newNews = { ...prev };
      delete newNews[id];
      return newNews;
    });
    return Promise.resolve();
  };

  const getActiveNewsItems = () => {
    return Object.values(newsTicker)
      .filter(item => item.active)
      .sort((a, b) => {
        // Sort by priority (lower number = higher priority) then by timestamp
        if (a.priority !== b.priority) {
          return a.priority - b.priority;
        }
        return new Date(b.timestamp) - new Date(a.timestamp);
      });
  };

  // Disaster Management Functions
  const updateDisaster = (id, updates) => {
    setDisasters(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        ...updates,
        lastUpdated: new Date().toISOString()
      }
    }));
    return Promise.resolve();
  };

  const addDisaster = (disasterData) => {
    const id = `disaster${Date.now()}`;
    const newDisaster = {
      id,
      ...disasterData,
      lastUpdated: new Date().toISOString()
    };
    setDisasters(prev => ({ ...prev, [id]: newDisaster }));
    return Promise.resolve(newDisaster);
  };

  const deleteDisaster = (id) => {
    setDisasters(prev => {
      const newDisasters = { ...prev };
      delete newDisasters[id];
      return newDisasters;
    });
    return Promise.resolve();
  };

  const getDisastersByType = (type) => {
    return Object.values(disasters).filter(disaster => disaster.type === type);
  };

  const value = {
    // Videos
    videos,
    addVideo,
    updateVideo,
    deleteVideo,
    getVideosByCategory,
    
    // Mock Drills
    mockDrills,
    addMockDrill,
    updateMockDrill,
    deleteMockDrill,
    
    // Do's & Don'ts
    dosAndDonts,
    addDosAndDontsItem,
    updateDosAndDontsItem,
    deleteDosAndDontsItem,
    getDosAndDontsByCategory,
    
    // News Ticker
    newsTicker,
    addNewsTickerItem,
    updateNewsTickerItem,
    deleteNewsTickerItem,
    getActiveNewsItems,
    
    // Disasters
    disasters,
    updateDisaster,
    addDisaster,
    deleteDisaster,
    getDisastersByType
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export default AdminContext;
