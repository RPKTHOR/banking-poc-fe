import React, { useState } from 'react';
import { accountService } from '../../services/accountService';
import Modal from '../common/Modal';

const CreateAccountModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({ 
    customerId: '1', 
    accountType: 'SAVINGS', 
    currency: 'INR', 
    branch: 'Main Branch' 
  });

  const handleSubmit = async () => {
    try {
      await accountService.createAccount({ 
        ...form, 
        customerId: parseInt(form.customerId) 
      });
      alert('Account created!');
      onSuccess();
      onClose();
    } catch (err) {
      alert('Failed to create account: ' + err.message);
    }
  };

  return (
    <Modal onClose={onClose} title="Create Account">
      <div className="mb-3">
        <label className="form-label">Account Type</label>
        <select 
          value={form.accountType} 
          onChange={e => setForm({...form, accountType: e.target.value})} 
          className="form-select"
        >
          <option>SAVINGS</option>
          <option>CURRENT</option>
          <option>FIXED_DEPOSIT</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Branch</label>
        <input 
          type="text" 
          value={form.branch} 
          onChange={e => setForm({...form, branch: e.target.value})} 
          className="form-control" 
        />
      </div>
      <button onClick={handleSubmit} className="btn btn-primary w-100">Create</button>
    </Modal>
  );
};

export default CreateAccountModal;