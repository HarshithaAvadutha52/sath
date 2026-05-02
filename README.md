# Employee Payroll Management System

A full-stack web application for managing employees, tracking attendance, and generating payroll/payslips.

## 🚀 Tech Stack
- **Frontend**: React (Vite)
- **Backend**: Node.js (Express)
- **Database**: MySQL

## 🛠 Prerequisites
- Node.js installed
- MySQL Server installed and running

## ⚙️ Setup Instructions

### 1. Database Setup
1. Open your MySQL terminal or a tool like MySQL Workbench.
2. Execute the script found in `database/schema.sql`.
   ```sql
   -- This will create the database 'payroll_system' and required tables.
   ```

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   - Set `DB_PASSWORD` to your MySQL root password.
   - Set `DB_USER` if different from 'root'.
4. Start the server:
   ```bash
   npm start
   ```
   *The backend will run on http://localhost:5000*

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on http://localhost:5173*

## 🔐 Login Credentials
- **Username**: `admin`
- **Password**: `password123`

## 📊 Features
- **Dashboard**: Quick view of employee count and total expenses.
- **Employee Management**: Add, View, and Delete employees.
- **Attendance**: Mark daily attendance for employees.
- **Payroll**: Calculate net salary (Basic + HRA + Bonus - Deductions) and save records.
- **Payslips**: View and Print professional payslips for employees.
