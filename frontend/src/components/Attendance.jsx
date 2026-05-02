import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../App';
import { CheckCircle, XCircle } from 'lucide-react';

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState({ emp_id: '', date: new Date().toISOString().split('T')[0], status: 'Present' });

  useEffect(() => {
    fetchEmployees();
    fetchRecords();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API_URL}/employees`);
    setEmployees(res.data);
  };

  const fetchRecords = async () => {
    const res = await axios.get(`${API_URL}/attendance`);
    setRecords(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/attendance`, formData);
      alert('Attendance marked');
      fetchRecords();
    } catch (err) {
      alert('Error marking attendance');
    }
  };

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '2rem' }}>Attendance Tracking</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="glass card">
          <h3 style={{ marginBottom: '1.5rem' }}>Mark Attendance</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Employee</label>
              <select required value={formData.emp_id} onChange={(e) => setFormData({...formData, emp_id: e.target.value})}>
                <option value="">Select Employee</option>
                {employees.map(emp => <option key={emp.emp_id} value={emp.emp_id}>{emp.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select required value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Mark Attendance</button>
          </form>
        </div>

        <div className="glass card">
          <h3 style={{ marginBottom: '1.5rem' }}>Recent Records</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {records.map(rec => (
                  <tr key={rec.attendance_id}>
                    <td>{rec.name}</td>
                    <td>{new Date(rec.date).toLocaleDateString()}</td>
                    <td>
                      <span style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.4rem',
                        color: rec.status === 'Present' ? '#10b981' : '#ef4444'
                      }}>
                        {rec.status === 'Present' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
