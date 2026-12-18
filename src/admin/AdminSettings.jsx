import React, { useState } from 'react';
import {
  Settings,
  Save,
  Globe,
  Bell,
  Shield,
  Server,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Badge from '../components/common/Badge';
import { useToast } from '../hooks/useToast';
import adminService from '../services/adminService';

export const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);
  const [testingApi, setTestingApi] = useState(false);
  const toast = useToast();
  React.useEffect(() => {
  const loadSettings = async () => {
    try {
      const data = await adminService.getSettings();

      setSettings((prev) => ({
        ...prev,
        ...data,
        bookingWindowDays: String(data.bookingWindowDays ?? 7),
        cancellationWindowHours: String(data.cancellationWindowHours ?? 2),
      }));
    } catch (error) {
      toast.error('Failed to load system settings.');
    }
  };

  loadSettings();
}, []);
  const [settings, setSettings] = useState({
  gymName: 'FlexiFit',
  supportPhone: '',
  supportEmail: '',
  currency: 'INR',
  bookingWindowDays: '7',
  cancellationWindowHours: '2',
  enableSmsReminders: false,
  enableEmailInvoices: true,
  enableTurnstileAlerts: false,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
});

  const handleSave = async (e) => {
  e.preventDefault();
  setSaving(true);

  try {
    const dataToSave = {
      gymName: settings.gymName,
      supportPhone: settings.supportPhone,
      supportEmail: settings.supportEmail,
      currency: settings.currency,
      bookingWindowDays: Number(settings.bookingWindowDays),
      cancellationWindowHours: Number(settings.cancellationWindowHours),
      enableSmsReminders: settings.enableSmsReminders,
      enableEmailInvoices: settings.enableEmailInvoices,
      enableTurnstileAlerts: settings.enableTurnstileAlerts,
    };

    await adminService.updateSettings(dataToSave);
    toast.success('System settings saved successfully.');
  } catch (error) {
    toast.error('Failed to save system settings.');
  } finally {
    setSaving(false);
  }
};

  const handleTestApi = async () => {
  setTestingApi(true);

  try {
    await adminService.getSettings();
    toast.success('Backend API connection successful!');
  } catch (error) {
    toast.error('Backend API connection failed. Please check your server.');
  } finally {
    setTestingApi(false);
  }
};

  return (
    <div className="admin-settings-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">System & Club Settings</h1>
          <p className="admin-page-subtitle">
            Configure global brand parameters, booking cancellation policies, notification webhooks, and API connections.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Save} onClick={handleSave} loading={saving}>
          Save All Changes
        </Button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
        <button
          type="button"
          className={`btn btn-sm ${activeTab === 'general' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('general')}
        >
          General Information
        </button>
        <button
          type="button"
          className={`btn btn-sm ${activeTab === 'policies' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('policies')}
        >
          Booking Policies
        </button>
        <button
          type="button"
          className={`btn btn-sm ${activeTab === 'notifications' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
        <button
          type="button"
          className={`btn btn-sm ${activeTab === 'api' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('api')}
        >
          Backend API Integration
        </button>
      </div>

      <form onSubmit={handleSave} style={{ maxWidth: '780px' }}>
        {activeTab === 'general' && (
          <div className="card card-bordered card-p-md" style={{ backgroundColor: '#FFFFFF' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Brand & Contact Configuration</h3>
            <Input
              label="Fitness Organization Name"
              name="gymName"
              value={settings.gymName}
              onChange={(e) => setSettings({ ...settings, gymName: e.target.value })}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input
                label="Support Telephone"
                name="supportPhone"
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
              />
              <Input
                label="Support Inquiries Email"
                name="supportEmail"
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Operating Currency</label>
              <select
                className="select-field"
                value={settings.currency}
                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
              >
                <option value="INR (₹)">INR (₹) - Indian Rupees</option>
                <option value="USD ($)">USD ($) - US Dollars</option>
                <option value="CAD ($)">CAD ($) - Canadian Dollars</option>
                <option value="EUR (€)">EUR (€) - Euros</option>
                <option value="GBP (£)">GBP (£) - British Pounds</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === 'policies' && (
          <div className="card card-bordered card-p-md" style={{ backgroundColor: '#FFFFFF' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Class Scheduling & Turnstile Rules</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input
                label="Advance Booking Window (Days)"
                name="bookingWindowDays"
                type="number"
                value={settings.bookingWindowDays}
                onChange={(e) => setSettings({ ...settings, bookingWindowDays: e.target.value })}
                helperText="How many days in advance members can reserve a spot."
              />
              <Input
                label="Cancellation Cutoff Window (Hours)"
                name="cancellationWindowHours"
                type="number"
                value={settings.cancellationWindowHours}
                onChange={(e) => setSettings({ ...settings, cancellationWindowHours: e.target.value })}
                helperText="Minimum hours notice before session start to avoid penalty."
              />
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="card card-bordered card-p-md" style={{ backgroundColor: '#FFFFFF' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Automated Member Communications</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={settings.enableSmsReminders}
                  onChange={(e) => setSettings({ ...settings, enableSmsReminders: e.target.checked })}
                />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>SMS Class Reminders</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Send SMS notification 90 minutes prior to scheduled studio workouts.
                  </span>
                </div>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={settings.enableEmailInvoices}
                  onChange={(e) => setSettings({ ...settings, enableEmailInvoices: e.target.checked })}
                />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Automated Billing Invoices</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Instantly email PDF receipts whenever membership fees process.
                  </span>
                </div>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={settings.enableTurnstileAlerts}
                  onChange={(e) => setSettings({ ...settings, enableTurnstileAlerts: e.target.checked })}
                />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>VIP Entry Staff Notifications</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Alert front desk tablets when VIP Black Card members scan into the turnstiles.
                  </span>
                </div>
              </label>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="card card-bordered card-p-md" style={{ backgroundColor: '#FFFFFF' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Axios Backend API Service</h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0 }}>
                  Environment variable: <code style={{ color: 'var(--color-primary)' }}>VITE_API_BASE_URL</code>
                </p>
              </div>
              <Badge variant="success" size="sm">
                Axios Client Configured
              </Badge>
            </div>

            <Input
              label="REST API Base URL"
              name="apiBaseUrl"
              value={settings.apiBaseUrl}
              onChange={(e) => setSettings({ ...settings, apiBaseUrl: e.target.value })}
              helperText="All requests from authService, memberService, branchService, and bookingService dispatch here."
            />

            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', border: '1px solid var(--border-color)' }}>
              <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem 0', fontWeight: 600 }}>
                Services Prepared for Member 3's Backend APIs:
              </p>
              <ul style={{ fontSize: '0.75rem', margin: 0, paddingLeft: '1.25rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <li><code>src/services/api.js</code> - Central Axios client with bearer token injector</li>
                <li><code>src/services/authService.js</code> - Login, register, OTP verification, password reset</li>
                <li><code>src/services/memberService.js</code> - Member CRUD endpoints</li>
                <li><code>src/services/branchService.js</code> - Club locations and amenity data</li>
                <li><code>src/services/bookingService.js</code> - Class reservation endpoints</li>
                <li><code>src/services/membershipService.js</code> - Tier subscriptions and billing</li>
              </ul>
            </div>

            <Button
              type="button"
              variant="outline"
              size="md"
              icon={Server}
              onClick={handleTestApi}
              loading={testingApi}
            >
              Test Backend API Endpoint
            </Button>
          </div>
        )}
      </form>
    </div>
  );
};

export default AdminSettings;

