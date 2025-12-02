import { createContext, useContext, useState, useEffect } from 'react';
import reportsData from '../data/reports.json';

const ReportsContext = createContext();

export const useReports = () => {
  const context = useContext(ReportsContext);
  if (!context) {
    throw new Error('useReports must be used within a ReportsProvider');
  }
  return context;
};

export const ReportsProvider = ({ children }) => {
  const [reports, setReports] = useState({});

  // Load initial reports from JSON file
  useEffect(() => {
    setReports(reportsData);
  }, []);

  // Submit a new report
  const submitReport = (reportData, currentUser) => {
    const id = `report${Date.now()}`;
    const newReport = {
      id,
      userId: currentUser?.uid || 'anonymous',
      userName: currentUser?.name || 'Anonymous User',
      ...reportData,
      status: 'pending',
      timestamp: new Date().toISOString()
    };
    
    setReports(prev => ({ ...prev, [id]: newReport }));
    return Promise.resolve(newReport);
  };

  // Approve a report (admin action)
  const approveReport = (reportId) => {
    setReports(prev => ({
      ...prev,
      [reportId]: {
        ...prev[reportId],
        status: 'approved',
        reviewedAt: new Date().toISOString()
      }
    }));
    return Promise.resolve();
  };

  // Reject a report (admin action)
  const rejectReport = (reportId, reason = '') => {
    setReports(prev => ({
      ...prev,
      [reportId]: {
        ...prev[reportId],
        status: 'rejected',
        rejectionReason: reason,
        reviewedAt: new Date().toISOString()
      }
    }));
    return Promise.resolve();
  };

  // Delete a report (admin action)
  const deleteReport = (reportId) => {
    setReports(prev => {
      const newReports = { ...prev };
      delete newReports[reportId];
      return newReports;
    });
    return Promise.resolve();
  };

  // Get reports by user ID
  const getReportsByUser = (userId) => {
    return Object.values(reports).filter(report => report.userId === userId);
  };

  // Get reports by status
  const getReportsByStatus = (status) => {
    return Object.values(reports).filter(report => report.status === status);
  };

  // Get all reports as array
  const getAllReports = () => {
    return Object.values(reports).sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    );
  };

  // Get report statistics
  const getReportStats = () => {
    const allReports = Object.values(reports);
    return {
      total: allReports.length,
      pending: allReports.filter(r => r.status === 'pending').length,
      approved: allReports.filter(r => r.status === 'approved').length,
      rejected: allReports.filter(r => r.status === 'rejected').length
    };
  };

  // Update report details
  const updateReport = (reportId, updates) => {
    setReports(prev => ({
      ...prev,
      [reportId]: {
        ...prev[reportId],
        ...updates,
        updatedAt: new Date().toISOString()
      }
    }));
    return Promise.resolve();
  };

  const value = {
    reports,
    submitReport,
    approveReport,
    rejectReport,
    deleteReport,
    getReportsByUser,
    getReportsByStatus,
    getAllReports,
    getReportStats,
    updateReport
  };

  return (
    <ReportsContext.Provider value={value}>
      {children}
    </ReportsContext.Provider>
  );
};

export default ReportsContext;
