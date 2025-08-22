import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { BookingProvider } from './contexts/BookingContext';
import { TenantProvider } from './contexts/TenantContext'; // Import TenantProvider
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PricingPage from './pages/PricingPage';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminClientsPage from './pages/AdminClientsPage';
import AdminClientProfilePage from './pages/AdminClientProfilePage';
import SuperAdminTenantsPage from './pages/SuperAdminTenantsPage';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import MyBookingsPage from './pages/MyBookingsPage';
import CMSPage from './pages/CMSPage';
import { useAutoEndSessions } from './hooks/useAutoEndSessions';
import { Toaster } from 'react-hot-toast';
import TenantBranding from './components/TenantBranding';

function App() {
  // Initialize auto-end sessions functionality
  useAutoEndSessions();

  return (
    <TenantProvider> {/* Wrap the entire application with TenantProvider */}
      <AuthProvider>
        <BookingProvider>
          <Router>
            <TenantBranding className="min-h-screen bg-white">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/pricing" element={<PricingPage />} />
                  <Route path="/booking" element={<BookingPage />} />
                  <Route path="/confirmation" element={<ConfirmationPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/my-bookings" element={<MyBookingsPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/clients" element={<AdminClientsPage />} />
                  <Route path="/admin/clients/:userId" element={<AdminClientProfilePage />} />
                  <Route path="/super-admin" element={<SuperAdminDashboard />} />
                  <Route path="/super-admin/tenants" element={<SuperAdminTenantsPage />} />
                  <Route path="/cms" element={<CMSPage />} />
                </Routes>
              </main>
              <Footer />
              <Toaster position="top-right" />
            </TenantBranding>
          </Router>
        </BookingProvider>
      </AuthProvider>
    </TenantProvider>
  );
}

export default App;
