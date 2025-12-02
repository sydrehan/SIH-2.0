import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import RoleSelection from './components/RoleSelection';

// User Panel Components
import Dashboard from './components/user/Dashboard';
import TrainingVideos from './components/user/TrainingVideos';
import VideoPlayer from './components/user/VideoPlayer';
import MockDrills from './components/user/MockDrills';
import MockDrillQuiz from './components/user/MockDrillQuiz';
import MockDrillResults from './components/user/MockDrillResults';
import MapView from './components/user/MapView';
import DosAndDonts from './components/user/DosAndDonts';
import MyReports from './components/user/MyReports';
import HelpAbout from './components/user/HelpAbout';

// Admin Panel Components
import AdminDashboard from './components/admin/AdminDashboard';
import ManageUsers from './components/admin/ManageUsers';
import ManageReports from './components/admin/ManageReports';
import UploadVideos from './components/admin/UploadVideos';
import ManageMockDrills from './components/admin/ManageMockDrills';
import ManageDosAndDonts from './components/admin/ManageDosAndDonts';
import ManageNewsTicker from './components/admin/ManageNewsTicker';
import AdminMap from './components/admin/AdminMap';

function App() {
  const { isAuthenticated, currentUser } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Role Selection Page */}
        <Route 
          path="/" 
          element={
            isAuthenticated() ? (
              <Navigate to={currentUser.role === 'admin' ? '/admin' : '/user/dashboard'} replace />
            ) : (
              <RoleSelection />
            )
          } 
        />

        {/* User Panel Routes */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute requiredRole="user">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/training-videos"
          element={
            <ProtectedRoute requiredRole="user">
              <TrainingVideos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/training-videos/:videoId"
          element={
            <ProtectedRoute requiredRole="user">
              <VideoPlayer />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/mock-drills"
          element={
            <ProtectedRoute requiredRole="user">
              <MockDrills />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/mock-drills/:drillId"
          element={
            <ProtectedRoute requiredRole="user">
              <MockDrillQuiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/mock-drills/:drillId/results"
          element={
            <ProtectedRoute requiredRole="user">
              <MockDrillResults />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/map"
          element={
            <ProtectedRoute requiredRole="user">
              <MapView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/dos-and-donts"
          element={
            <ProtectedRoute requiredRole="user">
              <DosAndDonts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/my-reports"
          element={
            <ProtectedRoute requiredRole="user">
              <MyReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/help"
          element={
            <ProtectedRoute requiredRole="user">
              <HelpAbout />
            </ProtectedRoute>
          }
        />

        {/* Admin Panel Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManageReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/videos"
          element={
            <ProtectedRoute requiredRole="admin">
              <UploadVideos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/mock-drills"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManageMockDrills />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dos-and-donts"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManageDosAndDonts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/news-ticker"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManageNewsTicker />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/map"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminMap />
            </ProtectedRoute>
          }
        />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
