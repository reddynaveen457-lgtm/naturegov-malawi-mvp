import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import WasteManagement from './pages/WasteManagement';
import Agriculture from './pages/Agriculture';
import Tourism from './pages/Tourism';
import LandRecords from './pages/LandRecords';
import Environment from './pages/Environment';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return <Layout>{children}</Layout>;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>;
  if (user) return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/waste" element={<ProtectedRoute><WasteManagement /></ProtectedRoute>} />
          <Route path="/agriculture" element={<ProtectedRoute><Agriculture /></ProtectedRoute>} />
          <Route path="/tourism" element={<ProtectedRoute><Tourism /></ProtectedRoute>} />
          <Route path="/land" element={<ProtectedRoute><LandRecords /></ProtectedRoute>} />
          <Route path="/environment" element={<ProtectedRoute><Environment /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
