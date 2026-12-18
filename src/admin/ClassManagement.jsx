import React, { useState, useEffect } from 'react';
import {
  CalendarDays,
  Search,
  Plus,
  Edit2,
  Trash2,
  Clock,
  Flame,
  Users,
} from 'lucide-react';
import classService from '../services/classService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import { useToast } from '../hooks/useToast';
import apiClient from '../services/api';
import timetableService from '../services/timetableService';

export const ClassManagement = () => {
  const [classes, setClasses] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [branches, setBranches] = useState([]);
  const [search, setSearch] = useState('');
  const [dayFilter, setDayFilter] = useState('All');
  const [branchFilter, setBranchFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [form, setForm] = useState({
    title: '',
    category: 'High Intensity',
    trainer: '',
    branch: '',
    date: '',
    startTime: '07:00',
    endTime: '07:45',
    duration: '45 mins',
    room: 'Studio A (Main Turf)',
    capacity: 25,
    calories: '650 kcal',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const loadTrainers = async () => {
  try {
    const response = await apiClient.get('/trainers', {
      params: { limit: 100 }
    });

    const data = response?.trainers || response?.data?.trainers || response;

    setTrainers(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error('Failed to load trainers:', error);
    setTrainers([]);
  }
};

const loadBranches = async () => {
  try {
    const response = await apiClient.get('/branches', {
      params: { limit: 100 }
    });

    const data = response?.branches || response?.data?.branches || response;

    setBranches(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error('Failed to load branches:', error);
    setBranches([]);
  }
};

  useEffect(() => {
    loadClasses();
  }, [search, dayFilter, branchFilter]);

  useEffect(() => {
    loadTrainers();
  }, []);

  useEffect(() => {
    loadBranches();
  }, []);

  const loadClasses = async () => {
  try {
    const [data, slots] = await Promise.all([
      classService.getAllClasses({
        search,
        branch: branchFilter,
      }),
      timetableService.getAllSlots(),
    ]);

    const updatedClasses = data.map((cls) => {
      const slot = slots.find(
        (s) =>
          String(s.classId?._id || s.classId) === String(cls.id)
      );

      return {
        ...cls,
        day: slot?.day || cls.day || '',
        time: slot?.time || cls.time || '',
        date: slot?.date || '',
      };
    });

    const filteredClasses =
      dayFilter === 'All'
        ? updatedClasses
        : updatedClasses.filter((cls) => cls.day === dayFilter);

    setClasses(filteredClasses);
  } catch (error) {
    console.error('Failed to load classes:', error);
    toast.error('Failed to load classes.');
  }
};

  const handleOpenAdd = () => {
    setEditingClass(null);
    setForm({
      title: '',
      category: 'High Intensity',
      trainer: '',
      branch: '',
      day: 'Monday',
      time: '07:00 AM - 07:45 AM',
      duration: '45 mins',
      room: 'Studio A (Main Turf)',
      capacity: 25,
      calories: '650 kcal',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cls) => {
  setEditingClass(cls);

  setForm({
    title: cls.title || '',
    category: cls.category || 'High Intensity',
    trainer: cls.trainerId || '',
    branch: cls.branchId || '',
    date: cls.date || '',
    startTime: cls.startTime || '07:00',
    endTime: cls.endTime || '07:45',
    duration: cls.duration || '45 mins',
    room: cls.room || '',
    capacity: cls.capacity || 25,
    calories: cls.calories || '',
  });

  setErrors({});
  setIsModalOpen(true);
};
  const handleSave = async (e) => {
  e.preventDefault();

  const errs = {};

  if (!form.title.trim()) errs.title = 'Class title is required';
  if (!form.date) errs.date = 'Date is required';
  if (!form.startTime) errs.startTime = 'Start time is required';
  if (!form.endTime) errs.endTime = 'End time is required';
  if (form.startTime >= form.endTime) {
    errs.endTime = 'End time must be after start time';
  }
  if (!form.trainer) errs.trainer = 'Please select a trainer';

  const selectedBranch = branches.find(
    (b) => b._id === form.branch || b.name === form.branch
  );

  if (!selectedBranch) errs.branch = 'Please select a valid branch';

  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }

  setSaving(true);

  try {
    const classData = {
      ...form,
      branchId: selectedBranch._id,
    };

    let savedClass;

    if (editingClass) {
      savedClass = await classService.updateClass(
        editingClass.id,
        classData
      );
    } else {
      savedClass = await classService.createClass(classData);
    }

    const classId = savedClass.id || savedClass._id;

    if (!classId) {
      throw new Error('Class ID not found');
    }

    const slotData = {
      classId,
      trainerId: form.trainer,
      branchId: selectedBranch._id,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      room: form.room,
      capacity: Number(form.capacity) || 20,
    };

    const slots = await timetableService.getAllSlots();

    const existingSlot = editingClass
      ? slots.find(
          (slot) =>
            String(slot.classId?._id || slot.classId) === String(classId)
        )
      : null;

    if (existingSlot) {
      await timetableService.updateSlot(existingSlot.id, slotData);
    } else {
      await timetableService.createSlot(slotData);
    }

    toast.success(
      editingClass
        ? `Class ${form.title} updated.`
        : `New class ${form.title} added successfully!`
    );

    setIsModalOpen(false);
    await loadClasses();

  } catch (error) {
    console.error('Class save error:', error);
    toast.error(error.message || 'Failed to save class.');
  } finally {
    setSaving(false);
  }
};
  const handleDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await classService.deleteClass(deleteConfirm.id);
      toast.success(`Class ${deleteConfirm.title} removed from schedule.`);
      setDeleteConfirm(null);
      loadClasses();
    } catch {
      toast.error('Failed to delete class.');
    }
  };

  return (
    <div className="class-management-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Studio Class Timetable</h1>
          <p className="admin-page-subtitle">
            Schedule boutique workout sessions, assign accredited coaches, and manage attendance capacities.
          </p>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={handleOpenAdd}>
          Schedule Class
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="admin-toolbar" style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-lg)' }}>
        <div className="admin-toolbar-search">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            placeholder="Search classes, instructors, rooms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search-input"
          />
        </div>

        <div className="admin-toolbar-filters">
          <select
            className="select-field"
            style={{ width: 'auto' }}
            value={dayFilter}
            onChange={(e) => setDayFilter(e.target.value)}
          >
            <option value="All">All Days of Week</option>
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
            <option value="Sunday">Sunday</option>
          </select>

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

      {classes.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No Classes Scheduled"
          description="No sessions match the selected filters."
          actionLabel="Schedule First Class"
          onAction={handleOpenAdd}
        />
      ) : (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Class Title & Format</th>
                <th>Instructor</th>
                <th>Day & Time</th>
                <th>Duration & Burn</th>
                <th>Branch / Studio Room</th>
                <th>Occupancy</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((cls) => {
                const bookedPct = Math.round((cls.booked / cls.capacity) * 100);
                return (
                  <tr key={cls.id}>
                    <td>
                      <div>
                        <span style={{ fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>{cls.title}</span>
                        <Badge variant="primary" size="sm">{cls.category}</Badge>
                      </div>
                    </td>
                    <td style={{ fontWeight: 600 }}>Coach {cls.trainer}</td>
                    <td>
                      <span style={{ fontWeight: 700, display: 'block' }}>{cls.day}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{cls.time}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.8125rem', display: 'block' }}>{cls.duration}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--status-warning)', fontWeight: 600 }}>{cls.calories}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.8125rem', display: 'block' }}>{cls.branch}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cls.room}</span>
                    </td>
                    <td>
                      <div style={{ minWidth: '120px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '2px' }}>
                          <span style={{ fontWeight: 600 }}>{cls.booked}/{cls.capacity}</span>
                          <span style={{ fontWeight: 700 }}>{bookedPct}%</span>
                        </div>
                        <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--border-color)', borderRadius: 'var(--radius-full)' }}>
                          <div
                            style={{
                              width: `${bookedPct}%`,
                              height: '100%',
                              backgroundColor: bookedPct >= 90 ? 'var(--status-danger)' : 'var(--color-primary)',
                              borderRadius: 'var(--radius-full)',
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="table-action-btn"
                          onClick={() => handleOpenEdit(cls)}
                          title="Edit Session"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          type="button"
                          className="table-action-btn delete"
                          onClick={() => setDeleteConfirm(cls)}
                          title="Delete Session"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingClass ? `Edit Class: ${editingClass.title}` : 'Schedule New Studio Class'}
        subtitle="Configure time slot, instructor assignment, and capacity limits."
      >
        <form onSubmit={handleSave}>
          <Input
            label="Class Title"
            name="title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            error={errors.title}
            placeholder="e.g. Core Sculpt & Mobility"
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Format Category</label>
              <select
                className="select-field"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="High Intensity">High Intensity (HIIT)</option>
                <option value="Strength">Barbell & Strength</option>
                <option value="Pilates">Pilates Reformer</option>
                <option value="Mind & Body">Mind & Body Yoga</option>
                <option value="Combat & Cardio">Combat & Boxing</option>
                <option value="Cycling">Spin Cycling</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Assigned Coach</label>
              <select
                className="select-field"
                value={form.trainer}
                onChange={(e) => setForm({ ...form, trainer: e.target.value })}
              >
                <option value="">Select Trainer</option>

{trainers.map((trainer) => (
  <option key={trainer._id} value={trainer._id}>
    {trainer.name || trainer.userId?.name || 'Unnamed Trainer'}
  </option>
))}
              </select>
            </div>
          </div>

          <div className="input-group">
  <label className="input-label">Select Branch</label>
  <select
    className="select-field"
    value={form.branch}
    onChange={(e) => setForm({ ...form, branch: e.target.value })}
  >
    <option value="">Select Branch</option>
    {branches.map((branch) => (
      <option key={branch._id} value={branch.name}>
        {branch.name}
      </option>
    ))}
  </select>
</div>

         <div className="input-group">
  <label className="input-label">Select Date</label>
  <input
    type="date"
    className="input-field"
    value={form.date}
    onChange={(e) => setForm({ ...form, date: e.target.value })}
  />
</div>

<div className="input-group">
  <label className="input-label">Start Time</label>
  <input
    type="time"
    className="input-field"
    value={form.startTime}
    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
  />
</div>

<div className="input-group">
  <label className="input-label">End Time</label>
  <input
    type="time"
    className="input-field"
    value={form.endTime}
    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
  />
</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input
              label="Studio Room"
              name="room"
              value={form.room}
              onChange={(e) => setForm({ ...form, room: e.target.value })}
              placeholder="e.g. Zen Studio B"
            />
            <Input
              label="Class Max Capacity"
              name="capacity"
              type="number"
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="outline" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={saving}>
              {editingClass ? 'Update Class' : 'Schedule Class'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Class Cancellation"
        subtitle={`Cancel ${deleteConfirm?.title} (${deleteConfirm?.day})?`}
        size="sm"
      >
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Registered attendees will be automatically notified via push notification and credit refunds will be issued.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <Button variant="outline" size="md" onClick={() => setDeleteConfirm(null)}>
            Back
          </Button>
          <Button variant="danger" size="md" onClick={handleDelete}>
            Cancel Class
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ClassManagement;

