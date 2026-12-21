// frontend/lib/hooks/useHeroData.js
'use client'

import { useState, useEffect } from 'react';
import { getHelloPersonalData } from '../data/personal';

export default function useHelloData() {
  const [data, setData] = useState({
    personal: null,
    isLoading: true,
    error: null
  });

  useEffect(() => {
    loadHelloData();
  }, []);

  const loadHelloData = async () => {
    try {
      const [personalData] = await Promise.all([
        getHelloPersonalData(),
      ]);

      setData({
        personal: personalData,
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