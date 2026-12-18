import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Search,
  Plus,
  DollarSign,
  Download,
  Eye,
  CheckCircle,
  AlertCircle,
  Printer,
} from 'lucide-react';
import { apiClient } from '../services/api';
import { formatCurrency } from '../utils/formatters';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import { useToast } from '../hooks/useToast';

export const PaymentOverview = () => {
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewingInvoice, setViewingInvoice] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [form, setForm] = useState({
    memberId: '',
    plan: 'Monthly Gym Membership',
    amount: 1000,
  });
  const toast = useToast();
  console.log('Toast object:', toast);
console.log('Toast error function:', toast?.error);
  useEffect(() => {
  const fetchBillingData = async () => {
    try {
      const [invoiceResponse, paymentResponse, memberResponse] = await Promise.all([
        apiClient.get('/invoices'),
        apiClient.get('/payments'),
        apiClient.get('/members')
      ]);

      setInvoices(invoiceResponse?.invoices || []);
      setPayments(paymentResponse?.payments || []);
      setMembers(memberResponse?.members || []);

    } catch (error) {
      console.error('Failed to fetch billing data:', error);
      toast.error('Unable to load billing data.');
    }
  };

  fetchBillingData();
}, []);
const now = new Date();

const completedPayments = payments.filter(
  (p) => p.status?.toLowerCase() === 'completed'
);

// This month's collections
const monthlyCollections = completedPayments
  .filter((p) => {
    if (!p.paidAt) return false;

    const paidDate = new Date(p.paidAt);

    return (
      paidDate.getMonth() === now.getMonth() &&
      paidDate.getFullYear() === now.getFullYear()
    );
  })
  .reduce((sum, p) => sum + Number(p.amount || 0), 0);

// Pending and overdue invoice dues
const pendingDues = invoices
  .filter((inv) =>
    ['issued', 'overdue'].includes(String(inv.status || '').toLowerCase())
  )
  .reduce((sum, inv) => sum + Number(inv.totalAmount || 0), 0);

// Successful payment percentage
const successRate = payments.length
  ? ((completedPayments.length / payments.length) * 100).toFixed(1)
  : '0.0';

// Average revenue per paying member
const payingMemberIds = new Set(
  completedPayments
    .map((p) =>
      typeof p.memberId === 'object' ? p.memberId?._id : p.memberId
    )
    .filter(Boolean)
);

const totalRevenue = completedPayments.reduce(
  (sum, p) => sum + Number(p.amount || 0),
  0
);

