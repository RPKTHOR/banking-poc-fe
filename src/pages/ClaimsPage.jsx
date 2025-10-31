import React, { useState, useEffect } from 'react';
import { claimService } from '../services/claimService';
import ClaimsList from '../components/insurance/ClaimsList';

const ClaimsPage = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchClaims = async () => {
    try {
      setLoading(true);
      const data = await claimService.getCustomerClaims(1);
      setClaims(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error:', err);
      setClaims([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  return <ClaimsList claims={claims} loading={loading} onRefresh={fetchClaims} />;
};

export default ClaimsPage;