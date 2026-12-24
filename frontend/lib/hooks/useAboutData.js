// frontend/lib/hooks/useAboutData.js
'use client'

import { useState, useEffect } from 'react';
import { getAboutPersonalData } from '../data/personal';
import { getTools } from '../data/tools';

export default function useAboutData() {
  const [data, setData] = useState({
    personal: null,
    tools: [],
    isLoading: true,
    error: null
  });

  useEffect(() => {
    loadAboutData();
  }, []);

  const loadAboutData = async () => {
    try {
      const [personalData, tools] = await Promise.all([
        getAboutPersonalData(),
        getTools(),
      ]);
      setData({
        personal: personalData,
        tools,
        isLoading: false,
        error: null
      });
    } catch (error) {
      console.error('Error in useAboutData:', error);
      setData(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  };

  return {
    ...data,
    refetch: loadAboutData
  };
}
