import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DollarSign, CreditCard, ArrowUpRight, Shield, FileText } from 'lucide-react';
import AccountsPage from './AccountsPage';
import PaymentsPage from './PaymentsPage';
import PoliciesPage from './PoliciesPage';
import ClaimsPage from './ClaimsPage';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('accounts');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleTabChange = (tab, path) => {
    setActiveTab(tab);
    navigate(`/dashboard/${path}`);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm">
        <div className="container-fluid">
          <div className="navbar-brand d-flex align-items-center">
            <DollarSign size={32} className="text-primary me-2" />
            <span className="fw-bold">FinTech Platform</span>
          </div>
          <div className="d-flex align-items-center">
            <span className="me-3">Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-4">
        <div className="bg-white rounded shadow-sm p-2 mb-4">
          <div className="btn-group w-100" role="group">
            <button
              onClick={() => handleTabChange('accounts', 'accounts')}
              className={`btn ${activeTab === 'accounts' ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              <CreditCard size={16} className="me-2" />
              Accounts
            </button>
            <button
              onClick={() => handleTabChange('payments', 'payments')}
              className={`btn ${activeTab === 'payments' ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              <ArrowUpRight size={16} className="me-2" />
              Payments
            </button>
            <button
              onClick={() => handleTabChange('policies', 'policies')}
              className={`btn ${activeTab === 'policies' ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              <Shield size={16} className="me-2" />
              Policies
            </button>
            <button
              onClick={() => handleTabChange('claims', 'claims')}
              className={`btn ${activeTab === 'claims' ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              <FileText size={16} className="me-2" />
              Claims
            </button>
          </div>
        </div>

        <Routes>
          <Route index element={<AccountsPage />} />
          <Route path="accounts" element={<AccountsPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="policies" element={<PoliciesPage />} />
          <Route path="claims" element={<ClaimsPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default DashboardPage;