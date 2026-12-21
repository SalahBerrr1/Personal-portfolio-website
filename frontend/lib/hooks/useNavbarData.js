// frontend/lib/hooks/useNavbarData.js
'use client'
import { useState, useEffect } from 'react';
import { getNavbarPersonalData } from '../data/personal';
export default function useNavbarData() {
  const [data, setData] = useState({
    personal: null,
    isLoading: true,
    error: null
  });

  useEffect(() => {
    loadNavbarData();
  }, []);

  const loadNavbarData = async () => {
    try {
      const [personalData] = await Promise.all([
        getNavbarPersonalData(),
      ]);

      setData({
        personal: personalData,
        isLoading: false,
        error: null
      });


    } catch (error) {
      console.error('Error in useNavbarData:', error);
      setData(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  };

  return {
    ...data,
    refetch: loadNavbarData
  };
}