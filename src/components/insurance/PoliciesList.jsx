import React, { useState } from 'react';
import { Plus, Shield } from 'lucide-react';
import LoadingSpinner from '../common/LoadingSpinner';
import StatusBadge from '../common/StatusBadge';
import CreatePolicyModal from './CreatePolicyModal';

const PoliciesList = ({ policies, loading, onRefresh }) => {
  const [showCreate, setShowCreate] = useState(false);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Insurance Policies</h2>
        <button onClick={() => setShowCreate(true)} className="btn btn-primary">
          <Plus size={16} className="me-2" />
          New Policy
        </button>
      </div>

      {policies.length === 0 ? (
        <div className="card text-center p-5">
          <Shield size={48} className="text-muted mx-auto mb-3" />
          <p className="text-muted">No policies found</p>
        </div>
      ) : (
        <div className="row g-3">
          {policies.map(policy => (
            <div key={policy.id} className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <div className="fs-5 fw-semibold">{policy.productType}</div>
                      <small className="text-muted">{policy.policyNumber}</small>
                    </div>
                    <StatusBadge status={policy.status} />
                  </div>
                  <div className="row">
                    <div className="col-4">
                      <small className="text-muted">Premium</small>
                      <div className="fw-semibold">₹{policy.premium}</div>
                    </div>
                    <div className="col-4">
                      <small className="text-muted">Coverage</small>
                      <div className="fw-semibold">₹{policy.coverageAmount}</div>
                    </div>
                    <div className="col-4">
                      <small className="text-muted">Valid Until</small>
                      <div className="fw-semibold">{policy.endDate}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreate && <CreatePolicyModal onClose={() => setShowCreate(false)} onSuccess={onRefresh} />}
    </div>
  );
};

export default PoliciesList;