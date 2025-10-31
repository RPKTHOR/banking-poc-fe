import React, { useState } from 'react';
import { accountService } from '../../services/accountService';
import Modal from '../common/Modal';

const TransactionModal = ({ type, account, onClose, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async () => {
    try {
      if (type === 'deposit') {
        await accountService.deposit(account.id, amount, description);
      } else {
        await accountService.withdraw(account.id, amount, description);
      }
      alert(`${type} successful!`);
      onSuccess();
      onClose();
    } catch (err) {
      alert(`${type} failed: ` + err.message);
    }
  };

  return (
    <Modal onClose={onClose} title={`${type === 'deposit' ? 'Deposit' : 'Withdraw'} Money`}>
      <div className="mb-3">
        <label className="form-label">Amount</label>
        <input 
          type="number" 
          step="0.01" 
          value={amount} 
          onChange={e => setAmount(e.target.value)} 
          className="form-control" 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Description</label>
        <input 
          type="text" 
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          className="form-control" 
        />
      </div>
      <button 
        onClick={handleSubmit} 
        className={`btn w-100 ${type === 'deposit' ? 'btn-success' : 'btn-danger'}`}
      >
        {type === 'deposit' ? 'Deposit' : 'Withdraw'}
      </button>
    </Modal>
  );
};

export default TransactionModal;