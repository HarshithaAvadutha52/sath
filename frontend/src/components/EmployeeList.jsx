import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../App';
import { Plus, Trash2, Edit2, X } from 'lucide-react';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', department_id: '', designation: '', basic_salary: ''
  });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API_URL}/employees`);
    setEmployees(res.data);
  };

  const fetchDepartments = async () => {
    const res = await axios.get(`${API_URL}/departments`);
    setDepartments(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/employees`, formData);
      setShowAddForm(false);
      setFormData({ name: '', email: '', phone: '', department_id: '', designation: '', basic_salary: '' });
      fetchEmployees();
    } catch (err) {
      alert('Error adding employee');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this employee?')) {
      await axios.delete(`${API_URL}/employees/${id}`);
      fetchEmployees();
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Employee Management</h1>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => setShowAddForm(true)}>
          <Plus size={18} /> Add Employee
        </button>
      </div>

      {showAddForm && (
        <div className="glass card animate-fade-in" style={{ marginBottom: '2rem', position: 'relative' }}>
          <button style={{ position: 'absolute', right: '1rem', top: '1rem', background: 'none', color: '#94a3b8' }} onClick={() => setShowAddForm(false)}>
            <X size={20} />
          </button>
          <h3 style={{ marginBottom: '1.5rem' }}>Add New Employee</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select required value={formData.department_id} onChange={(e) => setFormData({...formData, department_id: e.target.value})}>
                <option value="">Select Department</option>
                {departments.map(d => <option key={d.department_id} value={d.department_id}>{d.department_name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Designation</label>
              <input type="text" required value={formData.designation} onChange={(e) => setFormData({...formData, designation: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Basic Salary</label>
              <input type="number" required value={formData.basic_salary} onChange={(e) => setFormData({...formData, basic_salary: e.target.value})} />
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Save Employee</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Basic Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.emp_id}>
                <td>{emp.emp_id}</td>
                <td>
                  <div style={{ fontWeight: 500 }}>{emp.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{emp.email}</div>
                </td>
                <td>{emp.department_name}</td>
                <td>{emp.designation}</td>
                <td>₹{parseFloat(emp.basic_salary).toLocaleString()}</td>
                <td style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ background: 'none', color: '#ef4444' }} onClick={() => handleDelete(emp.emp_id)}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
