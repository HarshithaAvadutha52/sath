const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const supabase = require('./config/supabase');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// --- ROUTES ---

// Auth Routes
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('username', username)
            .eq('password', password)
            .single();

        if (data) {
            res.json({ success: true, user: { id: data.user_id, username: data.username, role: data.role } });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Employee Routes
app.get('/api/employees', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('employees')
            .select('*, departments(department_name)');
        
        // Flatten the data for compatibility with previous frontend
        const formattedData = data.map(emp => ({
            ...emp,
            department_name: emp.departments?.department_name
        }));
        
        res.json(formattedData);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/employees', async (req, res) => {
    const { name, email, phone, department_id, designation, basic_salary } = req.body;
    try {
        const { data, error } = await supabase
            .from('employees')
            .insert([{ name, email, phone, department_id, designation, basic_salary }])
            .select();
        
        if (error) throw error;
        res.json({ id: data[0].emp_id, message: 'Employee added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/employees/:id', async (req, res) => {
    try {
        const { error } = await supabase
            .from('employees')
            .delete()
            .eq('emp_id', req.params.id);
            
        if (error) throw error;
        res.json({ message: 'Employee deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Department Routes
app.get('/api/departments', async (req, res) => {
    try {
        const { data, error } = await supabase.from('departments').select('*');
        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Attendance Routes
app.post('/api/attendance', async (req, res) => {
    const { emp_id, date, status } = req.body;
    try {
        const { error } = await supabase
            .from('attendance')
            .insert([{ emp_id, date, status }]);
            
        if (error) throw error;
        res.json({ message: 'Attendance marked' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/attendance', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('attendance')
            .select('*, employees(name)')
            .order('date', { ascending: false });
            
        const formattedData = data.map(rec => ({
            ...rec,
            name: rec.employees?.name
        }));
        
        res.json(formattedData);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Payroll Routes
app.post('/api/payroll', async (req, res) => {
    const { emp_id, month, year, hra, bonus, deductions } = req.body;
    try {
        // Fetch basic salary
        const { data: emp, error: empErr } = await supabase
            .from('employees')
            .select('basic_salary')
            .eq('emp_id', emp_id)
            .single();

        if (!emp) return res.status(404).json({ message: 'Employee not found' });

        const basic = parseFloat(emp.basic_salary);
        const net_salary = basic + parseFloat(hra) + parseFloat(bonus) - parseFloat(deductions);

        const { data, error } = await supabase
            .from('payroll')
            .insert([{ emp_id, month, year, hra, bonus, deductions, net_salary }])
            .select();
            
        if (error) throw error;
        res.json({ id: data[0].payroll_id, net_salary, message: 'Payroll generated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/payroll', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('payroll')
            .select('*, employees(name, designation, basic_salary)');
            
        const formattedData = data.map(p => ({
            ...p,
            name: p.employees?.name,
            designation: p.employees?.designation,
            basic_salary: p.employees?.basic_salary
        }));
        
        res.json(formattedData);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Dashboard Stats
app.get('/api/dashboard/stats', async (req, res) => {
    try {
        const { count: empCount, error: err1 } = await supabase
            .from('employees')
            .select('*', { count: 'exact', head: true });
            
        const { data: payrolls, error: err2 } = await supabase
            .from('payroll')
            .select('net_salary');
            
        const totalExpense = payrolls.reduce((sum, p) => sum + parseFloat(p.net_salary), 0);
        
        res.json({
            totalEmployees: empCount || 0,
            totalExpense: totalExpense || 0
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
