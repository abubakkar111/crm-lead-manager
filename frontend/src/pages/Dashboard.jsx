import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Users, 
  TrendingUp, 
  Target, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity,
  Zap,
  Trophy,
  Clock
} from 'lucide-react';
import axios from 'axios';
import { format } from 'date-fns';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext.jsx';

const StatCard = ({ title, value, change, changeType, icon: Icon, color, delay, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group"
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-lg`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {change && (
        <div className={`flex items-center gap-1 text-sm font-medium ${
          changeType === 'up' ? 'text-emerald-400' : 'text-red-400'
        }`}>
          {changeType === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {change}
        </div>
      )}
    </div>
    <h3 className="text-dark-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-white">{value}</p>
    {subtitle && <p className="text-xs text-dark-500 mt-1">{subtitle}</p>}
  </motion.div>
);

const TopPerformerCard = ({ performers }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="glass-card p-6"
  >
    <div className="flex items-center gap-2 mb-4">
      <Trophy className="w-5 h-5 text-amber-400" />
      <h3 className="text-lg font-semibold text-white">Top Performers</h3>
    </div>
    <div className="space-y-3">
      {performers.map((performer, index) => (
        <div key={performer.userId} className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            index === 0 ? 'bg-amber-500/20 text-amber-400' :
            index === 1 ? 'bg-dark-600 text-dark-300' :
            'bg-dark-700 text-dark-400'
          }`}>
            {index + 1}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-dark-200">{performer.name}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-primary-400">{performer.conversions}</p>
            <p className="text-xs text-dark-500">conversions</p>
          </div>
        </div>
      ))}
      {performers.length === 0 && (
        <p className="text-sm text-dark-500 text-center py-4">No conversions yet</p>
      )}
    </div>
  </motion.div>
);

