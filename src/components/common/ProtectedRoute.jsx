import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { currentUser, isAuthenticated } = useAuth();

  // If not authenticated, redirect to role selection
  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  // If role is required and user doesn't have it, redirect appropriately
  if (requiredRole && currentUser.role !== requiredRole) {
    // Redirect admin to admin panel, user to user panel
    const redirectPath = currentUser.role === 'admin' ? '/admin' : '/user/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  // User is authenticated and has correct role
  return children;
};

export default ProtectedRoute;
