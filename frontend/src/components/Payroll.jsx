import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../App';
import { Calculator } from 'lucide-react';

const Payroll = () => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    emp_id: '', month: 'January', year: 2024, hra: 0, bonus: 0, deductions: 0
  });
  const [netSalary, setNetSalary] = useState(0);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API_URL}/employees`);
    setEmployees(res.data);
  };

  useEffect(() => {
    const emp = employees.find(e => e.emp_id == formData.emp_id);
    if (emp) {
      const basic = parseFloat(emp.basic_salary);
      const net = basic + parseFloat(formData.hra || 0) + parseFloat(formData.bonus || 0) - parseFloat(formData.deductions || 0);
      setNetSalary(net);
    } else {
      setNetSalary(0);
    }
  }, [formData, employees]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/payroll`, formData);
      alert('Payroll generated successfully!');
    } catch (err) {
      alert('Error generating payroll');
    }
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '2rem' }}>Generate Payroll</h1>

      <div className="glass card" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
          <div className="form-group">
            <label>Select Employee</label>
            <select required value={formData.emp_id} onChange={(e) => setFormData({...formData, emp_id: e.target.value})}>
              <option value="">Select Employee</option>
              {employees.map(emp => <option key={emp.emp_id} value={emp.emp_id}>{emp.name} (Basic: ₹{emp.basic_salary})</option>)}
            </select>
          </div>
          <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label>Month</label>
              <select value={formData.month} onChange={(e) => setFormData({...formData, month: e.target.value})}>
                {months.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label>Year</label>
              <input type="number" value={formData.year} onChange={(e) => setFormData({...formData, year: e.target.value})} />
            </div>
          </div>
          
          <div className="form-group">
            <label>HRA (House Rent Allowance)</label>
            <input type="number" value={formData.hra} onChange={(e) => setFormData({...formData, hra: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Bonus</label>
            <input type="number" value={formData.bonus} onChange={(e) => setFormData({...formData, bonus: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Deductions</label>
            <input type="number" value={formData.deductions} onChange={(e) => setFormData({...formData, deductions: e.target.value})} />
          </div>

          <div style={{ background: 'rgba(99, 102, 241, 0.05)', padding: '1.5rem', borderRadius: '12px', gridColumn: 'span 1', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Net Salary Calculation</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#10b981' }}>₹{netSalary.toLocaleString()}</div>
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Calculator size={18} /> Process & Save Payroll
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Payroll;
