// frontend/lib/hooks/useProjectsData.js
'use client'
import { useState, useEffect } from 'react';
import { getAllProjects } from '../data/projects';
import { getTools, createToolsMap } from '../data/tools';

export default function useProjectsData() {
  const [data, setData] = useState({
    projects: [],
    toolsMap: {},
    isLoading: true,
    error: null
  });

  useEffect(() => {
    loadProjectsData();
  }, []);

  const loadProjectsData = async () => {
    try {
      setData(prev => ({ ...prev, isLoading: true }));

      // Load projects and tools in parallel
      const [projectsData, toolsData] = await Promise.all([
        getAllProjects(),
        getTools()
      ]);

      // Create toolsMap from tools array
      const toolsMap = createToolsMap(toolsData);

      setData({
        projects: projectsData,
        toolsMap,
        isLoading: false,
        error: null
      });

    } catch (error) {
      console.error('Error in useProjectsData:', error);
      setData(prev => ({
        ...prev,
        isLoading: false,
        error: error.message
      }));
    }
  };

  return {
    ...data,
    refetch: loadProjectsData
  };
}