import React, { useState } from 'react';
import { paymentService } from '../../services/paymentService';

const PaymentForm = () => {
  const [paymentType, setPaymentType] = useState('upi');
  const [form, setForm] = useState({
    sourceAccountId: '',
    upiId: '',
    destinationAccountNumber: '',
    ifscCode: '',
    beneficiaryName: '',
    amount: '',
    description: ''
  });

  const handleSubmit = async () => {
    try {
      if (paymentType === 'upi') {
        await paymentService.makeUpiPayment({
          sourceAccountId: parseInt(form.sourceAccountId),
          upiId: form.upiId,
          amount: parseFloat(form.amount),
          description: form.description,
          beneficiaryName: form.beneficiaryName
        });
      } else {
        await paymentService.makeNeftRtgsPayment({
          sourceAccountId: parseInt(form.sourceAccountId),
          destinationAccountNumber: form.destinationAccountNumber,
          ifscCode: form.ifscCode,
          beneficiaryName: form.beneficiaryName,
          amount: parseFloat(form.amount),
          paymentMode: 'NEFT',
          description: form.description
        });
      }
      alert('Payment successful!');
      setForm({ 
        sourceAccountId: '', upiId: '', destinationAccountNumber: '', 
        ifscCode: '', beneficiaryName: '', amount: '', description: '' 
      });
    } catch (err) {
      alert('Payment failed: ' + err.message);
    }
  };

  return (
    <div style={{ maxWidth: '600px' }}>
      <h2 className="fw-bold mb-4">Make Payment</h2>
      
      <div className="card">
        <div className="card-body">
          <div className="btn-group mb-4 w-100" role="group">
            <button 
              onClick={() => setPaymentType('upi')} 
              className={`btn ${paymentType === 'upi' ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              UPI
            </button>
            <button 
              onClick={() => setPaymentType('neft')} 
              className={`btn ${paymentType === 'neft' ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              NEFT/RTGS
            </button>
          </div>

          <div className="mb-3">
            <label className="form-label">Source Account ID</label>
            <input 
              type="number" 
              value={form.sourceAccountId} 
              onChange={e => setForm({...form, sourceAccountId: e.target.value})} 
              className="form-control" 
            />
          </div>

          {paymentType === 'upi' ? (
            <div className="mb-3">
              <label className="form-label">UPI ID</label>
              <input 
                type="text" 
                value={form.upiId} 
                onChange={e => setForm({...form, upiId: e.target.value})} 
                placeholder="user@upi" 
                className="form-control" 
              />
            </div>
          ) : (
            <>
              <div className="mb-3">
                <label className="form-label">Account Number</label>
                <input 
                  type="text" 
                  value={form.destinationAccountNumber} 
                  onChange={e => setForm({...form, destinationAccountNumber: e.target.value})} 
                  className="form-control" 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">IFSC Code</label>
                <input 
                  type="text" 
                  value={form.ifscCode} 
                  onChange={e => setForm({...form, ifscCode: e.target.value})} 
                  className="form-control" 
                />
              </div>
            </>
          )}

          <div className="mb-3">
            <label className="form-label">Beneficiary Name</label>
            <input 
              type="text" 
              value={form.beneficiaryName} 
              onChange={e => setForm({...form, beneficiaryName: e.target.value})} 
              className="form-control" 
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Amount</label>
            <input 
              type="number" 
              step="0.01" 
              value={form.amount} 
              onChange={e => setForm({...form, amount: e.target.value})} 
              className="form-control" 
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <input 
              type="text" 
              value={form.description} 
              onChange={e => setForm({...form, description: e.target.value})} 
              className="form-control" 
            />
          </div>

          <button onClick={handleSubmit} className="btn btn-primary w-100">
            Send Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;