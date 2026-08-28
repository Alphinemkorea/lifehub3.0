import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/mockData.js';
import { loadAppData, saveAppData } from '../utils/storage.js';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(() => loadAppData() || initialData);
  const [theme, setTheme] = useState(() => localStorage.getItem('lifehub_theme') || 'light');
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  useEffect(() => {
    localStorage.setItem('lifehub_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const value = {
    data,
    setData,
    theme,
    setTheme,
    activeTab,
    setActiveTab,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
