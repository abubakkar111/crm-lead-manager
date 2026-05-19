import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Plus, 
  Edit3, 
  Trash2, 
  RefreshCw, 
  UserCheck
} from 'lucide-react';
import axios from 'axios';
import { formatDistanceToNow } from 'date-fns';
import { io } from 'socket.io-client';

const ACTIVITY_ICONS = {
  created: Plus,
  updated: Edit3,
  deleted: Trash2,
  status_changed: RefreshCw,
  assigned: UserCheck
};

const ACTIVITY_COLORS = {
  created: 'text-emerald-400 bg-emerald-500/10',
  updated: 'text-blue-400 bg-blue-500/10',
  deleted: 'text-red-400 bg-red-500/10',
  status_changed: 'text-amber-400 bg-amber-500/10',
  assigned: 'text-purple-400 bg-purple-500/10'
};

const ActivityPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchLogs();

    const socket = io('http://localhost:5000');
    socket.on('activity-update', (data) => {
      setLogs(prev => [data.log, ...prev]);
    });

    return () => socket.disconnect();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get('/activity');
      setLogs(res.data.logs);
    } catch (error) {
      console.error('Failed to fetch activity logs');
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = filter === 'all' 
    ? logs 
    : logs.filter(log => log.action === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Activity Feed</h1>
          <p className="text-dark-400 mt-1">Real-time tracking of all lead changes</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm text-dark-400">Live Updates</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['all', 'created', 'updated', 'status_changed', 'assigned', 'deleted'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === type 
                ? 'bg-primary-600 text-white' 
                : 'bg-dark-800 text-dark-400 hover:bg-dark-700 hover:text-dark-200'
            }`}
          >
            {type === 'all' ? 'All Activity' : type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </button>
        ))}
      </div>

      <div className="glass-card p-6">
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-dark-700" />

          <div className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
              </div>
            ) : filteredLogs.length === 0 ? (
              <div className="text-center py-12 text-dark-500">
                <Activity className="w-12 h-12 mx-auto mb-3 text-dark-700" />
                <p>No activity found</p>
              </div>
            ) : (
              filteredLogs.map((log, index) => {
                const Icon = ACTIVITY_ICONS[log.action] || Activity;
                const colorClass = ACTIVITY_COLORS[log.action] || 'text-dark-400 bg-dark-800';

                return (
                  <motion.div
                    key={log._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-4 relative"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${colorClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-dark-100">
                          {log.performedByName}
                        </span>
                        <span className="text-dark-500">•</span>
                        <span className="text-xs text-dark-500">
                          {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                        </span>
                      </div>
                      <p className="text-sm text-dark-300">
                        {log.action === 'created' && `Created lead `}
                        {log.action === 'updated' && `Updated lead `}
                        {log.action === 'deleted' && `Deleted lead `}
                        {log.action === 'status_changed' && `Changed status of `}
                        {log.action === 'assigned' && `Reassigned `}
                        <span className="font-medium text-primary-400">{log.leadName}</span>
                      </p>
                      {log.details && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {log.details.oldStatus && log.details.newStatus && (
                            <span className="text-xs px-2 py-1 rounded bg-dark-800 text-dark-400">
                              {log.details.oldStatus} → {log.details.newStatus}
                            </span>
                          )}
                          {log.details.assignedChanged && (
                            <span className="text-xs px-2 py-1 rounded bg-dark-800 text-dark-400">
                              Assignment changed
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityPage;