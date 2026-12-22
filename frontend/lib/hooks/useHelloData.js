// frontend/lib/hooks/useHeroData.js
'use client'

import { useState, useEffect } from 'react';
import { getHelloPersonalData } from '../data/personal';
import { getAboutServicesData } from '../data/services';

export default function useHelloData() {
  const [data, setData] = useState({
    personal: null,
    services: [],
    isLoading: true,
    error: null
  });

  useEffect(() => {
    loadHelloData();
  }, []);

  const loadHelloData = async () => {
    try {
      const [personalData, servicesData] = await Promise.all([
        getHelloPersonalData(),
        getAboutServicesData(),
      ]);

      setData({
        personal: personalData,
        services: servicesData || [],
        isLoading: false,
        error: null
      });

    } catch (error) {
      console.error('Error in useHelloData:', error);
      setData(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  };

  return {
    ...data,
    refetch: loadHelloData
  };
}