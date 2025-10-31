import React, { useState } from 'react';
import { claimService } from '../../services/claimService';
import Modal from '../common/Modal';

const CreateClaimModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({ 
    customerId: '1', 
    policyId: '', 
    claimType: 'HOSPITALIZATION', 
    claimAmount: '', 
    incidentDate: '', 
    incidentDescription: '' 
  });

  const handleSubmit = async () => {
    try {
      await claimService.createClaim({ 
        ...form, 
        customerId: parseInt(form.customerId), 
        policyId: parseInt(form.policyId), 
        claimAmount: parseFloat(form.claimAmount) 
      });
      alert('Claim filed!');
      onSuccess();
      onClose();
    } catch (err) {
      alert('Failed to file claim: ' + err.message);
    }
  };

  return (
    <Modal onClose={onClose} title="File Claim">
      <div className="mb-3">
        <label className="form-label">Policy ID</label>
        <input 
          type="number" 
          value={form.policyId} 
          onChange={e => setForm({...form, policyId: e.target.value})} 
          className="form-control" 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Claim Type</label>
        <select 
          value={form.claimType} 
          onChange={e => setForm({...form, claimType: e.target.value})} 
          className="form-select"
        >
          <option>HOSPITALIZATION</option>
          <option>ACCIDENT</option>
          <option>MEDICAL_EXPENSE</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Claim Amount</label>
        <input 
          type="number" 
          value={form.claimAmount} 
          onChange={e => setForm({...form, claimAmount: e.target.value})} 
          className="form-control" 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Incident Date</label>
        <input 
          type="date" 
          value={form.incidentDate} 
          onChange={e => setForm({...form, incidentDate: e.target.value})} 
          className="form-control" 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea 
          value={form.incidentDescription} 
          onChange={e => setForm({...form, incidentDescription: e.target.value})} 
          className="form-control" 
          rows="3"
        />
      </div>
      <button onClick={handleSubmit} className="btn btn-primary w-100">File Claim</button>
    </Modal>
  );
};

export default CreateClaimModal;