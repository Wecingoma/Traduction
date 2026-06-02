import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NewTranscription from './pages/NewTranscription';
import History from './pages/History';
import Profile from './pages/Profile';
import AppLayout from './layouts/AppLayout';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user } = useAuth();
  const token = localStorage.getItem('auth_token');
  const isAuthenticated = Boolean(token);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/*"
          element={isAuthenticated ? <AppLayout /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </div>
  );
}

export default App;
