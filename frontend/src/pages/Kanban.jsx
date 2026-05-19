import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  GripVertical, 
  Trash2, 
  Edit3,
  AlertCircle,
  Loader2
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const COLUMNS = [
  { id: 'new', title: 'New Leads', color: 'border-emerald-500/50 bg-emerald-500/5' },
  { id: 'contacted', title: 'Contacted', color: 'border-amber-500/50 bg-amber-500/5' },
  { id: 'converted', title: 'Converted', color: 'border-blue-500/50 bg-blue-500/5' },
  { id: 'lost', title: 'Lost', color: 'border-red-500/50 bg-red-500/5' }
];

const KanbanBoard = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draggedLead, setDraggedLead] = useState(null);

  const fetchLeads = useCallback(async () => {
    try {
      const res = await axios.get('/leads?limit=100');
      setLeads(res.data.leads);
    } catch (error) {
      toast.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleDragStart = (lead) => {
    setDraggedLead(lead);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, status) => {
    e.preventDefault();
    if (!draggedLead || draggedLead.status === status) return;

    try {
      await axios.put(`/leads/${draggedLead._id}`, { status });
      setLeads(leads.map(l => 
        l._id === draggedLead._id ? { ...l, status } : l
      ));
      toast.success(`Moved to ${status}`);
    } catch (error) {
      toast.error('Failed to move lead');
    }
    setDraggedLead(null);
  };

  const handleDelete = async (leadId) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await axios.delete(`/leads/${leadId}`);
      setLeads(leads.filter(l => l._id !== leadId));
      toast.success('Lead deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Kanban Board</h1>
          <p className="text-dark-400 mt-1">Drag and drop leads between stages</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map(column => {
          const columnLeads = leads.filter(l => l.status === column.id);

          return (
            <div
              key={column.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
              className={`glass-card border-t-4 ${column.color} min-h-[500px]`}
            >
              <div className="p-4 border-b border-dark-800/50">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-dark-200">{column.title}</h3>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-dark-800 text-dark-400">
                    {columnLeads.length}
                  </span>
                </div>
              </div>

              <div className="p-3 space-y-3">
                {columnLeads.map((lead, index) => (
                  <motion.div
                    key={lead._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    draggable
                    onDragStart={() => handleDragStart(lead)}
                    className="bg-dark-800/50 border border-dark-700/50 rounded-lg p-4 cursor-move hover:border-primary-500/30 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-4 h-4 text-dark-600" />
                        <span className="font-medium text-sm text-dark-100">{lead.name}</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                        <button className="p-1 rounded hover:bg-dark-700 text-dark-500 hover:text-primary-400">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(lead._id)}
                          className="p-1 rounded hover:bg-red-500/10 text-dark-500 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-dark-500 mb-2">{lead.email}</p>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        lead.priority === 'high' ? 'bg-red-500/10 text-red-400' :
                        lead.priority === 'medium' ? 'bg-amber-500/10 text-amber-400' :
                        'bg-dark-700 text-dark-400'
                      }`}>
                        {lead.priority}
                      </span>
                      <div className="flex items-center gap-1">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-[10px] text-white font-semibold">
                          {lead.assignedTo?.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {columnLeads.length === 0 && (
                  <div className="text-center py-8 text-dark-600 text-sm">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    Drop leads here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;