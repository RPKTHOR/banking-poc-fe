import React, { useState, useEffect } from 'react';
import { accountService } from '../services/accountService';
import AccountsList from '../components/accounts/AccountsList';

const AccountsPage = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const data = await accountService.getCustomerAccounts(1);
      setAccounts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error:', err);
      setAccounts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  return <AccountsList accounts={accounts} loading={loading} onRefresh={fetchAccounts} />;
};

export default AccountsPage;