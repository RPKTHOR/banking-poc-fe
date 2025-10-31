import api from './api';

export const paymentService = {
  makeUpiPayment: (data) => api.post('/payments/upi', data),
  makeNeftRtgsPayment: (data) => api.post('/payments/neft-rtgs', data),
};