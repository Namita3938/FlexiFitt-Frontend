import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Search,
  Plus,
  Edit2,
  Trash2,
  Users,
  Clock,
  Phone,
  Star,
} from 'lucide-react';
import branchService from '../services/branchService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import { useToast } from '../hooks/useToast';

export const BranchManagement = () => {
  const [branches, setBranches] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [form, setForm] = useState({
    name: '',
    city: '',
    address: '',
    phone: '',
    email: '',
    hours: 'Mon - Sun: 5:00 AM - 11:00 PM',
    manager: '',
    capacity: 350,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    loadBranches();
  }, [search]);

  const loadBranches = async () => {
    const data = await branchService.getAllBranches({ search });
    setBranches(data);
  };

  const handleOpenAdd = () => {
    setEditingBranch(null);
    setForm({
      name: '',
      city: 'Austin, TX',
      address: '',
      phone: '+1 (512) 555-0199',
      email: 'austin@flexifit.com',
      hours: 'Mon - Sun: 5:00 AM - 11:00 PM',
      manager: '',
      capacity: 350,
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEdit = (branch) => {
    setEditingBranch(branch);
    setForm({
      name: branch.name,
      city: branch.city,
      address: branch.address,
      phone: branch.phone,
      email: branch.email,
      hours: branch.hours,
      manager: branch.manager,
      capacity: branch.capacity,
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Branch name is required';
    if (!form.address.trim()) errs.address = 'Street address is required';
    if (!form.manager.trim()) errs.manager = 'Manager name is required';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);
    try {
      if (editingBranch) {
        await branchService.updateBranch(editingBranch.id, form);
        toast.success(`Branch ${form.name} updated.`);
      } else {
        await branchService.createBranch(form);
        toast.success(`New location ${form.name} launched!`);
      }
      setIsModalOpen(false);
      loadBranches();
    } catch {
      toast.error('Failed to save branch.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await branchService.deleteBranch(deleteConfirm.id);
      toast.success(`Location ${deleteConfirm.name} decommissioned.`);
      setDeleteConfirm(null);
      loadBranches();
    } catch {
      toast.error('Failed to delete branch.');
    }
  };

  return (
    <div className="branch-management-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Gym Branch Network</h1>
          <p className="admin-page-subtitle">
            Configure club physical facilities, operating timetables, capacity thresholds, and on-site managers.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={handleOpenAdd}>
          Add New Location
        </Button>
      </div>

      <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg)' }}>
        <div className="admin-toolbar-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search branches by city or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {branches.length} Registered Clubs
        </span>
      </div>

      {branches.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="No Branches Found"
          description="No club locations found for this query."
          actionLabel="Add Club"
          onAction={handleOpenAdd}
        />
      ) : (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Club Name & City</th>
                <th>Physical Address</th>
                <th>General Manager</th>
                <th>Capacity</th>
                <th>Active Athletes</th>
                <th>Operating Hours</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img
                        src={b.image}
                        alt={b.name}
                        style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                      />
                      <div>
                        <span style={{ fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>{b.name}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600 }}>{b.city}</span>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.8125rem', maxWidth: '240px' }}>{b.address}</td>
                  <td style={{ fontWeight: 600 }}>{b.manager}</td>
                  <td>
                    <span style={{ fontWeight: 700 }}>{b.capacity}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}> max</span>
                  </td>
                  <td>
                    <Badge variant="primary" size="sm">
                      {b.activeMembers || 0} enrolled
                    </Badge>
                  </td>
                  <td style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{b.hours}</td>
                  <td>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="table-action-btn"
                        onClick={() => handleOpenEdit(b)}
                        title="Edit Location"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        type="button"
                        className="table-action-btn delete"
                        onClick={() => setDeleteConfirm(b)}
                        title="Delete Location"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Branch Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingBranch ? `Edit Location: ${editingBranch.name}` : 'Add New Gym Branch'}
        subtitle="Configure physical address, management, and capacity metrics."
      >
        <form onSubmit={handleSave}>
          <Input
            label="Club Name"
            name="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            placeholder="e.g. FlexiFit South Congress Hub"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="City / Metro Region"
              name="city"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Austin, TX"
            />
            <Input
              label="General Manager"
              name="manager"
              required
              value={form.manager}
              onChange={(e) => setForm({ ...form, manager: e.target.value })}
              error={errors.manager}
              placeholder="e.g. Taylor Swift-Reed"
            />
          </div>

          <Input
            label="Street Address"
            name="address"
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            error={errors.address}
            placeholder="1200 S Congress Ave, Austin, TX 78704"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Contact Phone"
              name="phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <Input
              label="Max Fire Safety Capacity"
              name="capacity"
              type="number"
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: e.target.value })}
            />
          </div>

          <Input
            label="Operating Hours String"
            name="hours"
            value={form.hours}
            onChange={(e) => setForm({ ...form, hours: e.target.value })}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={saving}>
              {editingBranch ? 'Update Location' : 'Create Location'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Branch Decommission"
        subtitle={`Permanently remove ${deleteConfirm?.name}?`}
        size="sm"
      >
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Warning: All active members assigned to this branch must be transferred to an alternative location first.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <Button variant="outline" size="md" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleDelete}>
            Decommission Location
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default BranchManagement;

