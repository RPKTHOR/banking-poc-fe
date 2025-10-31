import api from './api';

export const claimService = {
  getCustomerClaims: (customerId) => api.get(`/claims/customer/${customerId}`),
  createClaim: (data) => api.post('/claims', data),
};