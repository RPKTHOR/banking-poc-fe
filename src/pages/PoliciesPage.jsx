import React, { useState, useEffect } from 'react';
import { policyService } from '../services/policyService';
import PoliciesList from '../components/insurance/PoliciesList';

const PoliciesPage = () => {
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPolicies = async () => {
    try {
      setLoading(true);
      const data = await policyService.getCustomerPolicies(1);
      setPolicies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error:', err);
      setPolicies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  return <PoliciesList policies={policies} loading={loading} onRefresh={fetchPolicies} />;
};

export default PoliciesPage;