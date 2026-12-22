// frontend/lib/hooks/useAboutData.js
'use client'

import { useState, useEffect } from 'react';
import { getAboutPersonalData } from '../data/personal';
import { getTools } from '../data/tools';
import { getProjectsCount } from '../data/projects';
import { getTestimonialStats } from '../data/testimonials';

export default function useAboutData() {
  const [data, setData] = useState({
    personal: null,
    tools: [],
    stats: {
      projectCount: 0,
      expYears: 0,
      satisfactionPercentage: 95,
      averageRating: 4.8,
      totalTestimonials: 0
    },
    isLoading: true,
    error: null
  });

  useEffect(() => {
    loadAboutData();
  }, []);

  const loadAboutData = async () => {
    try {
      const [personalData, tools, projectCount, testimonialStats] = await Promise.all([
        getAboutPersonalData(),
        getTools(),
        getProjectsCount(),
        getTestimonialStats()
      ]);
      setData({
        personal: personalData,
        tools,
        stats: {
          projectCount,
          expYears: personalData?.expYears || 0,
          satisfactionPercentage: testimonialStats.satisfactionPercentage,
          averageRating: testimonialStats.averageRating,
          totalTestimonials: testimonialStats.totalTestimonials
        },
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