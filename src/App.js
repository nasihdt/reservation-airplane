import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from "./components/Themestate";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginRegister from "./components/LoginRegister";
import AdminDashboard from "./components/AdminDashboard";
import ProviderDashboard from "./components/ProviderDashboard";
import CustomerDashboard from "./components/CustomerDashboard";
import './App.css';
import { NotificationProvider } from './context/NotificationContext';

// کامپوننت محافظت کننده مسیرها
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="loading-screen">در حال بارگذاری...</div>;
  }
  
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // اگر نقش کاربر مجاز نبود، به صفحه مناسب هدایت شود
    if (user.role === 'admin') {
      return <Navigate to="/admin-dashboard" replace />;
    } else if (user.role === 'provider') {
      return <Navigate to="/provider-dashboard" replace />;
    } else if (user.role === 'customer') {
      return <Navigate to="/customer-dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <div className="App">
      
      <ThemeProvider>
        <AuthProvider>
          <NotificationProvider>
          <Router>
            <Routes>
              {/* صفحه لاگین */}
              <Route path="/" element={<LoginRegister />} />
              
              {/* داشبورد ادمین - فقط ادمین */}
              <Route path="/admin-dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              
              {/* داشبورد ارائه‌دهنده - فقط ارائه‌دهنده */}
              <Route path="/provider-dashboard" element={
                <ProtectedRoute allowedRoles={['provider']}>
                  <ProviderDashboard />
                </ProtectedRoute>
              } />
              
              {/* داشبورد مشتری - فقط مشتری */}
              <Route path="/customer-dashboard" element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <CustomerDashboard />
                </ProtectedRoute>
              } />
              
              {/* هر مسیر ناشناخته به لاگین برگردد */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
          </NotificationProvider>
        </AuthProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;