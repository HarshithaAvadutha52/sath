import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../App';
import { Printer, Download } from 'lucide-react';

const Payslip = () => {
  const [payrollData, setPayrollData] = useState([]);
  const [selectedSlip, setSelectedSlip] = useState(null);

  useEffect(() => {
    fetchPayroll();
  }, []);

  const fetchPayroll = async () => {
    const res = await axios.get(`${API_URL}/payroll`);
    setPayrollData(res.data);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '2rem' }}>Employee Payslips</h1>

      {!selectedSlip ? (
        <div className="glass card">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Period</th>
                <th>Net Salary</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {payrollData.map(p => (
                <tr key={p.payroll_id}>
                  <td>{p.name}</td>
                  <td>{p.month} {p.year}</td>
                  <td>₹{parseFloat(p.net_salary).toLocaleString()}</td>
                  <td>
                    <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => setSelectedSlip(p)}>View Slip</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div>
          <button className="btn-primary" style={{ marginBottom: '1.5rem', background: '#334155' }} onClick={() => setSelectedSlip(null)}>Back to List</button>
          
          <div className="glass card" id="printable-slip" style={{ maxWidth: '800px', margin: '0 auto', color: '#f8fafc', padding: '3rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid var(--primary)', paddingBottom: '1rem', marginBottom: '2rem' }}>
              <div>
                <h2 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>PAYROLL.io</h2>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>123 Corporate Park, Tech City</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <h3>PAYSLIP</h3>
                <p style={{ color: '#94a3b8' }}>{selectedSlip.month} {selectedSlip.year}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
              <div>
                <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>EMPLOYEE DETAILS</p>
                <div style={{ marginTop: '0.5rem' }}>
                  <p><strong>Name:</strong> {selectedSlip.name}</p>
                  <p><strong>Designation:</strong> {selectedSlip.designation}</p>
                  <p><strong>Employee ID:</strong> EMP{selectedSlip.emp_id}</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>PAYMENT SUMMARY</p>
                <div style={{ marginTop: '0.5rem' }}>
                  <p><strong>Bank:</strong> HDFC Bank</p>
                  <p><strong>Status:</strong> Paid</p>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <table style={{ border: '1px solid var(--border)' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <th>Earnings</th>
                    <th style={{ textAlign: 'right' }}>Amount (₹)</th>
                    <th>Deductions</th>
                    <th style={{ textAlign: 'right' }}>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Basic Salary</td>
                    <td style={{ textAlign: 'right' }}>{parseFloat(selectedSlip.basic_salary).toLocaleString()}</td>
                    <td>Professional Tax</td>
                    <td style={{ textAlign: 'right' }}>{parseFloat(selectedSlip.deductions).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>HRA</td>
                    <td style={{ textAlign: 'right' }}>{parseFloat(selectedSlip.hra).toLocaleString()}</td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>Bonus</td>
                    <td style={{ textAlign: 'right' }}>{parseFloat(selectedSlip.bonus).toLocaleString()}</td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr style={{ background: 'rgba(99, 102, 241, 0.1)', fontWeight: 700 }}>
                    <td>Total Earnings</td>
                    <td style={{ textAlign: 'right' }}>{(parseFloat(selectedSlip.basic_salary) + parseFloat(selectedSlip.hra) + parseFloat(selectedSlip.bonus)).toLocaleString()}</td>
                    <td>Total Deductions</td>
                    <td style={{ textAlign: 'right' }}>{parseFloat(selectedSlip.deductions).toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem', borderTop: '1px dashed var(--border)', paddingTop: '1.5rem' }}>
               <span style={{ fontSize: '1.2rem' }}>Net Payable:</span>
               <span style={{ fontSize: '2rem', fontWeight: 700, color: '#10b981' }}>₹{parseFloat(selectedSlip.net_salary).toLocaleString()}</span>
            </div>

            <div style={{ marginTop: '3rem', fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center' }}>
              <p>This is a computer-generated document and does not require a signature.</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handlePrint}>
              <Printer size={18} /> Print Payslip
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payslip;
