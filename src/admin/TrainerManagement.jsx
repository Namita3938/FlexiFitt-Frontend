import React, { useState, useEffect } from 'react';
import {
  Dumbbell,
  Search,
  Plus,
  Edit2,
  Trash2,
  Star,
  Users,
  Award,
} from 'lucide-react';
import trainerService from '../services/trainerService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import { useToast } from '../hooks/useToast';
import apiClient from '../services/api';

export const TrainerManagement = () => {
  const [trainers, setTrainers] = useState([]);
  const [branches, setBranches]= useState([]);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [deleteConfirmTrainer, setDeleteConfirmTrainer] = useState(null);

  const [form, setForm] = useState({
    name: '',
    role: '',
    branch: 'Downtown Flagship',
    experience: '5+ Years',
    specialties: '',
    certifications: '',
    bio: '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    loadTrainers();
  }, [search, branchFilter]);
  useEffect(() => {
  const loadBranches = async () => {
    try {
      const response = await apiClient.get('/branches');

      const branchList = Array.isArray(response)
        ? response
        : response?.branches || response?.items || [];

      setBranches(branchList);
    } catch (error) {
      console.error('Failed to load branches:', error);
    }
  };

  loadBranches();
}, []);

  const loadTrainers = async () => {
    const data = await trainerService.getAllTrainers({
      search,
      branch: branchFilter,
    });
    setTrainers(data);
  };

  const handleOpenAdd = () => {
    setEditingTrainer(null);
    setForm({
      name: '',
      role: '',
      branch: '',
      experience: '',
      specialties: '',
      certifications: '',
      bio: '',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEdit = (trainer) => {
    setEditingTrainer(trainer);
    setForm({
      name: trainer.name,
      role: trainer.role,
      branch: trainer.branch,
      experience: trainer.experienceYears
  ? String(trainer.experienceYears)
  : '',
      specialties: trainer.specialties.join(', '),
      certifications: trainer.certifications.join(', '),
      bio: trainer.bio,
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Trainer name is required';
    if (!form.role.trim()) errs.role = 'Role / title is required';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);
    try {
      if (editingTrainer) {
        await trainerService.updateTrainer(editingTrainer.id, form);
        toast.success(`Coach ${form.name} updated.`);
      } else {
        await trainerService.createTrainer(form);
        toast.success(`Coach ${form.name} added to staff roster!`);
      }
      setIsModalOpen(false);
      loadTrainers();
    } catch (error) {
  console.error('Trainer save error:', error);
  toast.error(
    error?.response?.data?.message ||
    error?.message ||
    'Failed to save trainer record.'
  );
} finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirmTrainer) return;
    try {
      await trainerService.deleteTrainer(deleteConfirmTrainer.id);
      toast.success(`Coach ${deleteConfirmTrainer.name} removed from roster.`);
      setDeleteConfirmTrainer(null);
      loadTrainers();
    } catch {
      toast.error('Failed to remove trainer.');
    }
  };

  return (
    <div className="trainer-management-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Coaching Staff Directory</h1>
          <p className="admin-page-subtitle">
            Manage accredited personal trainers, group studio instructors, and performance coaches.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={handleOpenAdd}>
          Register New Coach
        </Button>
      </div>

      {/* Toolbar */}
      <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg)' }}>
        <div className="admin-toolbar-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search coaches by name, specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>

        <div className="admin-toolbar-filters">
          <select
  className="select-field"
  value={branchFilter}
  onChange={(e) => setBranchFilter(e.target.value)}
>
  <option value="All">All Branches</option>
  {branches.map((branch) => (
    <option key={branch._id} value={branch.name}>
      {branch.name}
    </option>
  ))}
</select>
        </div>
      </div>

      {/* Table */}
      {trainers.length === 0 ? (
        <EmptyState
          icon={Dumbbell}
          title="No Coaches Found"
          description="No trainers match your search or branch selection."
          actionLabel="Register Coach"
          onAction={handleOpenAdd}
        />
      ) : (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Coach Profile</th>
                <th>Role / Specialty</th>
                <th>Assigned Branch</th>
                <th>Active Clients</th>
                <th>Rating</th>
                <th>Experience</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {trainers.map((tr) => (
                <tr key={tr.id}>
                  <td>
                    <div className="member-cell">
                      <img src={tr.avatar} alt={tr.name} className="member-avatar" />
                      <div className="member-cell-info">
                        <span className="member-cell-name">{tr.name}</span>
                        <span className="member-cell-email">{tr.certifications.slice(0, 2).join(', ')}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)', display: 'block' }}>
                      {tr.role}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {tr.specialties.slice(0, 3).join(' • ')}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.8125rem' }}>{tr.branch}</td>
                  <td style={{ fontWeight: 700 }}>{tr.clients} active</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 700 }}>
                      <Star size={13} fill="#EAB308" color="#EAB308" />
                      <span>{tr.rating}</span>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.8125rem' }}>{tr.experience}</td>
                  <td>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="table-action-btn"
                        onClick={() => handleOpenEdit(tr)}
                        title="Edit Coach"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        type="button"
                        className="table-action-btn delete"
                        onClick={() => setDeleteConfirmTrainer(tr)}
                        title="Remove Coach"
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

      {/* Add / Edit Coach Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTrainer ? `Edit Coach: ${editingTrainer.name}` : 'Register New Coach'}
        subtitle="Manage credentials, bio, and assigned location."
      >
        <form onSubmit={handleSave}>
          <Input
            label="Full Name"
            name="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            placeholder="e.g. Marcus Bradley"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Role / Title"
              name="role"
              required
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              error={errors.role}
              placeholder="e.g. Lead Strength Coach"
            />
            <div className="input-group">
              <label className="input-label">Assigned Branch</label>
              <select
                className="select-field"
                value={form.branch}
                onChange={(e) => {
  setForm({ ...form, branch: e.target.value });
}}
              >
                <option value="">Select Branch</option>
                {branches.map((branch) => (
  <option key={branch._id} value={branch.name}>
    {branch.name}
  </option>
))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Years Experience"
              name="experience"
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              placeholder="e.g. 7+ Years"
            />
            <Input
              label="Certifications (comma separated)"
              name="certifications"
              value={form.certifications}
              onChange={(e) => setForm({ ...form, certifications: e.target.value })}
              placeholder="CSCS, NASM, USAW"
            />
          </div>

          <Input
            label="Specialties (comma separated)"
            name="specialties"
            value={form.specialties}
            onChange={(e) => setForm({ ...form, specialties: e.target.value })}
            placeholder="Powerlifting, HIIT, Mobility"
          />

          <div className="input-group">
            <label className="input-label">Short Biography</label>
            <textarea
              className="textarea-field"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Coach background and training focus..."
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={saving}>
              {editingTrainer ? 'Update Profile' : 'Save Coach'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmTrainer}
        onClose={() => setDeleteConfirmTrainer(null)}
        title="Confirm Coach Removal"
        subtitle={`Remove ${deleteConfirmTrainer?.name} from staff records?`}
        size="sm"
      >
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          This will unassign active class sessions led by this trainer.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <Button variant="outline" size="md" onClick={() => setDeleteConfirmTrainer(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleDelete}>
            Remove Coach
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default TrainerManagement;

