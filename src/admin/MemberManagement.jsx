import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Plus,
  Edit2,
  Trash2,
  Filter,
  CheckCircle,
  AlertTriangle,
  X,
} from 'lucide-react';
import memberService from '../services/memberService';
import apiClient from '../services/api';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import { useToast } from '../hooks/useToast';
import { isValidEmail, isValidPhone } from '../utils/validators';

export const MemberManagement = () => {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [planFilter, setPlanFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [deleteConfirmMember, setDeleteConfirmMember] = useState(null);
  const [branches, setBranches] = useState([]);
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [branchesLoading, setBranchesLoading] = useState(true);
  

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    plan: 'Core Athlete',
    branchId: '',
    status: 'Active',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    loadMembers();
  }, [search, statusFilter, planFilter]);
  useEffect(()=> {
    const fetchBranches = async () => {
      try {
        const response = await apiClient.get('/branches');
        const branchList = Array.isArray(response)
          ? response
          : response?.branches || response?.items || [];
        setBranches(branchList);
      } catch (error) {
        console.error('Failed to load branches:', error);
      } finally {
        setBranchesLoading(false);
      }
    };
    fetchBranches();
  }, []);

  useEffect(() => {
  const fetchPlans = async () => {
    try {
      const response = await apiClient.get('/membership-plans');
      const planList = Array.isArray(response)
        ? response
        : response?.plans || response?.items || [];

      setPlans(planList.filter((plan) => plan.isActive));
    } catch (error) {
      console.error('Failed to load membership plans:', error);
    } finally {
      setPlansLoading(false);
    }
  };

  fetchPlans();
}, []);

  const loadMembers = async () => {
    const data = await memberService.getAllMembers({
      search,
      status: statusFilter,
      plan: planFilter,
    });
    setMembers(data);
  };

  const handleOpenAdd = () => {
    setEditingMember(null);
    setForm({
      name: '',
      email: '',
      phone: '',
      password: '',
      plan: plans[0]?.name || '',
      branchId: '',
      status: 'Active',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member) => {
    setEditingMember(member);
    setForm({
      name: member.name,
      email: member.email,
      phone: member.phone,
      password: '',
      plan: member.plan,
      branch: member.branch,
      status: member.status,
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleSaveMember = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!isValidEmail(form.email)) errs.email = 'Valid email is required';
    if (!isValidPhone(form.phone)) errs.phone = 'Valid phone is required';
    if (!form.branchId) errs.branchId = 'Please select a branch';
    if (!editingMember && !form.password.trim()) {errs.password = 'Password is required ';}
    if (!editingMember && form.password.length < 6) {errs.password = 'Password must be at least 6 characters';}

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);
    try {
      if (editingMember) {
        await memberService.updateMember(editingMember.id, form);
        toast.success(`Member ${form.name} updated successfully.`);
      } else {
        await memberService.createMember(form);
        toast.success(`Member ${form.name} enrolled with ${form.plan}!`);
      }
      setIsModalOpen(false);
      loadMembers();
    } catch(error) {
      console.error('Failed to save member:', error.response?.data || error);
      toast.error(error.response?.data?.message ||'Failed to save member record.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMember = async () => {
    if (!deleteConfirmMember) return;
    try {
      await memberService.deleteMember(deleteConfirmMember.id);
      toast.success(`Member record ${deleteConfirmMember.name} deleted.`);
      setDeleteConfirmMember(null);
      loadMembers();
    } catch {
      toast.error('Failed to delete member.');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return <Badge variant="success" size="sm">Active</Badge>;
      case 'Expiring Soon':
        return <Badge variant="warning" size="sm">Expiring</Badge>;
      case 'Inactive':
        return <Badge variant="danger" size="sm">Inactive</Badge>;
      default:
        return <Badge variant="neutral" size="sm">{status}</Badge>;
    }
  };

  return (
    <div className="member-management-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Member Directory</h1>
          <p className="admin-page-subtitle">
            Manage athlete accounts, membership tiers, branch authorizations, and attendance logs.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={handleOpenAdd}>
          Enroll New Member
        </Button>
      </div>

      {/* Filter Toolbar */}
      <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg)' }}>
        <div className="admin-toolbar-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search by name, email, or member ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>

        <div className="admin-toolbar-filters">
          <select
            className="select-field"
            style={{ width: 'auto' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Membership Statuses</option>
            <option value="Active">Active</option>
            <option value="Expiring Soon">Expiring Soon</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            className="select-field"
            style={{ width: 'auto' }}
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
          >
            <option value="All">All Plan Tiers</option>
            {plans.map((plan) => (
  <option key={plan._id} value={plan.name}>
    {plan.name}
  </option>
))}
          </select>
        </div>
      </div>

      {/* Table */}
      {members.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Members Found"
          description="No athlete records match your current filter criteria."
          actionLabel="Enroll First Member"
          onAction={handleOpenAdd}
        />
      ) : (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Member Info</th>
                <th>Member ID</th>
                <th>Plan Tier</th>
                <th>Assigned Branch</th>
                <th>Status</th>
                <th>Visits</th>
                <th>Join Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>
                    <div className="member-cell">
                      <img src={member.avatar} alt={member.name} className="member-avatar" />
                      <div className="member-cell-info">
                        <span className="member-cell-name">{member.name}</span>
                        <span className="member-cell-email">{member.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.8rem' }}>
                      {member.id}
                    </span>
                  </td>
                  <td>
                    <Badge variant="primary" size="sm">{member.plan}</Badge>
                  </td>
                  <td style={{ fontSize: '0.8125rem' }}>{member.branch}</td>
                  <td>{getStatusBadge(member.status)}</td>
                  <td style={{ fontWeight: 700 }}>{member.attendanceCount}</td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{member.joinDate}</td>
                  <td>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="table-action-btn"
                        onClick={() => handleOpenEdit(member)}
                        title="Edit Member"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        type="button"
                        className="table-action-btn delete"
                        onClick={() => setDeleteConfirmMember(member)}
                        title="Delete Member"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination-wrapper">
            <span className="pagination-text">Showing {members.length} member profiles</span>
            <div className="pagination-btns">
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">Next</button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Member Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMember ? `Edit Member: ${editingMember.name}` : 'Enroll New Member'}
        subtitle="Manage athlete credentials, home branch club, and tier status."
      >
        <form onSubmit={handleSaveMember}>
          <Input
            label="Full Name"
            name="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            placeholder="e.g. Jordan Miller"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Email Address"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
              placeholder="jordan@example.com"
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              error={errors.phone}
              placeholder="+1 (555) 012-3456"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              required={!editingMember}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
              placeholder="Enter member password"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Membership Plan</label>
              
               <select
  className="select-field"
  value={form.plan}
  onChange={(e) => setForm({ ...form, plan: e.target.value })}
  disabled={plansLoading}
>
  <option value="">
    {plansLoading ? 'Loading plans...' : 'Select Membership Plan'}
  </option>

  {plans.map((plan) => (
    <option key={plan._id} value={plan.name}>
      {plan.name} - ₹{plan.price}
    </option>
  ))}
</select>
              
            </div>

            <div className="input-group">
              <label className="input-label">Status</label>
              <select
                className="select-field"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Expiring Soon">Expiring Soon</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Home Gym Branch</label>
            <select
              className="select-field"
              value={form.branchId}
              onChange={(e) => setForm({ ...form, branchId: e.target.value })}
            >
              <option value="">{branchesLoading ? 'Loading branches...' : 'Select Branch'}</option>
              {branches.map((branch) => (
                <option key={branch._id} value={branch._id}>
                  {branch.name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={saving}>
              {editingMember ? 'Update Profile' : 'Enroll Member'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmMember}
        onClose={() => setDeleteConfirmMember(null)}
        title="Confirm Member Removal"
        subtitle={`Are you sure you want to delete ${deleteConfirmMember?.name} (${deleteConfirmMember?.id})?`}
        size="sm"
      >
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          This will revoke digital barcode keycard access and cancel recurring membership dues. This action is irreversible.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <Button variant="outline" size="md" onClick={() => setDeleteConfirmMember(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleDeleteMember}>
            Delete Member
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default MemberManagement;

