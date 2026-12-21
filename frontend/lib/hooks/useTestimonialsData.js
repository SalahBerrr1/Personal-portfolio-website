// frontend/lib/hooks/useTestimonialsData.js
'use client'
import { useState, useEffect } from 'react';
import { getAllTestimonials, getTestimonialStats } from '../data/testimonials';
import { getProjectsCount } from '../data/projects';


export default function useTestimonialsData() {
  const [data, setData] = useState({
    testimonials: [],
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
    loadTestimonialsData();
  }, []);

  const loadTestimonialsData = async () => {
    try {
      const [testimonials, testimonialStats, projectCount] = await Promise.all([
        getAllTestimonials(),
        getTestimonialStats(),
        getProjectsCount()
      ]);


      setData({
        testimonials,
        stats: {
          projectCount,
          satisfactionPercentage: testimonialStats.satisfactionPercentage,
          averageRating: testimonialStats.averageRating,
          totalTestimonials: testimonialStats.totalTestimonials
        },
        isLoading: false,
        error: null
      });

    } catch (error) {
      console.error('Error in useTestimonialsData:', error);
      setData(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  };

  return {
    ...data,
    refetch: loadTestimonialsData
  };
}