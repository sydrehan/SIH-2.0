import { useReports } from '../../contexts/ReportsContext';
import AdminLayout from '../../layouts/AdminLayout';
import { CheckCircle, XCircle, Clock, MapPin } from 'lucide-react';

const ManageReports = () => {
  const { getAllReports, approveReport, rejectReport } = useReports();
  const reports = getAllReports();

  const handleApprove = async (reportId) => {
    await approveReport(reportId);
  };

  const handleReject = async (reportId) => {
    await rejectReport(reportId);
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return styles[status] || styles.pending;
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Reports</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <div key={report.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {report.image && (
                <img src={report.image} alt="Report" className="w-full h-48 object-cover" />
              )}
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(report.status)}`}>
                    {report.status.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(report.timestamp).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-gray-700 mb-3">{report.description}</p>

                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{report.location}</span>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                  Submitted by: <strong>{report.userName}</strong>
                </p>

                {report.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(report.id)}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 flex items-center justify-center"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(report.id)}
                      className="flex-1 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 flex items-center justify-center"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {reports.length === 0 && (
          <div className="text-center py-12">
            <Clock className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No reports submitted yet.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ManageReports;
