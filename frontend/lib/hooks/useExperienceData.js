// frontend/lib/hooks/useExperData.js
'use client'

import { useState, useEffect } from 'react';
import { getAllExperiences } from '../data/experiences';
export default function useExperData() {
  const [data, setData] = useState({
    experiences: [],
    isLoading: true,
    error: null
  });

  useEffect(() => {
    loadExperData();
  }, []);

  const loadExperData = async () => {
    try {
      const [experData] = await Promise.all([
        getAllExperiences(),
      ]);

      setData({
        experiences: experData,
        isLoading: false,
        error: null
      });

    } catch (error) {
      console.error('Error in useExperData:', error);
      setData(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  };

  return {
    ...data,
    refetch: loadExperData
  };
}