import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';

// Layouts
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public Pages
import Home from '../pages/Home';
import AboutUs from '../pages/AboutUs';
import Branches from '../pages/Branches';
import Memberships from '../pages/Memberships';
import Trainers from '../pages/Trainers';
import Timetable from '../pages/Timetable';
import Blog from '../pages/Blog';
import ContactUs from '../pages/ContactUs';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import VerifyOTP from '../pages/VerifyOTP';
import ResetPassword from '../pages/ResetPassword';

// Admin Pages
import AdminLogin from '../admin/AdminLogin';
import AdminOverview from '../admin/AdminOverview';
import MemberManagement from '../admin/MemberManagement';
import TrainerManagement from '../admin/TrainerManagement';
import BranchManagement from '../admin/BranchManagement';
import MembershipManagement from '../admin/MembershipManagement';
import ClassManagement from '../admin/ClassManagement';
import BookingManagement from '../admin/BookingManagement';
import AttendanceOverview from '../admin/AttendanceOverview';
import PaymentOverview from '../admin/PaymentOverview';
import ReportsAnalytics from '../admin/ReportsAnalytics';
import AdminSettings from '../admin/AdminSettings';

// Common Components
import Button from '../components/common/Button';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// 404 Page (Permanent White Theme)
const NotFoundPage = () => (
  <div style={{ textAlign: 'center', padding: '6rem 1.5rem', backgroundColor: '#FFFFFF', minHeight: '60vh' }}>
    <span className="badge badge-primary badge-md" style={{ marginBottom: '1rem' }}>404 Error</span>
    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.75rem' }}>Page Not Found</h1>
    <p style={{ maxWidth: '480px', margin: '0 auto 2rem auto', color: 'var(--text-secondary)' }}>
      The page you are looking for doesn't exist or has been relocated within the FlexiFit system.
    </p>
    <Link to="/">
      <Button variant="primary" size="md">
        Return to Home Page
      </Button>
    </Link>
  </div>
);

export const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* ================= Part A: Public Website Routes ================= */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/memberships" element={<Memberships />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/classes" element={<Timetable />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* ================= Part B: Admin Portal Routes ================= */}
        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Dashboard Protected Shell */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminOverview />} />
          <Route path="members" element={<MemberManagement />} />
          <Route path="trainers" element={<TrainerManagement />} />
          <Route path="branches" element={<BranchManagement />} />
          <Route path="memberships" element={<MembershipManagement />} />
          <Route path="classes" element={<ClassManagement />} />
          <Route path="bookings" element={<BookingManagement />} />
          <Route path="attendance" element={<AttendanceOverview />} />
          <Route path="payments" element={<PaymentOverview />} />
          <Route path="reports" element={<ReportsAnalytics />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;

