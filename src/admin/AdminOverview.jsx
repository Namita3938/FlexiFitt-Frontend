import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  DollarSign,
  Clock,
  Dumbbell,
  TrendingUp,
  CalendarDays,
  PlusCircle,
  ChevronRight, MapPin
} from 'lucide-react';

import {
  adminSummaryStats,
  adminAttendanceData,
  classesData,
  adminAnalyticsData,
} from '../utils/dummyData';

import apiClient from '../services/api';
import { formatCurrency, formatNumber } from '../utils/formatters';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export const AdminOverview = () => {
  const [branches, setBranches] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [attendanceLoading, setAttendanceLoading] = useState(true);
  const [timetable, setTimetable] = useState([]);
  const [timetableLoading, setTimetableLoading] = useState(true);
  const [branchesLoading, setBranchesLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [dashboardLoading, setDashboardLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await apiClient.get('/admin/dashboard');
        setDashboardData(response);
      } catch (error) {
        console.error('Failed to fetch dashboard :', error);
      } finally {
        setDashboardLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  useEffect(() => {
  const fetchAttendance = async () => {
    try {
      const response = await apiClient.get('/attendance');

      const attendanceList = Array.isArray(response)
        ? response
        : response?.attendances || response?.items || [];

      setAttendance(attendanceList);
    } catch (error) {
      console.error('Failed to fetch attendance:', error);
    } finally {
      setAttendanceLoading(false);
    }
  };

  fetchAttendance();
}, []);

useEffect(() => {
  const fetchTimetable = async () => {
    try {
      const response = await apiClient.get('/timetable');

      const slots = Array.isArray(response)
        ? response
        : response?.slots || response?.items || [];

      setTimetable(slots);
    } catch (error) {
      console.error('Failed to fetch timetable:', error);
    } finally {
      setTimetableLoading(false);
    }
  };

  fetchTimetable();
}, []);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await apiClient.get('/branches');

        const branchList = Array.isArray(response)
          ? response
          : response?.branches || response?.items || [];

        setBranches(branchList);
      } catch (error) {
        console.error(
          'Failed to fetch branches:',
          error.response?.data || error
        );
      } finally {
        setBranchesLoading(false);
      }
    };

    fetchBranches();
  }, []);

  return (
    <div className="admin-overview-page">

      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Operations Dashboard</h1>
          <p className="admin-page-subtitle">
            Membership operations and branch information.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/admin/members">
            <Button variant="outline" size="sm" icon={PlusCircle}>
              New Member
            </Button>
          </Link>

          <Link to="/admin/classes">
            <Button variant="primary" size="sm" icon={CalendarDays}>
              Create Class
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="admin-stats-grid">

        <div className="stat-card">
          <div>
            <span className="stat-info-title">Active Memberships</span>
            <h3 className="stat-info-val">
              {dashboardLoading? 'Loading...':formatNumber(dashboardData?.overview?.totalMembers ?? 0)}
            </h3>
            <p className="stat-info-delta positive">
              <TrendingUp size={14} /> {adminSummaryStats.membersGrowth} vs last month
            </p>
          </div>
          <div className="stat-icon-container blue">
            <Users size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">Monthly Revenue (MRR)</span>
            <h3 className="stat-info-val">
              {dashboardLoading ? 'Loading...': formatCurrency(dashboardData?.financialSummary?.totalRevenue ?? 0)}
            </h3>
            <p className="stat-info-delta positive">
              <TrendingUp size={14} /> {adminSummaryStats.revenueGrowth} vs target
            </p>
          </div>
          <div className="stat-icon-container green">
            <DollarSign size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">Today's Check-ins</span>
            <h3 className="stat-info-val">
              {dashboardLoading? 'Loading...' : dashboardData?.todayActivity?.checkInsToday ?? 0}
            </h3>
            <p className="stat-info-delta positive">
              <TrendingUp size={14} /> {adminSummaryStats.checkinsChange} peak hour spike
            </p>
          </div>
          <div className="stat-icon-container amber">
            <Clock size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">Coaches On Duty</span>
            <h3 className="stat-info-val">
              {dashboardLoading  ? 'Loading...' : dashboardData?.overview?.totalTrainers ?? 0}
            </h3>
            <p className="stat-info-delta" style={{ color: 'var(--color-primary)' }}>
              {adminSummaryStats.averageClassOccupancy} avg class occupancy
            </p>
          </div>
          <div className="stat-icon-container purple">
            <Dumbbell size={22} />
          </div>
        </div>

      </div>

      {/* Charts & Analytics Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr',
          gap: '1.5rem',
          marginBottom: '2rem',
        }}
      >

        {/* Revenue Trend Chart */}
        <div
          className="card card-bordered card-p-md"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.5rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.15rem', margin: 0 }}>
                Monthly Recurring Revenue (₹)
              </h3>
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)',
                  margin: 0,
                }}
              >
                Historical revenue chart
              </p>
            </div>

            <Badge variant="success" size="sm">+18.2% YoY</Badge>
          </div>

          <div
            style={{
              height: '220px',
              display: 'flex',
              alignItems: 'flex-end',
              gap: '0.75rem',
              paddingTop: '1.5rem',
              paddingBottom: '0.5rem',
              borderBottom: '1px solid var(--border-color)',
            }}
          >
            {adminAnalyticsData.monthlyRevenueHistory.map((item, idx) => {
              const maxRev = 100000;
              const heightPct = Math.round((item.revenue / maxRev) * 100);
              const isCurrent =
                idx === adminAnalyticsData.monthlyRevenueHistory.length - 1;

              return (
                <div
                  key={item.month}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <div
                    title={`${item.month}: ${formatCurrency(item.revenue)}`}
                    style={{
                      width: '100%',
                      height: `${heightPct}%`,
                      backgroundColor: isCurrent
                        ? 'var(--color-primary)'
                        : 'var(--bg-accent-soft)',
                      borderTop: `3px solid ${
                        isCurrent
                          ? 'var(--color-primary-hover)'
                          : 'var(--color-primary)'
                      }`,
                      borderRadius: '4px 4px 0 0',
                    }}
                  />

                  <span
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      color: isCurrent
                        ? 'var(--color-primary)'
                        : 'var(--text-secondary)',
                    }}
                  >
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '0.75rem',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>Jan: ₹72,000</span>
            <span>Current (Nov): ₹98,450 / month</span>
          </div>
        </div>

        {/* Real Branch List */}
        <div
          className="card card-bordered card-p-md"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>
            Branches
          </h3>

          <p
            style={{
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem',
            }}
          >
            Branches registered in FlexiFit
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {branchesLoading ? (
              <p>Loading branches...</p>
            ) : branches.length > 0 ? (
              branches.map((branch) => (
                <div
                  key={branch._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.85rem',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <MapPin size={20} color="var(--color-primary)" />
                  <span
                    style={{
                      fontWeight: 600,
                      color: 'var(--text-main)',
                    }}
                  >
                    {branch.name}
                  </span>
                </div>
              ))
            ) : (
              <p>No branches found.</p>
            )}
          </div>
        </div>

      </div>

      {/* Attendance & Classes */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.5rem',
        }}
      >

        {/* Attendance */}
        <div
          className="card card-bordered card-p-md"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.25rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.15rem', margin: 0 }}>
                Live Turnstile Check-ins
              </h3>
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)',
                  margin: 0,
                }}
              >
                Attendance information
              </p>
            </div>

            <Link
              to="/admin/attendance"
              style={{
                fontSize: '0.8125rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              View all <ChevronRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {attendanceLoading ? (
  <p>Loading attendance...</p>
) : attendance.length > 0 ? (
  attendance.slice(0, 5).map((att) => {
    const memberName = att.memberId?.userId?.name || 'Unknown Member';
    const branchName = att.branchId?.name || 'Unknown Branch';
    const status = att.checkOutTime ? 'Completed' : 'Active';

    const checkInTime = att.checkInTime
      ? new Date(att.checkInTime).toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'N/A';

    return (
      <div
        key={att._id}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.65rem 0.85rem',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
        }}
      >
        <div>
          <h4>{memberName}</h4>
          <span>{branchName} • {att.method}</span>
        </div>

        <div style={{ textAlign: 'right' }}>
          <Badge variant={status === 'Active' ? 'success' : 'neutral'} size="sm">
            {status}
          </Badge>
          <span style={{ display: 'block', fontSize: '0.6875rem' }}>
            {checkInTime}
          </span>
        </div>
      </div>
    );
  })
) : (
  <p>No attendance records found.</p>
)}
          </div>
        </div>

        {/* Classes */}
        <div
          className="card card-bordered card-p-md"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.25rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.15rem', margin: 0 }}>
                Studio Classes Today
              </h3>
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)',
                  margin: 0,
                }}
              >
                Capacity and booking occupancy
              </p>
            </div>

            <Link
              to="/admin/classes"
              style={{
                fontSize: '0.8125rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              Manage timetable <ChevronRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {timetableLoading ? (
  <p>Loading classes...</p>
) : timetable.length > 0 ? (
  timetable.slice(0, 5).map((slot) => {
    const className = slot.classId?.name || 'Unknown Class';
    const trainerName = slot.trainerId?.userId?.name || 'Unknown Trainer';
    const booked = slot.bookedCount || 0;
    const capacity = slot.capacity || slot.classId?.capacity || 0;
    const pct = capacity > 0
      ? Math.round((booked / capacity) * 100)
      : 0;

    return (
      <div
        key={slot._id}
        style={{
          padding: '0.75rem 0.85rem',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.35rem',
          }}
        >
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, margin: 0 }}>
              {className}
            </h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {slot.date} • {slot.startTime} - {slot.endTime} • Coach {trainerName}
            </span>
          </div>

          <Badge variant={pct >= 90 ? 'danger' : 'primary'} size="sm">
            {booked}/{capacity} Booked ({pct}%)
          </Badge>
        </div>

        <div
          style={{
            width: '100%',
            height: '5px',
            backgroundColor: 'var(--border-color)',
            borderRadius: 'var(--radius-full)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              backgroundColor: pct >= 90
                ? 'var(--status-danger)'
                : 'var(--color-primary)',
            }}
          />
        </div>
      </div>
    );
  })
) : (
  <p>No classes found.</p>
)}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminOverview;