// frontend/lib/hooks/useAboutData.js
'use client'

import { useState, useEffect } from 'react';
import { getAboutPersonalData } from '../data/personal';
import { getTools } from '../data/tools';
import { getProjectsCount } from '../data/projects';
import { getTestimonialStats } from '../data/testimonials';
import { getAboutServicesData } from '../data/services';

export default function useAboutData() {
  const [data, setData] = useState({
    personal: null,
    services: [],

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
      const [personalData, services, tools, projectCount, testimonialStats] = await Promise.all([
        getAboutPersonalData(),
        getAboutServicesData(),
        getTools(),
        getProjectsCount(),
        getTestimonialStats()

      ]);
      setData({
        personal: personalData,
        services: services,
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