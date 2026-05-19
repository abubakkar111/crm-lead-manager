import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Plus, 
  Trash2, 
  Edit3, 
  ChevronLeft, 
  ChevronRight,
  X,
  Check,
  User,
  Phone,
  Mail,
  Tag,
  AlertCircle,
  Loader2,
  Download,
  Eye,
  History
} from 'lucide-react';
import axios from 'axios';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = [
  { value: 'new', label: 'New', color: 'emerald' },
  { value: 'contacted', label: 'Contacted', color: 'amber' },
  { value: 'converted', label: 'Converted', color: 'blue' },
  { value: 'lost', label: 'Lost', color: 'red' }
];

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
];

const SOURCE_OPTIONS = [
  { value: 'website', label: 'Website' },
  { value: 'referral', label: 'Referral' },
  { value: 'social_media', label: 'Social Media' },
  { value: 'email_campaign', label: 'Email Campaign' },
  { value: 'other', label: 'Other' }
];

// Lead Detail Modal with Activity History
const LeadDetailModal = ({ isOpen, onClose, leadId }) => {
  const [lead, setLead] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen && leadId) {
      const fetchLeadDetails = async () => {
        setLoading(true);
        try {
          const res = await axios.get(`/leads/${leadId}`);
          setLead(res.data.lead);
          setHistory(res.data.activityHistory || []);
        } catch (error) {
          toast.error('Failed to load lead details');
        } finally {
          setLoading(false);
        }
      };
      fetchLeadDetails();
    }
  }, [isOpen, leadId]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-dark-900 border border-dark-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          ) : lead ? (
            <>
              <div className="p-6 border-b border-dark-800 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                    {lead.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">{lead.name}</h2>
                    <p className="text-sm text-dark-400">{lead.email}</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-lg hover:bg-dark-800 text-dark-400 hover:text-dark-200">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-800/50 rounded-lg p-4">
                    <p className="text-xs text-dark-500 uppercase tracking-wider mb-1">Phone</p>
                    <div className="flex items-center gap-2 text-dark-200">
                      <Phone className="w-4 h-4 text-primary-400" />
                      {lead.phone}
                    </div>
                  </div>
                  <div className="bg-dark-800/50 rounded-lg p-4">
                    <p className="text-xs text-dark-500 uppercase tracking-wider mb-1">Status</p>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      lead.status === 'new' ? 'status-badge-new' :
                      lead.status === 'contacted' ? 'status-badge-contacted' :
                      lead.status === 'converted' ? 'status-badge-converted' :
                      'status-badge-lost'
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                  <div className="bg-dark-800/50 rounded-lg p-4">
                    <p className="text-xs text-dark-500 uppercase tracking-wider mb-1">Priority</p>
                    <span className={`text-sm font-medium ${
                      lead.priority === 'high' ? 'text-red-400' :
                      lead.priority === 'medium' ? 'text-amber-400' :
                      'text-dark-400'
                    }`}>
                      {lead.priority}
                    </span>
                  </div>
                  <div className="bg-dark-800/50 rounded-lg p-4">
                    <p className="text-xs text-dark-500 uppercase tracking-wider mb-1">Source</p>
                    <span className="text-sm text-dark-200">{lead.source.replace('_', ' ')}</span>
                  </div>
                </div>

                <div className="bg-dark-800/50 rounded-lg p-4">
                  <p className="text-xs text-dark-500 uppercase tracking-wider mb-2">Assigned To</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                      {lead.assignedTo?.name?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-dark-200">{lead.assignedTo?.name || 'Unassigned'}</p>
                      <p className="text-xs text-dark-500">{lead.assignedTo?.email}</p>
                    </div>
                  </div>
                </div>

                {lead.notes && (
                  <div className="bg-dark-800/50 rounded-lg p-4">
                    <p className="text-xs text-dark-500 uppercase tracking-wider mb-2">Notes</p>
                    <p className="text-sm text-dark-300">{lead.notes}</p>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <History className="w-5 h-5 text-primary-400" />
                    <h3 className="text-lg font-semibold text-white">Activity History</h3>
                  </div>
                  <div className="space-y-3">
                    {history.length === 0 ? (
                      <p className="text-sm text-dark-500 text-center py-4">No activity history</p>
                    ) : (
                      history.map((log, index) => (
                        <motion.div
                          key={log._id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-dark-800/30"
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            log.action === 'created' ? 'bg-emerald-500/20 text-emerald-400' :
                            log.action === 'updated' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-amber-500/20 text-amber-400'
                          }`}>
                            {log.action === 'created' ? '+' :
                             log.action === 'updated' ? '↻' : '→'}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-dark-200">
                              {log.performedByName} {log.action.replace('_', ' ')}
                            </p>
                            {log.details?.oldStatus && (
                              <p className="text-xs text-dark-500">
                                {log.details.oldStatus} → {log.details.newStatus}
                              </p>
                            )}
                          </div>
                          <span className="text-xs text-dark-500">
                            {format(new Date(log.timestamp), 'MMM d, h:mm a')}
                          </span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Add/Edit Lead Modal
const LeadModal = ({ isOpen, onClose, onSave, lead, users }) => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', status: 'new',
    assignedTo: '', source: 'other', priority: 'medium', notes: ''
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (lead) {
      setFormData({
        name: lead.name || '', email: lead.email || '', phone: lead.phone || '',
        status: lead.status || 'new', assignedTo: lead.assignedTo?._id || lead.assignedTo || '',
        source: lead.source || 'other', priority: lead.priority || 'medium', notes: lead.notes || ''
      });
    } else {
      setFormData({
        name: '', email: '', phone: '', status: 'new',
        assignedTo: users[0]?._id || '', source: 'other', priority: 'medium', notes: ''
      });
    }
  }, [lead, users, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(formData, lead?._id);
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save lead');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-dark-900 border border-dark-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          <div className="p-6 border-b border-dark-800 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">{lead ? 'Edit Lead' : 'Add New Lead'}</h2>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-dark-800 text-dark-400 hover:text-dark-200 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Full Name *</label>
                <div className="relative">
                  <input type="text" value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required className="input-field pl-10" placeholder="John Doe" />
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Email *</label>
                <div className="relative">
                  <input type="email" value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required className="input-field pl-10" placeholder="john@example.com" />
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Phone *</label>
                <div className="relative">
                  <input type="tel" value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required className="input-field pl-10" placeholder="+1234567890" />
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Status</label>
                <select value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="input-field">
                  {STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Priority</label>
                <select value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="input-field">
                  {PRIORITY_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Assigned To *</label>
                <select value={formData.assignedTo}
                  onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                  required className="input-field">
                  {users.map(user => <option key={user._id} value={user._id}>{user.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Source</label>
                <select value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  className="input-field">
                  {SOURCE_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-dark-300 mb-1.5">Notes</label>
                <textarea value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3} className="input-field resize-none" placeholder="Add any notes..." />
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
              <button type="submit" disabled={saving} className="btn-primary flex-1">
                {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Check className="w-5 h-5" />{lead ? 'Update' : 'Create'}</>}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const DeleteModal = ({ isOpen, onClose, onConfirm, leadName }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-dark-900 border border-dark-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-red-400" />
          </div>
          <h3 className="text-xl font-bold text-white text-center mb-2">Delete Lead</h3>
          <p className="text-dark-400 text-center mb-6">
            Delete <span className="text-dark-200 font-medium">{leadName}</span>? This cannot be undone.
          </p>
          <div className="flex gap-3">
            <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button onClick={onConfirm} className="btn-danger flex-1"><Trash2 className="w-4 h-4" />Delete</button>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLeads, setTotalLeads] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [viewingLeadId, setViewingLeadId] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingLead, setDeletingLead] = useState(null);
  const [analytics, setAnalytics] = useState({});

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('page', currentPage);
      params.append('limit', 10);
      if (searchQuery) params.append('search', searchQuery);
      if (statusFilter) params.append('status', statusFilter);
      if (priorityFilter) params.append('priority', priorityFilter);

      const res = await axios.get(`/leads?${params.toString()}`);
      setLeads(res.data.leads);
      setTotalPages(res.data.pagination.pages);
      setTotalLeads(res.data.pagination.total);
      setAnalytics(res.data.analytics);
    } catch (error) {
      toast.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchQuery, statusFilter, priorityFilter]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/auth/users');
      setUsers(res.data.users);
    } catch (error) {
      console.error('Failed to fetch users');
    }
  };

  useEffect(() => { fetchLeads(); fetchUsers(); }, [fetchLeads]);
  useEffect(() => { setCurrentPage(1); }, [searchQuery, statusFilter, priorityFilter]);

  const handleSaveLead = async (formData, leadId) => {
    if (leadId) {
      const res = await axios.put(`/leads/${leadId}`, formData);
      setLeads(leads.map(l => l._id === leadId ? res.data.lead : l));
      toast.success('Lead updated');
    } else {
      const res = await axios.post('/leads', formData);
      setLeads([res.data.lead, ...leads]);
      setTotalLeads(prev => prev + 1);
      toast.success('Lead created');
    }
  };

  const handleDeleteLead = async () => {
    try {
      await axios.delete(`/leads/${deletingLead._id}`);
      setLeads(leads.filter(l => l._id !== deletingLead._id));
      setTotalLeads(prev => prev - 1);
      toast.success('Lead deleted');
      setDeleteModalOpen(false);
      setDeletingLead(null);
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const handleStatusChange = async (leadId, newStatus) => {
    try {
      const res = await axios.put(`/leads/${leadId}`, { status: newStatus });
      setLeads(leads.map(l => l._id === leadId ? res.data.lead : l));
      toast.success(`Status: ${newStatus}`);
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  const handleExport = async () => {
    try {
      const res = await axios.get('/export/leads?format=csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'leads-export.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('CSV exported');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  const openEditModal = (lead) => { setEditingLead(lead); setModalOpen(true); };
  const openDeleteModal = (lead) => { setDeletingLead(lead); setDeleteModalOpen(true); };
  const openDetailModal = (leadId) => { setViewingLeadId(leadId); setDetailModalOpen(true); };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Leads</h1>
          <p className="text-dark-400 mt-1">Manage and track your leads</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className="btn-secondary">
            <Download className="w-5 h-5" />Export CSV
          </button>
          <button onClick={() => { setEditingLead(null); setModalOpen(true); }} className="btn-primary">
            <Plus className="w-5 h-5" />Add Lead
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {STATUS_OPTIONS.map((status, index) => (
          <motion.div key={status.value} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setStatusFilter(statusFilter === status.value ? '' : status.value)}
            className={`glass-card p-4 cursor-pointer transition-all duration-200 ${
              statusFilter === status.value ? 'ring-2 ring-primary-500/50 border-primary-500/30' : 'hover:border-dark-600'
            }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-2 h-2 rounded-full bg-${status.color}-500`} />
              <span className="text-xs font-medium text-dark-400 uppercase tracking-wider">{status.label}</span>
            </div>
            <p className="text-2xl font-bold text-white">{analytics[status.value] || 0}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, or phone..." className="input-field pl-11" />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="flex gap-3">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field min-w-[140px]">
            <option value="">All Status</option>
            {STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="input-field min-w-[140px]">
            <option value="">All Priority</option>
            {PRIORITY_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-800">
                <th className="text-left text-xs font-semibold text-dark-400 uppercase tracking-wider px-6 py-4">Lead</th>
                <th className="text-left text-xs font-semibold text-dark-400 uppercase tracking-wider px-6 py-4">Contact</th>
                <th className="text-left text-xs font-semibold text-dark-400 uppercase tracking-wider px-6 py-4">Status</th>
                <th className="text-left text-xs font-semibold text-dark-400 uppercase tracking-wider px-6 py-4">Priority</th>
                <th className="text-left text-xs font-semibold text-dark-400 uppercase tracking-wider px-6 py-4">Assigned</th>
                <th className="text-left text-xs font-semibold text-dark-400 uppercase tracking-wider px-6 py-4">Date</th>
                <th className="text-right text-xs font-semibold text-dark-400 uppercase tracking-wider px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center"><Loader2 className="w-8 h-8 text-primary-500 animate-spin mx-auto" /></td></tr>
              ) : leads.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-dark-500">
                  <div className="flex flex-col items-center gap-3">
                    <Search className="w-12 h-12 text-dark-700" />
                    <p>No leads found</p>
                    <button onClick={() => { setSearchQuery(''); setStatusFilter(''); setPriorityFilter(''); }}
                      className="text-primary-400 hover:text-primary-300 text-sm">Clear filters</button>
                  </div>
                </td></tr>
              ) : (
                leads.map((lead, index) => (
                  <motion.tr key={lead._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-dark-800/50 hover:bg-dark-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                          {lead.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-dark-100">{lead.name}</p>
                          <p className="text-xs text-dark-500">{lead.source}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-dark-300"><Mail className="w-3.5 h-3.5 text-dark-500" />{lead.email}</div>
                        <div className="flex items-center gap-2 text-sm text-dark-300"><Phone className="w-3.5 h-3.5 text-dark-500" />{lead.phone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select value={lead.status}
                        onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                        className={`text-xs font-medium px-3 py-1.5 rounded-full border cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/50 ${
                          lead.status === 'new' ? 'status-badge-new' :
                          lead.status === 'contacted' ? 'status-badge-contacted' :
                          lead.status === 'converted' ? 'status-badge-converted' :
                          'status-badge-lost'
                        }`}>
                        {STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                        lead.priority === 'high' ? 'text-red-400' :
                        lead.priority === 'medium' ? 'text-amber-400' : 'text-dark-400'
                      }`}><Tag className="w-3 h-3" />{lead.priority}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-dark-700 flex items-center justify-center text-xs text-dark-300">
                          {lead.assignedTo?.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <span className="text-sm text-dark-300">{lead.assignedTo?.name || 'Unassigned'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-dark-400">{format(new Date(lead.createdAt), 'MMM d, yyyy')}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openDetailModal(lead._id)}
                          className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-primary-400 transition-colors" title="View Details">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => openEditModal(lead)}
                          className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-primary-400 transition-colors" title="Edit">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => openDeleteModal(lead)}
                          className="p-2 rounded-lg hover:bg-red-500/10 text-dark-400 hover:text-red-400 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-dark-800">
            <p className="text-sm text-dark-400">
              Showing <span className="text-dark-200">{leads.length}</span> of <span className="text-dark-200">{totalLeads}</span> leads
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-dark-800 text-dark-400 hover:text-dark-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm text-dark-300 px-3 py-1 rounded-lg bg-dark-800">{currentPage} / {totalPages}</span>
              <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-dark-800 text-dark-400 hover:text-dark-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      <LeadModal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingLead(null); }}
        onSave={handleSaveLead} lead={editingLead} users={users} />
      <LeadDetailModal isOpen={detailModalOpen} onClose={() => { setDetailModalOpen(false); setViewingLeadId(null); }}
        leadId={viewingLeadId} />
      <DeleteModal isOpen={deleteModalOpen} onClose={() => { setDeleteModalOpen(false); setDeletingLead(null); }}
        onConfirm={handleDeleteLead} leadName={deletingLead?.name} />
    </div>
  );
};

export default Leads;