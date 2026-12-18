import React, { useState, useEffect } from 'react';
import {
  Tag,
  Plus,
  Edit2,
  Trash2,
  Check,
  DollarSign,
  Sparkles,
} from 'lucide-react';
import membershipService from '../services/membershipService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import { formatCurrency } from '../utils/formatters';
import { useToast } from '../hooks/useToast';

export const MembershipManagement = () => {
  const [plans, setPlans] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [form, setForm] = useState({
    name: '',
    price: 49,
    period: 'month',
    badge: '',
    description: '',
    featured: false,
    features: '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    const data = await membershipService.getAllPlans();
    setPlans(data);
  };

  const handleOpenAdd = () => {
    setEditingPlan(null);
    setForm({
      name: '',
      price: 49,
      period: 'month',
      badge: 'New Package',
      description: 'Custom tailored fitness package.',
      featured: false,
      features: 'Full Gym Access\nLocker Room & Showers\nMobile App Barcode',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEdit = (plan) => {
    setEditingPlan(plan);
    setForm({
      name: plan.name,
      price: plan.price,
      period: plan.period,
      badge: plan.badge || '',
      description: plan.description,
      featured: Boolean(plan.featured),
      features: plan.features.join('\n'),
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Plan name is required';
    if (!form.price || form.price <= 0) errs.price = 'Valid price is required';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);
    try {
      if (editingPlan) {
        await membershipService.updatePlan(editingPlan.id, form);
        toast.success(`Plan ${form.name} updated.`);
      } else {
        await membershipService.createPlan(form);
        toast.success(`New plan ${form.name} created!`);
      }
      setIsModalOpen(false);
      loadPlans();
    } catch {
      toast.error('Failed to save plan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await membershipService.deletePlan(deleteConfirm.id);
      toast.success(`Plan ${deleteConfirm.name} deleted.`);
      setDeleteConfirm(null);
      loadPlans();
    } catch {
      toast.error('Failed to delete membership plan.');
    }
  };

  return (
    <div className="membership-management-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Membership Plans & Pricing</h1>
          <p className="admin-page-subtitle">
            Manage membership tiers, feature entitlements, pricing cycles, and promotional badges.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={handleOpenAdd}>
          Create New Plan
        </Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {plans.map((p) => (
          <div key={p.id} className={`card card-bordered card-p-md ${p.featured ? 'card-hover' : ''}`} style={{ backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <div>
                <h3 style={{ fontSize: '1.35rem', margin: '0 0 0.25rem 0' }}>{p.name}</h3>
                {p.featured && <Badge variant="primary" size="sm">Featured Flagship</Badge>}
              </div>
              <div className="table-actions">
                <button type="button" className="table-action-btn" onClick={() => handleOpenEdit(p)} title="Edit Plan">
                  <Edit2 size={14} />
                </button>
                <button type="button" className="table-action-btn delete" onClick={() => setDeleteConfirm(p)} title="Delete Plan">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>
                {formatCurrency(p.price)}
              </span>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>/{p.period}</span>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', minHeight: '40px' }}>
              {p.description}
            </p>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: 'auto' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                Included Amenities:
              </span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8125rem' }}>
                {p.features.slice(0, 4).map((f, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Check size={14} color="var(--color-secondary)" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Plan Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPlan ? `Edit Tier: ${editingPlan.name}` : 'Create Membership Plan'}
        subtitle="Configure pricing, billing intervals, and included amenities."
      >
        <form onSubmit={handleSave}>
          <Input
            label="Plan Name"
            name="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            placeholder="e.g. Platinum All-Access"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Price (INR)"
              name="price"
              type="number"
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              error={errors.price}
            />
            <Input
              label="Promotional Badge"
              name="badge"
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
              placeholder="e.g. Best Value"
            />
          </div>

          <div className="input-group">
            <label className="input-label">Description</label>
            <input
              type="text"
              className="input-field"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief summary of member benefits"
            />
          </div>

          <div className="input-group">
            <label className="input-label">Features / Perks (1 per line)</label>
            <textarea
              className="textarea-field"
              rows={4}
              value={form.features}
              onChange={(e) => setForm({ ...form, features: e.target.value })}
              placeholder="Enter included perks separated by newlines"
            />
          </div>

          <div className="input-group" style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <span>Highlight as Featured / Most Popular plan</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="outline" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={saving}>
              {editingPlan ? 'Update Plan' : 'Create Plan'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Plan Deletion"
        subtitle={`Permanently delete ${deleteConfirm?.name}?`}
        size="sm"
      >
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Deleting this tier will not affect existing members already enrolled, but will hide it from new registrations.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <Button variant="outline" size="md" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleDelete}>
            Delete Plan
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default MembershipManagement;

