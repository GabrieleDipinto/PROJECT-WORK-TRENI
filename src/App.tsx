import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/UserDashboard';
import DashboardPage from './pages/DashboardPage';
import RealtimePage from './pages/RealtimePage';
import HistoryPage from './pages/HistoryPage';
import MapPage from './pages/MapPage';
import './App.css';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { userType } = useAuth();
  return userType === 'technician' ? <>{children}</> : <Navigate to="/login" />;
}

function AppRoutes() {
  const { userType } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={userType ? <Navigate to={userType === 'technician' ? '/dashboard' : '/user-dashboard'} /> : <LoginPage />} />
      <Route path="/register" element={userType ? <Navigate to="/user-dashboard" /> : <RegisterPage />} />
      <Route path="/user-dashboard" element={userType === 'user' ? <UserDashboard /> : <Navigate to="/login" />} />
      <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>}>
        <Route index element={<Navigate to="/dashboard/realtime" replace />} />
        <Route path="realtime" element={<RealtimePage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="map" element={<MapPage />} />
      </Route>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