const avgRevenuePerMember = payingMemberIds.size
  ? totalRevenue / payingMemberIds.size
  : 0;

  const filteredInvoices = invoices.filter((inv) => {
  const searchText = search.toLowerCase();

  const matchesSearch =
    String(inv.invoiceNumber || '').toLowerCase().includes(searchText) ||
    String(inv.memberId?.userId?.name || '').toLowerCase().includes(searchText) ||
    String(inv.memberId?.userId?.email || '').toLowerCase().includes(searchText);

  const matchesStatus =
    statusFilter === 'All' || inv.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  const handleCreateInvoice = async (e) => {
  e.preventDefault();

  if (!form.memberId) {
    toast.error('Please select a member');
    return;
  }

  try {
    await apiClient.post('/invoices', {
      memberId: form.memberId,
      items: [
        {
          description: form.plan,
          quantity: 1,
          unitPrice: Number(form.amount)
        }
      ],
      taxPercentage: 18,
      discountAmount: 0
    });

    const response = await apiClient.get('/invoices');

    setInvoices(response?.invoices || []);
    setIsCreateModalOpen(false);

    toast.success('Invoice created successfully!');

    setForm({
      memberId: '',
      plan: 'Monthly Gym Membership',
      amount: 1000
    });

  } catch (error) {
    console.error('Invoice creation failed:', error);
    toast.error(
      error.response?.data?.message || 'Failed to create invoice'
    );
  }
};

  const getStatusBadge = (status) => {
  switch (status?.toLowerCase()) {
    case 'paid':
      return <Badge variant="success" size="sm">Paid</Badge>;

    case 'issued':
      return <Badge variant="warning" size="sm">Issued</Badge>;

    case 'overdue':
      return <Badge variant="danger" size="sm">Overdue</Badge>;

    case 'cancelled':
      return <Badge variant="neutral" size="sm">Cancelled</Badge>;

    default:
      return <Badge variant="neutral" size="sm">{status || 'Unknown'}</Badge>;
  }
};

  return (
    <div className="payment-overview-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Billing & Invoice Overview</h1>
          <p className="admin-page-subtitle">
            Automated recurring dues, point-of-sale shake bar receipts, and member transaction records.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={() => setIsCreateModalOpen(true)}>
          Generate Invoice
        </Button>
      </div>

      {/* KPI Financial Cards */}
      <div className="admin-stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div>
            <span className="stat-info-title">Monthly Collections </span>
            <h3 className="stat-info-val">{formatCurrency(monthlyCollections)}</h3>
            <p className="stat-info-delta positive">Based on completed payments this month </p>
          </div>
          <div className="stat-icon-container green"><DollarSign size={22} /></div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">Successful Payments</span>
            <h3 className="stat-info-val">{successRate}%</h3>
            <p className="stat-info-delta" style={{ color: 'var(--color-primary)' }}>{completedPayments.length} completed transactions</p>
          </div>
          <div className="stat-icon-container blue"><CheckCircle size={22} /></div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">Pending & Overdue Dues</span>
            <h3 className="stat-info-val">{formatCurrency(pendingDues)}</h3>
            <p className="stat-info-delta" style={{ color: 'var(--status-warning)' }}>{invoices.filter(inv =>['issued','overdue'].includes(String(inv.status || '').toLowerCase())).length}pending invoices</p>
          </div>
          <div className="stat-icon-container amber"><AlertCircle size={22} /></div>
        </div>

        <div className="stat-card">
          <div>
            <span className="stat-info-title">Avg Revenue Per Paying Member</span>
            <h3 className="stat-info-val">{formatCurrency(avgRevenuePerMember)}</h3>
            <p className="stat-info-delta" style={{ color: 'var(--color-secondary)' }}>Based on completed payments</p>
          </div>
          <div className="stat-icon-container purple"><CreditCard size={22} /></div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg)' }}>
        <div className="admin-toolbar-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search invoice number, member name or email..."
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
  <option value="All">All Invoices</option>
  <option value="issued">Issued</option>
  <option value="paid">Paid</option>
  <option value="overdue">Overdue</option>
  <option value="cancelled">Cancelled</option>
</select>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Member Name & Email</th>
              <th>Membership Tier</th>
              <th>Amount (INR)</th>
              <th>Billing Date</th>
              <th>Payment Instrument</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.map((inv) => (
  <tr key={inv._id}>
    <td>
      <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>
        {inv.invoiceNumber}
      </span>
    </td>

    <td>
      <span style={{ fontWeight: 700, display: 'block' }}>
        {inv.memberId?.userId?.name || 'Unknown Member'}
      </span>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
        {inv.memberId?.userId?.email || 'No Email'}
      </span>
    </td>

    <td>
      {inv.items?.map((item, index) => (
        <div key={index}>{item.description}</div>
      ))}
    </td>

    <td style={{ fontWeight: 800 }}>
      {formatCurrency(inv.totalAmount)}
    </td>

    <td>
      {inv.dueDate
        ? new Date(inv.dueDate).toLocaleDateString('en-IN')
        : 'N/A'}
    </td>

    <td>Invoice</td>

    <td>{getStatusBadge(inv.status)}</td>

    <td>
      <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="table-action-btn"
          onClick={() => setViewingInvoice(inv)}
          title="View Invoice"
        >
          <Eye size={14} />
        </button>
      </div>
    </td>
  </tr>
))}
         
          </tbody>
        </table>
      </div>

      {/* View Invoice Modal */}
<Modal
  isOpen={!!viewingInvoice}
  onClose={() => setViewingInvoice(null)}
  title="Invoice Details"
  subtitle={`Invoice ${viewingInvoice?.invoiceNumber || ''}`}
  size="md"
>
  {viewingInvoice && (
    <div style={{ backgroundColor: '#FFFFFF', padding: '1rem' }}>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '1rem',
        marginBottom: '1.25rem'
      }}>
        <div>
          <h4>FlexiFit Gym</h4>
          <p>India</p>
        </div>

        {getStatusBadge(viewingInvoice.status)}
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <strong>BILLED TO:</strong>
        <p>{viewingInvoice.memberId?.userId?.name || 'Unknown Member'}</p>
        <p>{viewingInvoice.memberId?.userId?.email || 'No Email'}</p>
      </div>

      <p>
        <strong>Invoice Number:</strong> {viewingInvoice.invoiceNumber}
      </p>

      <p>
        <strong>Invoice Date:</strong>{' '}
        {new Date(viewingInvoice.createdAt).toLocaleDateString('en-IN')}
      </p>

      <p>
        <strong>Due Date:</strong>{' '}
        {new Date(viewingInvoice.dueDate).toLocaleDateString('en-IN')}
      </p>

      <table style={{ width: '100%', marginTop: '1rem', marginBottom: '1rem' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left' }}>Description</th>
            <th style={{ textAlign: 'right' }}>Amount</th>
          </tr>
        </thead>

        <tbody>
          {viewingInvoice.items?.map((item, index) => (
            <tr key={index}>
              <td>
                {item.description} × {item.quantity}
              </td>
              <td style={{ textAlign: 'right' }}>
                {formatCurrency(item.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ textAlign: 'right' }}>
        <p>Subtotal: {formatCurrency(viewingInvoice.subtotal)}</p>
        <p>Tax: {formatCurrency(viewingInvoice.taxAmount)}</p>
        <p>Discount: {formatCurrency(viewingInvoice.discountAmount)}</p>
        <h3>Total: {formatCurrency(viewingInvoice.totalAmount)}</h3>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        <Button
          variant="outline"
          size="md"
          icon={Printer}
          onClick={() => window.print()}
        >
          Print
        </Button>

        <Button
          variant="primary"
          size="md"
          onClick={() => setViewingInvoice(null)}
        >
          Close
        </Button>
      </div>
    </div>
  )}
</Modal>

      {/* Generate Invoice Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Generate Direct Member Invoice"
        subtitle="Create an ad-hoc billing invoice for memberships, PT packages, or retail."
      >
        <form onSubmit={handleCreateInvoice}>
          

          <div className="input-group">
  <label className="input-label">Select Member</label>

  <select
    className="select-field"
    value={form.memberId}
    required
    onChange={(e) =>
      setForm({ ...form, memberId: e.target.value })
    }
  >
    <option value="">Choose a Member</option>

    {members.map((member) => (
      <option key={member._id} value={member._id}>
        {member.userId?.name || 'Unknown Member'} - {member.userId?.email || 'No Email'}
      </option>
    ))}
  </select>
</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Item / Package</label>
              <select
                className="select-field"
                value={form.plan}
                onChange={(e) => {
  const selectedPlan = e.target.value;

  const planPrices = {
    'Starter Fitness': 499,
    'Core Athlete': 999,
    'Elite Performance': 1499,
    'VIP Black Card': 2499,
    '5x Private PT Pack': 2500,
  };

  setForm({
    ...form,
    plan: selectedPlan,
    amount: planPrices[selectedPlan] || 0,
  });
}}
              >
                <option value="Starter Fitness">Starter Fitness (₹499)</option>
<option value="Core Athlete">Core Athlete (₹999)</option>
<option value="Elite Performance">Elite Performance (₹1,499)</option>
<option value="VIP Black Card">VIP Black Card (₹2,499)</option>
<option value="5x Private PT Pack">5x Private PT Pack (₹2,500)</option>
              </select>
            </div>

            <Input
              label="Amount (INR)"
              name="amount"
              type="number"
              required
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" size="md" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Process & Record Payment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PaymentOverview;

