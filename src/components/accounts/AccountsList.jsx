import React, { useState } from 'react';
import { Plus, CreditCard, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import LoadingSpinner from '../common/LoadingSpinner';
import StatusBadge from '../common/StatusBadge';
import CreateAccountModal from './CreateAccountModal';
import TransactionModal from './TransactionModal';

const AccountsList = ({ accounts, loading, onRefresh }) => {
  const [showCreate, setShowCreate] = useState(false);
  const [showDeposit, setShowDeposit] = useState(null);
  const [showWithdraw, setShowWithdraw] = useState(null);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Bank Accounts</h2>
        <button onClick={() => setShowCreate(true)} className="btn btn-primary">
          <Plus size={16} className="me-2" />
          New Account
        </button>
      </div>

      {accounts.length === 0 ? (
        <div className="card text-center p-5">
          <CreditCard size={48} className="text-muted mx-auto mb-3" />
          <p className="text-muted">No accounts found. Create your first account!</p>
        </div>
      ) : (
        <div className="row g-3">
          {accounts.map(acc => (
            <div key={acc.id} className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <small className="text-muted">Account Number</small>
                      <div className="fw-semibold fs-5">{acc.accountNumber}</div>
                      <small className="text-muted">{acc.accountType}</small>
                    </div>
                    <StatusBadge status={acc.status} />
                  </div>
                  <div className="d-flex justify-content-between align-items-end">
                    <div>
                      <small className="text-muted">Balance</small>
                      <div className="h3 fw-bold">₹{acc.balance?.toFixed(2) || '0.00'}</div>
                    </div>
                    <div className="d-flex gap-2">
                      <button onClick={() => setShowDeposit(acc)} className="btn btn-success btn-sm">
                        <ArrowDownLeft size={16} className="me-1" />
                        Deposit
                      </button>
                      <button onClick={() => setShowWithdraw(acc)} className="btn btn-danger btn-sm">
                        <ArrowUpRight size={16} className="me-1" />
                        Withdraw
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreate && <CreateAccountModal onClose={() => setShowCreate(false)} onSuccess={onRefresh} />}
      {showDeposit && <TransactionModal type="deposit" account={showDeposit} onClose={() => setShowDeposit(null)} onSuccess={onRefresh} />}
      {showWithdraw && <TransactionModal type="withdraw" account={showWithdraw} onClose={() => setShowWithdraw(null)} onSuccess={onRefresh} />}
    </div>
  );
};

export default AccountsList;