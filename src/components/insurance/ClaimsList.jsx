import React, { useState } from 'react';
import { Plus, FileText, AlertCircle } from 'lucide-react';
import LoadingSpinner from '../common/LoadingSpinner';
import StatusBadge from '../common/StatusBadge';
import CreateClaimModal from './CreateClaimModal';

const ClaimsList = ({ claims, loading, onRefresh }) => {
  const [showCreate, setShowCreate] = useState(false);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Insurance Claims</h2>
        <button onClick={() => setShowCreate(true)} className="btn btn-primary">
          <Plus size={16} className="me-2" />
          File Claim
        </button>
      </div>

      {claims.length === 0 ? (
        <div className="card text-center p-5">
          <FileText size={48} className="text-muted mx-auto mb-3" />
          <p className="text-muted">No claims found</p>
        </div>
      ) : (
        <div className="row g-3">
          {claims.map(claim => (
            <div key={claim.id} className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <div className="fs-5 fw-semibold">{claim.claimType}</div>
                      <small className="text-muted">{claim.claimNumber}</small>
                    </div>
                    <StatusBadge status={claim.status} />
                  </div>
                  <div className="row mb-3">
                    <div className="col-6">
                      <small className="text-muted">Claim Amount</small>
                      <div className="fw-semibold">₹{claim.claimAmount}</div>
                    </div>
                    <div className="col-6">
                      <small className="text-muted">Filed Date</small>
                      <div className="fw-semibold">{claim.filedDate}</div>
                    </div>
                  </div>
                  {claim.fraudRiskLevel && (
                    <div className="d-flex align-items-center">
                      <AlertCircle 
                        size={16} 
                        className={`me-2 ${claim.fraudRiskLevel === 'HIGH' ? 'text-danger' : 'text-warning'}`} 
                      />
                      <small>Fraud Risk: {claim.fraudRiskLevel}</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreate && <CreateClaimModal onClose={() => setShowCreate(false)} onSuccess={onRefresh} />}
    </div>
  );
};

export default ClaimsList;