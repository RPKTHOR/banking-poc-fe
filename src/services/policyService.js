import api from './api';

export const policyService = {
  getCustomerPolicies: (customerId) => api.get(`/policies/customer/${customerId}`),
  createPolicy: (data) => api.post('/policies', data),
};
