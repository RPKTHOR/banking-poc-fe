// =================================================================
// 📁 src/utils/constants.js
// =================================================================

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export const ACCOUNT_TYPES = {
  SAVINGS: 'Savings Account',
  CURRENT: 'Current Account',
  FIXED_DEPOSIT: 'Fixed Deposit'
}

export const POLICY_TYPES = {
  LIFE_INSURANCE: 'Life Insurance',
  HEALTH_INSURANCE: 'Health Insurance',
  AUTO_INSURANCE: 'Auto Insurance'
}

export const CLAIM_TYPES = {
  HOSPITALIZATION: 'Hospitalization',
  ACCIDENT: 'Accident',
  MEDICAL_EXPENSE: 'Medical Expense'
}

export const STATUS_COLORS = {
  ACTIVE: 'success',
  DRAFT: 'secondary',
  PENDING: 'warning',
  APPROVED: 'info',
  SUBMITTED: 'primary',
  UNDER_REVIEW: 'warning',
  REJECTED: 'danger',
  SETTLED: 'success',
  DENIED: 'danger'
}