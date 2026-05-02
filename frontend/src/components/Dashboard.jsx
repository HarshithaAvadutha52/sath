import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../App';
import { Users, DollarSign, TrendingUp, Calendar } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalEmployees: 0, totalExpense: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${API_URL}/dashboard/stats`);
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Welcome back, Admin</h1>
        <p style={{ color: '#94a3b8' }}>Here's what's happening with your payroll system today.</p>
      </header>

      <div className="stats-grid">
        <div className="glass stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8' }}>Total Employees</span>
            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.5rem', borderRadius: '10px', color: '#6366f1' }}>
              <Users size={24} />
            </div>
          </div>
          <div className="stat-value">{stats.totalEmployees}</div>
          <span style={{ fontSize: '0.8rem', color: '#10b981' }}>Active workforce</span>
        </div>

        <div className="glass stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8' }}>Payroll Expense</span>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem', borderRadius: '10px', color: '#10b981' }}>
              <DollarSign size={24} />
            </div>
          </div>
          <div className="stat-value">₹{stats.totalExpense.toLocaleString()}</div>
          <span style={{ fontSize: '0.8rem', color: '#10b981' }}>Total paid out</span>
        </div>

        <div className="glass stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8' }}>Quick Actions</span>
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '0.5rem', borderRadius: '10px', color: '#f59e0b' }}>
              <TrendingUp size={24} />
            </div>
          </div>
          <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
             <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }} onClick={() => window.location.href='/employees'}>Manage</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
