import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider, useAuth } from './context/AuthContext';
import RootRedirect from './components/RootRedirect';
import { ThemeProvider } from './context/ThemeContext';
import PublicLanding from './pages/PublicLanding';

// Pages
import Home from './pages/Home';
import AIAgent from './pages/AIAgent';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import SelectField from './pages/SelectField';
import Weather from './pages/Weather';
import Profile from './pages/Profile';
import CropRecommendation from './pages/CropRecommendation';
import SoilReport from './pages/SoilReport';
import Community from './pages/Community';
import Schemes from './pages/Schemes';
import Training from './pages/Training';
import Help from './pages/Help';
import LandRecordTest from './pages/LandRecordTest';
import More from './pages/More';

// New Admin Dashboards
import AdminDashboard from './pages/dashboard/AdminDashboard';
import AdminUsers from './pages/dashboard/AdminUsers';
import FarmerDetail from './pages/dashboard/FarmerDetail';
import GodownManagerDashboard from './pages/dashboard/GodownManagerDashboard';
import StockLogs from './pages/dashboard/StockLogs';
import PestDoctor from './pages/dashboard/PestDoctor';
import GovBodyDashboard from './pages/dashboard/GovBodyDashboard';

// Wrapper to decide between Public Landing and Dashboard Redirect
const HomeRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <div></div>;
  return user ? <RootRedirect /> : <PublicLanding />;
};

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/test-land" element={<LandRecordTest />} />

            {/* Public Routes with Layout */}
            <Route element={<Layout />}>
              <Route path="/" element={<HomeRoute />} />
              <Route path="crop-recommendation" element={<CropRecommendation />} />
              <Route path="weather" element={<Weather />} />
              <Route path="community" element={<Community />} />
              <Route path="schemes" element={<Schemes />} />
              <Route path="training" element={<Training />} />
              <Route path="help" element={<Help />} />
              <Route path="pest-doctor" element={<PestDoctor />} />
              <Route path="more" element={<More />} />
              <Route path="agent" element={<AIAgent />} />
            </Route>

            {/* Protected Routes (Require Login) */}
            <Route element={<PrivateRoute />}>
              <Route element={<Layout />}>
                {/* Farmer Routes */}
                <Route path="select-field" element={<SelectField />} />
                <Route path="dashboard/:landId" element={<Home />} />
                <Route path="profile" element={<Profile />} />
                <Route path="soil-report" element={<SoilReport />} />

                {/* Admin / Web Routes */}
                <Route path="admin/dashboard" element={<AdminDashboard />} />
                <Route path="admin/users" element={<AdminUsers />} />
                <Route path="admin/farmer/:id" element={<FarmerDetail />} />
                <Route path="godown/dashboard" element={<GodownManagerDashboard />} />
                <Route path="godown/stock-logs" element={<StockLogs />} />
                <Route path="gov/dashboard" element={<GovBodyDashboard />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
