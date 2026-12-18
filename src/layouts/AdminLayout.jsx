import React, { useState, useEffect } from 'react';
import '../AdminLayout.css';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  MapPin,
  Tag,
  CalendarDays,
  CalendarCheck2,
  Clock,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { memberService } from '../services/memberService';
import { bookingService } from '../services/bookingService';
import { trainerService } from '../services/trainerService';

export const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
const [searchResults, setSearchResults] = useState([]);
const [searchLoading, setSearchLoading] = useState(false);
const [searchOpen, setSearchOpen] = useState(false);
useEffect(() => {
  const query = searchQuery.trim().toLowerCase();

  if (!query) {
    setSearchResults([]);
    setSearchOpen(false);
    return;
  }

  let cancelled = false;

  const timer = setTimeout(async () => {
    setSearchLoading(true);
    setSearchOpen(true);

    try {
      const [members, bookings, trainers] = await Promise.all([
        memberService.getAllMembers(),
        bookingService.getAllBookings(),
        trainerService.getAllTrainers(),
      ]);

      if (cancelled) return;

      const memberResults = members
        .filter((item) =>
          [item.name, item.email, item.phone]
            .some((value) => String(value || '').toLowerCase().includes(query))
        )
        .slice(0, 5)
        .map((item) => ({
          label: item.name || item.email,
          detail: item.email || item.phone || 'Member',
          path: '/admin/members',
          type: 'Member',
        }));

      const bookingResults = bookings
        .filter((item) => {
          const memberName = item.memberId?.userId?.name || '';
          const className = item.timetableId?.classId?.name || '';
          return `${memberName} ${className}`
            .toLowerCase().includes(query);
        })
        .slice(0, 5)
        .map((item) => ({
          label: item.memberId?.userId?.name || 'Booking',
          detail: item.timetableId?.classId?.name || 'Booking',
          path: '/admin/bookings',
          type: 'Booking',
        }));

      const trainerResults = trainers
        .filter((item) =>
          [item.name, item.email, item.phone]
            .some((value) => String(value || '').toLowerCase().includes(query))
        )
        .slice(0, 5)
        .map((item) => ({
          label: item.name || item.email,
          detail: item.email || item.phone || 'Trainer',
          path: '/admin/trainers',
          type: 'Trainer',
        }));

      setSearchResults([
        ...memberResults,
        ...bookingResults,
        ...trainerResults,
      ]);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      if (!cancelled) setSearchLoading(false);
    }
  }, 400);

  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}, [searchQuery]);

  const handleLogout = () => {
    logout();
    toast.info('Logged out from Admin Dashboard.');
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Members', path: '/admin/members', icon: Users },
    { name: 'Trainers', path: '/admin/trainers', icon: Dumbbell },
    { name: 'Branches', path: '/admin/branches', icon: MapPin },
    { name: 'Membership Plans', path: '/admin/memberships', icon: Tag },
    { name: 'Classes & Timetable', path: '/admin/classes', icon: CalendarDays },
    { name: 'Bookings', path: '/admin/bookings', icon: CalendarCheck2 },
    { name: 'Attendance', path: '/admin/attendance', icon: Clock },
    { name: 'Payments & Invoices', path: '/admin/payments', icon: CreditCard },
    { name: 'Reports & Analytics', path: '/admin/reports', icon: BarChart3 },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="admin-container">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="admin-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Admin Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/admin/dashboard" className="admin-brand">
            <div className="admin-logo-badge">
              <Dumbbell size={20} />
            </div>
            <div className="admin-brand-info">
              <span className="admin-brand-title">FlexiFit</span>
              <span className="admin-brand-tag">Admin Console</span>
            </div>
          </Link>
          <button
            type="button"
            className="admin-close-sidebar-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="admin-sidebar-scroll">
          <div className="admin-nav-group-label">Core Management</div>
          <nav className="admin-nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon size={18} className="admin-nav-icon" />
                  <span className="admin-nav-text">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-footer-link" target="_blank" rel="noreferrer">
            <ExternalLink size={16} />
            <span>View Public Website</span>
          </Link>
          <button
            type="button"
            className="admin-footer-logout"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Wrapper */}
      <div className="admin-main-wrapper">
        {/* Top Header */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-hamburger-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>
            <div className="admin-search-box">
              <Search size={16} className="admin-search-icon" />
              <input
           type="text"
           placeholder="Search members, bookings, trainers..."
           className="admin-search-input"
           value={searchQuery}
           onChange={(e) => setSearchQuery(e.target.value)}
           onFocus={() => {
          if (searchQuery.trim()) setSearchOpen(true);
  }}
/>
{searchOpen && (
  <div className="admin-search-results">
    {searchLoading ? (
      <p>Searching...</p>
    ) : searchResults.length > 0 ? (
      searchResults.map((result, index) => (
        <Link
          key={`${result.type}-${index}`}
          to={result.path}
          onClick={() => {
            setSearchOpen(false);
            setSearchQuery('');
          }}
          className="admin-search-result-item"
        >
          <strong>{result.label}</strong>
          <span>
            {result.type} · {result.detail}
          </span>
        </Link>
      ))
    ) : (
      <p>No results found.</p>
    )}
  </div>
)}
            </div>
          </div>

          <div className="admin-topbar-right">
            {/* Notifications Dropdown Toggle */}
            <div className="admin-notif-wrapper">
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="notif-badge">3</span>
              </button>
              {notificationsOpen && (
                <div className="notif-dropdown">
                  <div className="notif-header">
                    <h4>Recent Alerts</h4>
                    <span className="notif-count">3 New</span>
                  </div>
                  <div className="notif-list">
                    <div className="notif-item unread">
                      <p className="notif-title">New Membership Enrollment</p>
                      <p className="notif-desc">Sophia Martinez enrolled in VIP Black Card</p>
                      <span className="notif-time">10m ago</span>
                    </div>
                    <div className="notif-item unread">
                      <p className="notif-title">Class Capacity Alert</p>
                      <p className="notif-desc">HIIT Inferno 45 reached 95% capacity</p>
                      <span className="notif-time">45m ago</span>
                    </div>
                    <div className="notif-item">
                      <p className="notif-title">Branch Maintenance Scheduled</p>
                      <p className="notif-desc">Sauna filtration check tonight at 11:30 PM</p>
                      <span className="notif-time">2h ago</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile */}
            <div className="admin-user-profile">
              <img
                src={
                  user?.avatar ||
                  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
                }
                alt="Admin"
                className="admin-avatar-img"
              />
              <div className="admin-user-details">
                <span className="admin-user-name">{user?.name || 'Administrator'}</span>
                <span className="admin-user-role">Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="admin-content-area">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

