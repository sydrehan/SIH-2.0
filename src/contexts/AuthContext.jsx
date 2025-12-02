import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Mock login function
  const login = (role, userData = {}) => {
    const user = {
      uid: role === 'admin' ? 'admin1' : `user${Date.now()}`,
      name: userData.name || (role === 'admin' ? 'Admin User' : 'Guest User'),
      email: userData.email || (role === 'admin' ? 'admin@disaster-portal.gov.in' : 'user@example.com'),
      role: role,
      loginTime: new Date().toISOString()
    };
    
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    return Promise.resolve(user);
  };

  // Mock logout function
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    return Promise.resolve();
  };

  // Mock register function
  const register = (email, password, name, role = 'user') => {
    const user = {
      uid: `user${Date.now()}`,
      name: name,
      email: email,
      role: role,
      registrationDate: new Date().toISOString()
    };
    
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    return Promise.resolve(user);
  };

  // Check if user has specific role
  const hasRole = (role) => {
    return currentUser?.role === role;
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return currentUser !== null;
  };

  const value = {
    currentUser,
    loading,
    login,
    logout,
    register,
    hasRole,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