const WeeklyChart = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.count), 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4">This Week's Activity</h3>
      <div className="flex items-end gap-2 h-32">
        {data.map((day, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(day.count / maxValue) * 100}%` }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
              className="w-full bg-primary-500/30 rounded-t-lg relative group"
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark-800 text-dark-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {day.count} leads
              </div>
            </motion.div>
            <span className="text-xs text-dark-500">
              {format(new Date(day._id.year, day._id.month - 1, day._id.day), 'EEE')}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const RecentActivity = ({ logs }) => (
  <div className="glass-card p-6">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-2">
        <Activity className="w-5 h-5 text-primary-400" />
        <h3 className="text-lg font-semibold text-white">Live Activity</h3>
      </div>
      <Link to="/activity" className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
        View All
      </Link>
    </div>
    <div className="space-y-4">
      {logs.slice(0, 5).map((log, index) => (
        <motion.div
          key={log._id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center gap-4 p-3 rounded-lg hover:bg-dark-800/50 transition-colors"
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
            log.action === 'created' ? 'bg-emerald-500/20 text-emerald-400' :
            log.action === 'updated' ? 'bg-blue-500/20 text-blue-400' :
            log.action === 'deleted' ? 'bg-red-500/20 text-red-400' :
            'bg-amber-500/20 text-amber-400'
          }`}>
            {log.action === 'created' ? '+' :
             log.action === 'updated' ? '↻' :
             log.action === 'deleted' ? 'D' : 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-dark-200">
              <span className="font-medium text-primary-400">{log.performedByName}</span>
              {' '}{log.action.replace('_', ' ')} lead
              {' '}<span className="font-medium">{log.leadName}</span>
            </p>
            <p className="text-xs text-dark-500">
              {format(new Date(log.timestamp), 'MMM d, h:mm a')}
            </p>
          </div>
        </motion.div>
      ))}
      {logs.length === 0 && (
        <p className="text-sm text-dark-500 text-center py-4">No recent activity</p>
      )}
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    contactedLeads: 0,
    convertedLeads: 0,
    conversionRate: 0,
    leadsToday: 0,
    leadsYesterday: 0,
    topPerformers: [],
    weeklyStats: []
  });
  const [activityLogs, setActivityLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [leadsRes, statsRes, activityRes] = await Promise.all([
          axios.get('/leads?limit=5&sortBy=createdAt&sortOrder=desc'),
          axios.get('/leads/stats/overview'),
          axios.get('/activity/recent')
        ]);

        const statsData = statsRes.data.stats;

        setActivityLogs(activityRes.data.logs);
        setStats({
          totalLeads: statsData.totalLeads,
          newLeads: statsData.statusStats.find(s => s._id === 'new')?.count || 0,
          contactedLeads: statsData.statusStats.find(s => s._id === 'contacted')?.count || 0,
          convertedLeads: statsData.statusStats.find(s => s._id === 'converted')?.count || 0,
          conversionRate: statsData.conversionRate,
          leadsToday: statsData.leadsToday || 0,
          leadsYesterday: statsData.leadsYesterday || 0,
          topPerformers: statsData.topPerformers || [],
          weeklyStats: statsData.weeklyStats || []
        });
      } catch (error) {
        console.error('Dashboard data error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

    const socket = io('http://localhost:5000');
    socket.on('activity-update', (data) => {
      setActivityLogs(prev => [data.log, ...prev].slice(0, 10));
    });

    return () => socket.disconnect();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-dark-400 mt-1">Welcome back, {user?.name?.split(' ')[0]}! Here's what's happening.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-dark-500">
          <Clock className="w-4 h-4" />
          {format(new Date(), 'EEEE, MMMM do, yyyy')}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Leads"
          value={stats.totalLeads}
          change="12%"
          changeType="up"
          icon={Users}
          color="bg-gradient-to-br from-primary-500 to-primary-600"
          delay={0}
        />
        <StatCard
          title="Today's Leads"
          value={stats.leadsToday}
          change={`${stats.leadsYesterday > 0 ? ((stats.leadsToday - stats.leadsYesterday) / stats.leadsYesterday * 100).toFixed(0) : 0}%`}
          changeType={stats.leadsToday >= stats.leadsYesterday ? 'up' : 'down'}
          icon={Zap}
          color="bg-gradient-to-br from-emerald-500 to-emerald-600"
          delay={0.1}
          subtitle={`Yesterday: ${stats.leadsYesterday}`}
        />
        <StatCard
          title="In Pipeline"
          value={stats.newLeads + stats.contactedLeads}
          change="8%"
          changeType="up"
          icon={Activity}
          color="bg-gradient-to-br from-amber-500 to-amber-600"
          delay={0.2}
        />
        <StatCard
          title="Conversion Rate"
          value={`${stats.conversionRate}%`}
          change={`${stats.convertedLeads} converted`}
          changeType="up"
          icon={Target}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <RecentActivity logs={activityLogs} />
          <WeeklyChart data={stats.weeklyStats} />
        </div>

        <div className="space-y-6">
          <TopPerformerCard performers={stats.topPerformers} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link to="/leads" className="flex items-center gap-3 p-3 rounded-lg bg-dark-800/50 hover:bg-dark-800 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center group-hover:bg-primary-500/30 transition-colors">
                  <Users className="w-5 h-5 text-primary-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-dark-200">Manage Leads</p>
                  <p className="text-xs text-dark-500">View and edit all leads</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-dark-600 group-hover:text-primary-400 transition-colors" />
              </Link>
              <Link to="/kanban" className="flex items-center gap-3 p-3 rounded-lg bg-dark-800/50 hover:bg-dark-800 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
                  <Activity className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-dark-200">Kanban Board</p>
                  <p className="text-xs text-dark-500">Drag & drop lead management</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-dark-600 group-hover:text-emerald-400 transition-colors" />
              </Link>
              <Link to="/analytics" className="flex items-center gap-3 p-3 rounded-lg bg-dark-800/50 hover:bg-dark-800 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-dark-200">View Analytics</p>
                  <p className="text-xs text-dark-500">Detailed reports and insights</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-dark-600 group-hover:text-purple-400 transition-colors" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;