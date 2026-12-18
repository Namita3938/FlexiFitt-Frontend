import React, { useState, useEffect } from 'react';
import {
  Clock,
  Search,
  Plus,
  QrCode,
  CreditCard,
  UserCheck,
  TrendingUp,
  MapPin,
} from 'lucide-react';
import { apiClient } from '../services/api';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import { useToast } from '../hooks/useToast';

export const AttendanceOverview = () => {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState('');
  const [members, setMembers] = useState([]);
  const [branches, setBranches] = useState([]);
  const [branchFilter, setBranchFilter] = useState('All');
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [manualForm, setManualForm] = useState({
    memberId: '',
  });
  const toast = useToast();

  useEffect(() => {
  const fetchData = async () => {
    try {
      const [attendanceResponse, memberResponse, branchResponse] = await Promise.all([
        apiClient.get('/attendance'),
        apiClient.get('/members'),
        apiClient.get('/branches'),
      ]);

      setRecords(attendanceResponse?.attendances || []);
      setMembers(memberResponse?.members || []);
      setBranches(branchResponse?.branches || []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      toast.error('Unable to load attendance or members.');
    }
  };

  fetchData();
}, []);

  const today = new Date().toISOString().split('T')[0];

const todayRecords = records.filter(
  (r) => r.date === today
);

const totalCheckIns = todayRecords.length;

const currentlyInGym = todayRecords.filter(
  (r) => !r.checkOutTime
).length;

const qrCheckIns = todayRecords.filter(
  (r) => String(r.method || '').toLowerCase().includes('qr')
).length;

const qrAccessRate = totalCheckIns
  ? ((qrCheckIns / totalCheckIns) * 100).toFixed(1)
  : '0.0';
  const selectedMember = members.find(
  (member) => member._id === manualForm.memberId
);

const selectedMemberBranch = branches.find(
  (branch) =>
    String(branch._id) ===
    String(selectedMember?.branchId?._id || selectedMember?.branchId)
);
  const filteredRecords = records.filter((r) => {
  const memberName = r.memberId?.userId?.name || '';
  const memberCode = r.memberId?.memberCode || '';
  const branchName = r.branchId?.name || '';

  const matchesSearch = `${memberName} ${memberCode}`
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesBranch =
    branchFilter === 'All' ||
    branchName.toLowerCase().includes(branchFilter.toLowerCase());

  return matchesSearch && matchesBranch;
});

  
      const handleManualCheckin = async (e) => {
  e.preventDefault();

  if (!manualForm.memberId) {
    toast.error('Please select a member');
    return;
  }

  const selectedMember = members.find(
    (member) => member._id === manualForm.memberId
  );

  const selectedMemberBranch = branches.find(
  (branch) =>
    branch._id === (
      selectedMember?.branchId?._id || selectedMember?.branchId
    )
);

  const branchId =
    selectedMember?.branchId?._id || selectedMember?.branchId;

  if (!branchId) {
    toast.error('No branch assigned to this member');
    return;
  }

  try {
    await apiClient.post('/attendance/check-in', {
      memberId: manualForm.memberId,
      branchId: branchId,
      method: 'manual_staff',
      notes: 'Manual check-in from Admin Panel',
    });

    const response = await apiClient.get('/attendance');
    setRecords(response?.attendances || []);

    setManualModalOpen(false);
    setManualForm({ memberId: '' });

    toast.success('Member check-in successful!');
  } catch (error) {
    console.error('Check-in failed:', error);
    toast.error(
      error.response?.data?.message || 'Failed to check in member'
    );
  }
};

  return (
    <div className="attendance-overview-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Club Attendance & Turnstile Logs</h1>
          <p className="admin-page-subtitle">
            Live turnstile check-ins across RFID card readers, mobile QR scans, and facial recognition terminals.
          </p>
        </div>
        <Button variant="primary" size="md" icon={UserCheck} onClick={() => setManualModalOpen(true)}>
          Manual Member Check-in
        </Button>
      </div>

      {/* Attendance Stats Cards */}
      <div className="admin-stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div>
            <span className="stat-info-title">Today's Total Check-ins</span>
            <h3 className="stat-info-val">{totalCheckIns}</h3>
            <p className="stat-info-delta positive">Today's database records</p>
          </div>
          <div className="stat-icon-container blue"><Clock size={22} /></div>
        </div>
        <div className="stat-card">
          <div>
            <span className="stat-info-title">Currently in Gym Floors</span>
            <h3 className="stat-info-val">{currentlyInGym}</h3>
            <p className="stat-info-delta" style={{ color: 'var(--color-primary)' }}>Based on active check-ins</p>
          </div>
          <div className="stat-icon-container green"><UserCheck size={22} /></div>
        </div>
        <div className="stat-card">
          <div>
            <span className="stat-info-title">Peak Rush Hour</span>
            <h3 className="stat-info-val">{'N/A'}</h3>
            <p className="stat-info-delta" style={{ color: 'var(--status-warning)' }}>Based on attendance records</p>
          </div>
          <div className="stat-icon-container amber"><Clock size={22} /></div>
        </div>
        <div className="stat-card">
          <div>
            <span className="stat-info-title">QR Mobile Key Access</span>
            <h3 className="stat-info-val">{qrAccessRate}%</h3>
            <p className="stat-info-delta" style={{ color: 'var(--color-secondary)' }}>Touchless check-in rate</p>
          </div>
          <div className="stat-icon-container purple"><QrCode size={22} /></div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg)' }}>
        <div className="admin-toolbar-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search check-in log by member or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>

        <div className="admin-toolbar-filters">
          <select
            className="select-field"
            style={{ width: 'auto' }}
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
          >
            <option value="All">All Club Locations</option>

{branches.map((branch) => (
  <option key={branch._id} value={branch.name}>
    {branch.name}
  </option>
))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Log Reference</th>
              <th>Member Name & ID</th>
              <th>Club Location</th>
              <th>Check-in Timestamp</th>
              <th>Access Verification Method</th>
              <th>Session Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((rec) => (
  <tr key={rec._id}>
    <td>{rec._id}</td>

    <td>
      {rec.memberId?.userId?.name || 'Unknown Member'}
      <br />
      {rec.memberId?.memberCode || ''}
    </td>

    <td>{rec.branchId?.name || 'N/A'}</td>

    <td>
      {rec.checkInTime
        ? new Date(rec.checkInTime).toLocaleString('en-IN')
        : 'N/A'}
    </td>

    <td>
      {String(rec.method || 'N/A').replace(/_/g, ' ')}
    </td>

    <td>
      <Badge
        variant={!rec.checkOutTime ? 'success' : 'neutral'}
        size="sm"
      >
        {!rec.checkOutTime ? 'Active Workout' : 'Completed'}
      </Badge>
    </td>
  </tr>
))}
          </tbody>
        </table>
      </div>

      {/* Manual Check-in Modal */}
      <Modal
        isOpen={manualModalOpen}
        onClose={() => setManualModalOpen(false)}
        title="Manual Front Desk Check-in"
        subtitle="Log an athlete entry without a smartphone QR or keycard."
        size="sm"
      >
        <form onSubmit={handleManualCheckin}>
          <div className="input-group">
  <label className="input-label">Select Member *</label>
  <select
    className="select-field"
    value={manualForm.memberId}
    required
    onChange={(e) =>
      setManualForm({ memberId: e.target.value })
    }
  >
    <option value="">Choose a Member</option>

    {members.map((member) => (
      <option key={member._id} value={member._id}>
        {member.userId?.name || 'Unknown Member'} - {member.memberCode || ''}
      </option>
    ))}
  </select>
</div>

          <div className="input-group">
  <label className="input-label">Assigned Branch</label>
  <input
    className="select-field"
    value={
      selectedMember?.branchId?.name ||
      selectedMemberBranch?.name || 'No branch assigned'
    }
    readOnly
  />
</div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" size="md" onClick={() => setManualModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Authorize Turnstile Entry
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AttendanceOverview;

