import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/Admin/Login';
import AdminDashboard from './pages/Admin/Dashboard';
import ManageProjects from './pages/Admin/ManageProjects';
import AdminLayout from './components/AdminLayout';
import './index.css';
import './pages/Admin/Admin.css';

const AdminApp = () => {
    const isAuthenticated = !!localStorage.getItem('adminToken');

    return (
        <Router>
            <Routes>
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                    path="/admin/*"
                    element={
                        isAuthenticated ? (
                            <AdminLayout>
                                <Routes>
                                    <Route path="dashboard" element={<AdminDashboard />} />
                                    <Route path="projects" element={<ManageProjects />} />
                                    <Route path="*" element={<Navigate to="dashboard" replace />} />
                                </Routes>
                            </AdminLayout>
                        ) : (
                            <Navigate to="/admin/login" replace />
                        )
                    }
                />
                <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
            </Routes>
        </Router>
    );
};

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AdminApp />
    </React.StrictMode>
);
