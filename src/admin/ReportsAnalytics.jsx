import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  Users,
  DollarSign,
  Activity,
  Award,
} from 'lucide-react';

import apiClient from '../services/api';
import { adminAnalyticsData } from '../utils/dummyData';
import { formatCurrency } from '../utils/formatters';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { useToast } from '../hooks/useToast';

export const ReportsAnalytics = () => {
  const [timeframe, setTimeframe] = useState('30days');

  // Revenue States
  const [revenueData, setRevenueData] = useState(null);
  const [revenueLoading, setRevenueLoading] = useState(true);
  const [revenueError, setRevenueError] = useState('');

  // Attendance States
  const [attendanceData, setAttendanceData] = useState(null);
  const [attendanceLoading, setAttendanceLoading] = useState(true);
  const [attendanceError, setAttendanceError] = useState('');
  // Trainer performance states
  const [trainerData, setTrainerData] = useState(null);
  const [trainerLoading, setTrainerLoading] = useState(true);
  const [trainerError, setTrainerError] = useState('');
  //Membership Retention states
  const [retentionData, setRetentionData] = useState(null);
  const [retentionLoading, setRetentionLoading] = useState(true);
  const [retentionError, setRetentionError] = useState('');
  // Booking States 
  const [bookingData, setBookingData] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(true);
  const [bookingError, setBookingError] = useState('');
  //Class states
  const [classData, setClassData] = useState(null);
  const [classLoading, setClassLoading] = useState(true);
  const [classError, setClassError] = useState('');
  // NPS States
const [npsData, setNpsData] = useState(null);
const [npsLoading, setNpsLoading] = useState(true);
const [npsError, setNpsError] = useState('');

  const toast = useToast();

  // Fetch Revenue Report
  useEffect(() => {
    const fetchRevenueReport = async () => {
      try {
        setRevenueLoading(true);
        setRevenueError('');

        const response = await apiClient.get('/reports/revenue');
        setRevenueData(response);
      } catch (error) {
        console.error('Failed to fetch revenue report:', error);
        setRevenueError('Unable to load revenue data.');
      } finally {
        setRevenueLoading(false);
      }
    };

    fetchRevenueReport();
  }, []);

  // Fetch Attendance Report
  useEffect(() => {
    const fetchAttendanceReport = async () => {
      try {
        setAttendanceLoading(true);
        setAttendanceError('');

        const response = await apiClient.get('/reports/attendance');
        setAttendanceData(response);
      } catch (error) {
        console.error('Failed to fetch attendance report:', error);
        setAttendanceError('Unable to load attendance data.');
      } finally {
        setAttendanceLoading(false);
      }
    };

    fetchAttendanceReport();
  }, []);
  // Fetch Trainer Performance Report
useEffect(() => {
  const fetchTrainerReport = async () => {
    try {
      setTrainerLoading(true);
      setTrainerError('');

      const response = await apiClient.get('/reports/trainer-performance');
      setTrainerData(response);
    } catch (error) {
      console.error('Failed to fetch trainer report:', error);
      setTrainerError('Unable to load trainer performance data.');
    } finally {
      setTrainerLoading(false);
    }
  };

  fetchTrainerReport();
}, []);
// Fetch Membership Retention Report
useEffect(() => {
  const fetchRetentionReport = async () => {
    try {
      setRetentionLoading(true);
      setRetentionError('');

      const response = await apiClient.get('/reports/membership-retention');
      setRetentionData(response);
    } catch (error) {
      console.error('Failed to fetch retention report:', error);
      setRetentionError('Unable to load retention data.');
    } finally {
      setRetentionLoading(false);
    }
  };

  fetchRetentionReport();
}, []);
// Fetch Booking Report
useEffect(() => {
  const fetchBookingReport = async () => {
    try {
      setBookingLoading(true);
      setBookingError('');

      const response = await apiClient.get('/bookings');
      setBookingData(response);
    } catch (error) {
      console.error('Failed to fetch booking report:', error);
      setBookingError('Unable to load booking data.');
    } finally {
      setBookingLoading(false);
    }
  };

  fetchBookingReport();
}, []);
// Fetch Classes
useEffect(() => {
  const fetchClasses = async () => {
    try {
      setClassLoading(true);
      setClassError('');

      const response = await apiClient.get('/classes', {params: {  limit: 100 }});
      setClassData(response?.classes || []);
    } catch (error) {
      console.error('Failed to fetch classes:', error);
      setClassError('Unable to load class data.');
    } finally {
      setClassLoading(false);
    }
  };

  fetchClasses();
}, []);
// Fetch NPS Report
  useEffect(() => {
    const fetchNPSReport = async () => {
      try {
        setNpsLoading(true);
        setNpsError('');

        const response = await apiClient.get('/feedback/nps');
        setNpsData(response);
      } catch (error) {
        console.error('Failed to fetch NPS report:', error);
        setNpsError('Unable to load NPS data.');
      } finally {
        setNpsLoading(false);
      }
    };

    fetchNPSReport();
  }, []);

  // Export Handler
  const handleExport = (type) => {
    toast.success(
      `FlexiFit Analytics ${type.toUpperCase()} exported successfully!`
    );
  };

  // Monthly Revenue Data
  const monthlyRevenue = revenueData?.monthlyRevenueHistory || [];

  const maxRevenue = Math.max(
    ...monthlyRevenue.map((item) => item.revenue || 0),
    1
  );

  // Convert recent attendance records into weekday totals
  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const weeklyAttendance = weekdayNames.map((day) => ({
    day,
    count: 0,
  }));

  (attendanceData?.recentDailyTrends || []).forEach((item) => {
    if (!item.date) return;

    const dateString = String(item.date).slice(0, 10);
    const date = new Date(`${dateString}T00:00:00`);

    if (Number.isNaN(date.getTime())) return;

    const dayIndex = date.getDay();

    weeklyAttendance[dayIndex].count += Number(item.checkIns) || 0;
  });

  const maxAttendance = Math.max(
    ...weeklyAttendance.map((item) => item.count),
    1
  );
  // Calculate Class Category Popularity
const classCategories = (classData || []).reduce((acc, item) => {
  const category = item.category || 'Other';
  acc[category] = (acc[category] || 0) + 1;
  return acc;
}, {});

const totalClasses = Object.values(classCategories).reduce(
  (sum, count) => sum + count,
  0
);

const classPopularity = Object.entries(classCategories).map(
  ([name, count]) => ({
    name,
    percentage: totalClasses
      ? Math.round((count / totalClasses) * 100)
      : 0,
  })
);

  return (
    <div className="reports-analytics-page">

      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">
            Executive Reports & BI Analytics
          </h1>

          <p className="admin-page-subtitle">
            Comprehensive business intelligence, member retention cohorts,
            and class utilization metrics.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button
            variant="outline"
            size="sm"
            icon={Download}
            onClick={() => handleExport('csv')}
          >
            Export CSV
          </Button>

          <Button
            variant="primary"
            size="sm"
            icon={Download}
            onClick={() => handleExport('pdf')}
          >
            Export Executive PDF
          </Button>
        </div>
      </div>

      {/* Timeframe Switcher */}
      <div
        style={{
          display: 'inline-flex',
          gap: '0.5rem',
          backgroundColor: 'var(--bg-secondary)',
          padding: '0.35rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '2rem',
          border: '1px solid var(--border-color)'
        }}
      >
        <button
          type="button"
          className={`btn btn-sm ${
            timeframe === '30days' ? 'btn-primary' : 'btn-ghost'
          }`}
          onClick={() => setTimeframe('30days')}
        >
          Last 30 Days
        </button>

        <button
          type="button"
          className={`btn btn-sm ${
            timeframe === 'quarter' ? 'btn-primary' : 'btn-ghost'
          }`}
          onClick={() => setTimeframe('quarter')}
        >
          Q3 2026 Quarter
        </button>

        <button
          type="button"
          className={`btn btn-sm ${
            timeframe === 'annual' ? 'btn-primary' : 'btn-ghost'
          }`}
          onClick={() => setTimeframe('annual')}
        >
          Fiscal Year 2026
        </button>
      </div>

      {/* KPI Highlights */}
      <div
        className="admin-stats-grid"
        style={{ marginBottom: '2rem' }}
      >

        {/* Real Revenue */}
        <div className="stat-card">
          <div>
            <span className="stat-info-title">
              Total Gross Revenue
            </span>

            <h3 className="stat-info-val">
              {revenueLoading
                ? 'Loading...'
                : revenueError
                  ? '--'
                  : formatCurrency(revenueData?.totalRevenue ?? 0)}
            </h3>

            <p className="stat-info-delta">
              {revenueLoading
                ? 'Fetching payment data...'
                : `${revenueData?.totalTransactions ?? 0} completed transactions`}
            </p>
          </div>

          <div className="stat-icon-container green">
            <DollarSign size={22} />
          </div>
        </div>

        {/* Existing Dummy Data */}
        <div className="stat-card">
          <div>
            <span className="stat-info-title">
              Net Active Retention
            </span>

            <h3 className="stat-info-val">
  {retentionLoading ? 'Loading...' : retentionError  ? '--' : `${retentionData?.retentionRatePercentage ?? 0}%`}</h3>

            <p className="stat-info-delta positive">
              <TrendingUp size={14} /> Industry leading rate
            </p>
          </div>

          <div className="stat-icon-container blue">
            <Users size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">
              Total Class Bookings
            </span>

            <h3 className="stat-info-val">
  {bookingLoading ? 'Loading...' : bookingError ? '--' : (bookingData?.meta?.total ?? 0).toLocaleString('en-IN')}</h3>

            <p className="stat-info-delta positive">
              <TrendingUp size={14} /> 87% seat utilization
            </p>
          </div>

          <div className="stat-icon-container amber">
            <Activity size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">
              Net Promoter Score (NPS)
            </span>

            <h3 className="stat-info-val">{npsLoading ? 'Loading...' : npsError ? '--' : `${npsData?.nps > 0 ? '+' : ''}${npsData?.nps ?? 0}`}</h3>

            <p className="stat-info-delta">{npsLoading ? 'Fetching feedback data...' : npsError ? npsError  : `${npsData?.totalResponses ?? 0} total feedback responses`}</p>
          </div>

          <div className="stat-icon-container purple">
            <Award size={22} />
          </div>
        </div>
      </div>

      {/* Monthly Revenue Chart */}
      <div
        className="card card-bordered card-p-md"
        style={{
          backgroundColor: '#FFFFFF',
          marginBottom: '2rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.15rem', margin: 0 }}>
              Monthly Revenue
            </h3>

            <p
              style={{
                fontSize: '0.8125rem',
                color: 'var(--text-secondary)',
                margin: 0
              }}
            >
              Revenue collected from completed payments
            </p>
          </div>

          <Badge variant="primary" size="sm">
            <BarChart3 size={13} /> Revenue Analytics
          </Badge>
        </div>

        {revenueLoading ? (
          <p>Loading monthly revenue...</p>
        ) : revenueError ? (
          <p style={{ color: 'red' }}>{revenueError}</p>
        ) : monthlyRevenue.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '3rem 1rem',
              color: 'var(--text-secondary)'
            }}
          >
            <BarChart3 size={40} />
            <p>No monthly revenue data available yet.</p>
            <p style={{ fontSize: '0.85rem' }}>
              Completed payments will appear here.
            </p>
          </div>
        ) : (
          <div
            style={{
              minHeight: '260px',
              display: 'flex',
              alignItems: 'flex-end',
              gap: '1rem',
              overflowX: 'auto',
              padding: '1rem 0.5rem 0.5rem',
              borderBottom: '1px solid var(--border-color)'
            }}
          >
            {monthlyRevenue.map((item, index) => {
              const heightPct = Math.max(
                (item.revenue / maxRevenue) * 100,
                3
              );

              return (
                <div
                  key={`${item.year}-${item.month}-${index}`}
                  style={{
                    flex: '1 0 65px',
                    minWidth: '65px',
                    height: '230px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      textAlign: 'center'
                    }}
                  >
                    {formatCurrency(item.revenue)}
                  </span>

                  <div
                    title={`${item.month} ${item.year}: ${formatCurrency(item.revenue)}`}
                    style={{
                      width: '65%',
                      height: `${heightPct}%`,
                      minHeight: '4px',
                      backgroundColor: 'var(--color-primary)',
                      borderRadius: '5px 5px 0 0'
                    }}
                  />

                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--text-main)'
                    }}
                  >
                    {item.month}
                  </span>

                  <span
                    style={{
                      fontSize: '0.65rem',
                      color: 'var(--text-muted)'
                    }}
                  >
                    {item.year}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Visual Analytics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}
      >
        {/* Trainer Performance Report */}
<div
  className="card card-bordered card-p-md"
  style={{ backgroundColor: '#FFFFFF', marginBottom: '2rem' }}
>
  <h3>Trainer Performance</h3>

  {trainerLoading ? (
    <p>Loading trainer data...</p>
  ) : trainerError ? (
    <p style={{ color: 'red' }}>{trainerError}</p>
  ) : (
    <p>
      Total Active Trainers: {trainerData?.totalActiveTrainers ?? 0}
    </p>
  )}

  {!trainerLoading &&
    !trainerError &&
    (!trainerData?.trainers || trainerData.trainers.length === 0) && (
      <p>No trainer data available yet.</p>
    )}
</div>

        {/* Real Attendance Chart */}
        <div
          className="card card-bordered card-p-md"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.15rem', margin: 0 }}>
                Foot Traffic by Day of Week
              </h3>

              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)',
                  margin: 0
                }}
              >
                Check-ins grouped by weekday from recent attendance records
              </p>
            </div>

            <Badge variant="primary" size="sm">
              {attendanceLoading
                ? 'Loading...'
                : `Total: ${attendanceData?.totalCheckIns ?? 0}`}
            </Badge>
          </div>

          {attendanceLoading ? (
            <p>Loading attendance data...</p>
          ) : attendanceError ? (
            <p style={{ color: 'red' }}>{attendanceError}</p>
          ) : !attendanceData?.recentDailyTrends?.length ? (
            <div
              style={{
                textAlign: 'center',
                padding: '3rem 1rem',
                color: 'var(--text-secondary)'
              }}
            >
              <Activity size={40} />
              <p>No attendance data available yet.</p>
              <p style={{ fontSize: '0.85rem' }}>
                Check-ins will appear here after members start checking in.
              </p>
            </div>
          ) : (
            <div
              style={{
                height: '220px',
                display: 'flex',
                alignItems: 'flex-end',
                gap: '1.25rem',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid var(--border-color)'
              }}
            >
              {weeklyAttendance.map((d) => {
                const heightPct =
                  (d.count / maxAttendance) * 100;

                return (
                  <div
                    key={d.day}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      height: '100%',
                      gap: '0.35rem'
                    }}
                  >
                    <div
                      title={`${d.day}: ${d.count} check-ins`}
                      style={{
                        width: '100%',
                        height: `${heightPct}%`,
                        minHeight: d.count > 0 ? '4px' : '0',
                        backgroundColor: 'var(--color-primary)',
                        borderTop: '3px solid var(--color-primary-hover)',
                        borderRadius: '4px 4px 0 0'
                      }}
                    />

                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--text-main)'
                      }}
                    >
                      {d.day}
                    </span>

                    <span
                      style={{
                        fontSize: '0.6875rem',
                        color: 'var(--text-muted)'
                      }}
                    >
                      {d.count}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Studio Class Format Popularity - Existing Dummy Data */}
        <div
          className="card card-bordered card-p-md"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>
            Studio Format Popularity
          </h3>

          <p
            style={{
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem'
            }}
          >
            Active classes grouped by category
          </p>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            {classLoading ? (
  <p>Loading class categories...</p>
) : classError ? (
  <p style={{ color: 'red' }}>{classError}</p>
) : classPopularity.length === 0 ? (
  <p style={{ color: 'var(--text-secondary)' }}>
    No class category data available yet.
  </p>
) : (
  classPopularity.map((item) => (
    <div key={item.name}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.85rem',
          marginBottom: '0.35rem'
        }}
      >
        <span style={{ fontWeight: 600 }}>{item.name}</span>
        <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
          {item.percentage}%
        </span>
      </div>

      <div
        style={{
          width: '100%',
          height: '8px',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-full)'
        }}
      >
        <div
          style={{
            width: `${item.percentage}%`,
            height: '100%',
            backgroundColor: 'var(--color-primary)',
            borderRadius: 'var(--radius-full)'
          }}
        />
      </div>
    </div>
  ))
)}
       
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalytics;