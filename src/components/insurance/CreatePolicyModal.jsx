import React, { useState } from 'react';
import { policyService } from '../../services/policyService';
import Modal from '../common/Modal';

const CreatePolicyModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({ 
    customerId: '1', 
    productType: 'LIFE_INSURANCE', 
    premium: '', 
    coverageAmount: '', 
    startDate: '', 
    endDate: '' 
  });

  const handleSubmit = async () => {
    try {
      await policyService.createPolicy({ 
        ...form, 
        customerId: parseInt(form.customerId), 
        premium: parseFloat(form.premium), 
        coverageAmount: parseFloat(form.coverageAmount) 
      });
      alert('Policy created!');
      onSuccess();
      onClose();
    } catch (err) {
      alert('Failed to create policy: ' + err.message);
    }
  };

  return (
    <Modal onClose={onClose} title="Create Policy">
      <div className="mb-3">
        <label className="form-label">Product Type</label>
        <select 
          value={form.productType} 
          onChange={e => setForm({...form, productType: e.target.value})} 
          className="form-select"
        >
          <option>LIFE_INSURANCE</option>
          <option>HEALTH_INSURANCE</option>
          <option>AUTO_INSURANCE</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Premium</label>
        <input 
          type="number" 
          value={form.premium} 
          onChange={e => setForm({...form, premium: e.target.value})} 
          className="form-control" 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Coverage Amount</label>
        <input 
          type="number" 
          value={form.coverageAmount} 
          onChange={e => setForm({...form, coverageAmount: e.target.value})} 
          className="form-control" 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Start Date</label>
        <input 
          type="date" 
          value={form.startDate} 
          onChange={e => setForm({...form, startDate: e.target.value})} 
          className="form-control" 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">End Date</label>
        <input 
          type="date" 
          value={form.endDate} 
          onChange={e => setForm({...form, endDate: e.target.value})} 
          className="form-control" 
        />
      </div>
      <button onClick={handleSubmit} className="btn btn-primary w-100">Create</button>
    </Modal>
  );
};

export default CreatePolicyModal;