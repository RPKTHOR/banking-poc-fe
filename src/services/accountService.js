import api from './api'

export const accountService = {
  getCustomerAccounts: (customerId) => api.get(`/accounts/customer/${customerId}`),
  
  createAccount: (data) => api.post('/accounts', data),
  
  deposit: (accountId, amount, description) => 
    api.post(`/accounts/${accountId}/deposit?amount=${amount}&description=${encodeURIComponent(description)}`),
  
  withdraw: (accountId, amount, description) => 
    api.post(`/accounts/${accountId}/withdraw?amount=${amount}&description=${encodeURIComponent(description)}`),
}
